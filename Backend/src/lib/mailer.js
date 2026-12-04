import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from './logger.js';

const transport = env.SMTP_HOST
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    })
  : null;

/** Gửi email; nếu chưa cấu hình SMTP thì in ra log (tiện khi dev). */
export async function sendMail({ to, subject, html }) {
  if (!transport) {
    logger.info({ to, subject, html }, '[mail:dev] email not sent (SMTP not configured)');
    return;
  }
  try {
    await transport.sendMail({ from: env.MAIL_FROM, to, subject, html });
  } catch (err) {
    logger.error({ err, to, subject }, 'send mail failed');
  }
}

export const templates = {
  verifyEmail: (name, link) => ({
    subject: 'Xác thực email tài khoản English Practice',
    html: `<p>Chào ${escapeHtml(name)},</p><p>Bấm vào liên kết để xác thực email:</p><p><a href="${link}">${link}</a></p><p>Liên kết hết hạn sau 24 giờ.</p>`,
  }),
  resetPassword: (name, link) => ({
    subject: 'Đặt lại mật khẩu English Practice',
    html: `<p>Chào ${escapeHtml(name)},</p><p>Bấm vào liên kết để đặt lại mật khẩu:</p><p><a href="${link}">${link}</a></p><p>Liên kết hết hạn sau 1 giờ. Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>`,
  }),
  paymentSuccess: (name, planName, expiresAt) => ({
    subject: 'Kích hoạt gói nâng cao thành công',
    html: `<p>Chào ${escapeHtml(name)},</p><p>Gói <b>${escapeHtml(planName)}</b> đã được kích hoạt, hiệu lực đến <b>${expiresAt.toLocaleDateString('vi-VN')}</b>.</p>`,
  }),
};

function escapeHtml(s = '') {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
