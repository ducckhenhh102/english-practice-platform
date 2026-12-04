/**
 * Quy tắc truy cập nội dung — hàm thuần, dễ test.
 * ADMIN luôn xem được mọi nội dung.
 * USER chỉ xem nội dung PREMIUM khi có gói còn hạn.
 */
export function isStaff(role) {
  return role === 'ADMIN';
}

export function canAccessTier(tier, viewer) {
  if (tier === 'FREE') return true;
  if (!viewer) return false;
  return isStaff(viewer.role) || viewer.isPremium === true;
}

/** Gói đang hiệu lực tại thời điểm `now`. */
export function isSubscriptionActive(sub, now = new Date()) {
  return Boolean(sub && !sub.canceledAt && sub.startAt <= now && sub.expiresAt > now);
}

/**
 * Tính thời gian của gói mới khi mua/gia hạn: nếu đang còn hạn thì cộng nối tiếp,
 * không để mất ngày đã trả tiền.
 */
export function computeNewPeriod(latestExpiresAt, durationDays, now = new Date()) {
  const startAt = latestExpiresAt && latestExpiresAt > now ? latestExpiresAt : now;
  const expiresAt = new Date(startAt.getTime() + durationDays * 24 * 60 * 60 * 1000);
  return { startAt, expiresAt };
}
