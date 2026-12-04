import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/db.js';
import { env } from '../../config/env.js';
import { randomToken, sha256 } from '../../lib/crypto.js';
import { badRequest, conflict, forbidden, unauthorized } from '../../lib/errors.js';
import { sendMail, templates } from '../../lib/mailer.js';

const DAY = 24 * 60 * 60 * 1000;

function signAccess(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.JWT_ACCESS_SECRET, { expiresIn: env.ACCESS_TOKEN_TTL });
}

async function issueTokens(user) {
  const refreshToken = randomToken(48);
  await prisma.refreshToken.create({
    data: { userId: user.id, tokenHash: sha256(refreshToken), expiresAt: new Date(Date.now() + env.REFRESH_TOKEN_DAYS * DAY) },
  });
  return { accessToken: signAccess(user), refreshToken };
}

async function createEmailToken(userId, type, ttlMs) {
  const token = randomToken(32);
  await prisma.emailToken.create({ data: { userId, type, tokenHash: sha256(token), expiresAt: new Date(Date.now() + ttlMs) } });
  return token;
}

async function consumeEmailToken(token, type) {
  const rec = await prisma.emailToken.findUnique({ where: { tokenHash: sha256(token) } });
  if (!rec || rec.type !== type || rec.usedAt || rec.expiresAt < new Date()) {
    throw badRequest('Liên kết không hợp lệ hoặc đã hết hạn');
  }
  await prisma.emailToken.update({ where: { id: rec.id }, data: { usedAt: new Date() } });
  return rec;
}

export async function sendVerifyEmail(user) {
  const token = await createEmailToken(user.id, 'VERIFY_EMAIL', DAY);
  const t = templates.verifyEmail(user.displayName, `${env.APP_URL}/verify-email?token=${token}`);
  await sendMail({ to: user.email, ...t });
}

/** Đăng ký: luôn tạo role USER, không có gói nâng cao. */
export async function register({ email, password, displayName }) {
  const normalized = email.trim().toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email: normalized } });
  if (exists) throw conflict('Email đã được sử dụng');
  const user = await prisma.user.create({
    data: { email: normalized, passwordHash: await bcrypt.hash(password, 10), displayName: displayName.trim(), role: 'USER' },
  });
  await sendVerifyEmail(user);
  return { user, ...(await issueTokens(user)) };
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) throw unauthorized('Email hoặc mật khẩu không đúng');
  if (!user.passwordHash) {
    throw badRequest('Tài khoản này sử dụng đăng nhập Google. Vui lòng chọn "Tiếp tục với Google".');
  }
  if (!(await bcrypt.compare(password, user.passwordHash))) {
    throw unauthorized('Email hoặc mật khẩu không đúng');
  }
  if (user.status === 'LOCKED') throw forbidden('Tài khoản đã bị khóa');
  return { user, ...(await issueTokens(user)) };
}

/** Đăng nhập / tự động đăng ký bằng Google ID Token (Google Identity Services). */
export async function loginWithGoogle(credential) {
  if (!env.GOOGLE_CLIENT_ID) {
    throw badRequest('Hệ thống chưa cấu hình GOOGLE_CLIENT_ID');
  }
  let payload;
  try {
    const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
    if (!res.ok) throw new Error('Token invalid');
    payload = await res.json();
  } catch {
    throw unauthorized('Xác thực Google không hợp lệ hoặc đã hết hạn');
  }

  const validIssuer = ['accounts.google.com', 'https://accounts.google.com'].includes(payload.iss);
  const emailVerified = payload.email_verified === true || payload.email_verified === 'true';
  if (!validIssuer || payload.aud !== env.GOOGLE_CLIENT_ID || !emailVerified || !payload.email || !payload.sub) {
    throw unauthorized('Token Google không khớp với ứng dụng hoặc email chưa xác thực');
  }

  const normalizedEmail = String(payload.email).trim().toLowerCase();
  const displayName = String(payload.name || normalizedEmail.split('@')[0]).trim().slice(0, 60) || 'Google User';

  let user = await prisma.user.findFirst({
    where: { OR: [{ googleId: payload.sub }, { email: normalizedEmail }] },
  });

  if (user) {
    if (user.status === 'LOCKED') throw forbidden('Tài khoản đã bị khóa');
    if (!user.googleId || !user.emailVerifiedAt) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { googleId: payload.sub, emailVerifiedAt: user.emailVerifiedAt || new Date() },
      });
    }
  } else {
    user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        googleId: payload.sub,
        displayName,
        role: 'USER',
        emailVerifiedAt: new Date(),
      },
    });
  }

  return { user, ...(await issueTokens(user)) };
}

/** Xoay vòng refresh token: token cũ bị thu hồi, cấp token mới. */
export async function refresh(refreshToken) {
  if (!refreshToken) throw unauthorized();
  const rec = await prisma.refreshToken.findUnique({ where: { tokenHash: sha256(refreshToken) }, include: { user: true } });
  if (!rec || rec.expiresAt < new Date()) throw unauthorized('Phiên đăng nhập hết hạn');
  if (rec.revokedAt) {
    // Token đã dùng lại → nghi bị đánh cắp: thu hồi toàn bộ phiên của user
    await prisma.refreshToken.updateMany({ where: { userId: rec.userId, revokedAt: null }, data: { revokedAt: new Date() } });
    throw unauthorized('Phiên đăng nhập không hợp lệ');
  }
  if (rec.user.status === 'LOCKED') throw forbidden('Tài khoản đã bị khóa');
  await prisma.refreshToken.update({ where: { id: rec.id }, data: { revokedAt: new Date() } });
  return { user: rec.user, ...(await issueTokens(rec.user)) };
}

export async function logout(refreshToken) {
  if (!refreshToken) return;
  await prisma.refreshToken.updateMany({ where: { tokenHash: sha256(refreshToken), revokedAt: null }, data: { revokedAt: new Date() } });
}

export async function verifyEmail(token) {
  const rec = await consumeEmailToken(token, 'VERIFY_EMAIL');
  await prisma.user.update({ where: { id: rec.userId }, data: { emailVerifiedAt: new Date() } });
}

export async function forgotPassword(email) {
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) return; // không tiết lộ email có tồn tại hay không
  const token = await createEmailToken(user.id, 'RESET_PASSWORD', 60 * 60 * 1000);
  const t = templates.resetPassword(user.displayName, `${env.APP_URL}/reset-password?token=${token}`);
  await sendMail({ to: user.email, ...t });
}

export async function resetPassword(token, password) {
  const rec = await consumeEmailToken(token, 'RESET_PASSWORD');
  await prisma.$transaction([
    prisma.user.update({ where: { id: rec.userId }, data: { passwordHash: await bcrypt.hash(password, 10) } }),
    prisma.refreshToken.updateMany({ where: { userId: rec.userId, revokedAt: null }, data: { revokedAt: new Date() } }),
  ]);
}

export async function changePassword(userId, currentPassword, newPassword) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (!user.passwordHash) throw badRequest('Tài khoản Google chưa đặt mật khẩu cục bộ');
  if (!(await bcrypt.compare(currentPassword, user.passwordHash))) throw badRequest('Mật khẩu hiện tại không đúng');
  await prisma.user.update({ where: { id: userId }, data: { passwordHash: await bcrypt.hash(newPassword, 10) } });
}
