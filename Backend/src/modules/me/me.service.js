import bcrypt from 'bcryptjs';
import { prisma } from '../../config/db.js';
import { isStaff } from '../../lib/access.js';
import { badRequest, notFound } from '../../lib/errors.js';
import { getActiveSubscription, getLatestExpiry } from '../subscriptions/subscriptions.service.js';

/** Thông tin user gửi cho frontend, kèm trạng thái gói. */
export async function getMe(userId) {
  const { passwordHash, ...user } = await prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: { id: true, email: true, displayName: true, role: true, emailVerifiedAt: true, dailyGoal: true, createdAt: true, passwordHash: true },
  });
  const [sub, latestExpiry] = isStaff(user.role)
    ? [null, null]
    : await Promise.all([getActiveSubscription(userId), getLatestExpiry(userId)]);
  const effectiveExpiry = sub && latestExpiry && latestExpiry > sub.expiresAt ? latestExpiry : sub?.expiresAt;
  return {
    ...user,
    hasPassword: Boolean(passwordHash),
    isPremium: isStaff(user.role) || Boolean(sub),
    plan: sub ? { code: sub.plan.code, name: sub.plan.name, expiresAt: effectiveExpiry } : null,
  };
}

export async function updateMe(userId, data) {
  await prisma.user.update({ where: { id: userId }, data });
  return getMe(userId);
}

/** Xóa vĩnh viễn tài khoản và dữ liệu cá nhân, nhưng vẫn giữ lại lịch sử đơn hàng & doanh thu. */
export async function deleteUserCompletely(userId) {
  await prisma.$transaction(async (tx) => {
    const existing = await tx.user.findUnique({ where: { id: userId }, select: { id: true, role: true, email: true } });
    if (!existing) throw notFound('Không tìm thấy người dùng');
    if (isStaff(existing.role)) throw badRequest('Tài khoản quản trị (ADMIN) không được phép xóa');
    await tx.subscription.deleteMany({ where: { userId } });
    await tx.order.updateMany({ where: { userId }, data: { userId: null, buyerEmail: existing.email } });
    await tx.user.delete({ where: { id: userId } });
  });
}

export async function deleteMyAccount(userId, password) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, role: true, passwordHash: true } });
  if (!user) throw notFound('Không tìm thấy tài khoản');
  if (isStaff(user.role)) throw badRequest('Tài khoản quản trị (ADMIN) không được phép xóa');
  if (!user.passwordHash) {
    if (String(password || '').trim().toUpperCase() !== 'XOA') {
      throw badRequest('Tài khoản Google không có mật khẩu, hãy nhập XOA để xác nhận xóa');
    }
  } else if (!(await bcrypt.compare(password, user.passwordHash))) {
    throw badRequest('Mật khẩu xác nhận không đúng');
  }
  await deleteUserCompletely(userId);
}
