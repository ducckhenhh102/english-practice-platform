import { prisma } from '../config/db.js';

const VN_OFFSET_MS = 7 * 60 * 60 * 1000;

/** Ngày hiện tại theo giờ Việt Nam, dạng Date ở 00:00 UTC (cho cột @db.Date). */
export function vnDate(now = new Date()) {
  const d = new Date(now.getTime() + VN_OFFSET_MS);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

export async function addActivity(userId, { reviews = 0, xp = 0 }, db = prisma) {
  const date = vnDate();
  await db.dailyActivity.upsert({
    where: { userId_date: { userId, date } },
    create: { userId, date, reviews, xp },
    update: { reviews: { increment: reviews }, xp: { increment: xp } },
  });
}

/** Chuỗi ngày học liên tiếp tính đến hôm nay (hoặc hôm qua nếu hôm nay chưa học). */
export function computeStreak(dates, today = vnDate()) {
  const set = new Set(dates.map((d) => d.toISOString().slice(0, 10)));
  const DAY = 24 * 60 * 60 * 1000;
  let cursor = new Date(today);
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor = new Date(cursor.getTime() - DAY);
  let streak = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor = new Date(cursor.getTime() - DAY);
  }
  return streak;
}
