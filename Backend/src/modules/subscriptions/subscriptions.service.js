import { prisma } from '../../config/db.js';
import { isSubscriptionActive } from '../../lib/access.js';

/** Gói đang hiệu lực mới nhất của user (hoặc null). */
export async function getActiveSubscription(userId, now = new Date()) {
  const sub = await prisma.subscription.findFirst({
    where: { userId, canceledAt: null, startAt: { lte: now }, expiresAt: { gt: now } },
    orderBy: { expiresAt: 'desc' },
    include: { plan: true },
  });
  return isSubscriptionActive(sub, now) ? sub : null;
}

/** Ngày hết hạn xa nhất trong các gói chưa hủy (để gia hạn nối tiếp). */
export async function getLatestExpiry(userId, db = prisma) {
  const sub = await db.subscription.findFirst({
    where: { userId, canceledAt: null },
    orderBy: { expiresAt: 'desc' },
    select: { expiresAt: true },
  });
  return sub?.expiresAt ?? null;
}

export function listUserSubscriptions(userId) {
  return prisma.subscription.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: { plan: { select: { code: true, name: true } } },
  });
}
