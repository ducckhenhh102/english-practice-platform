import { prisma } from '../../config/db.js';
import { env } from '../../config/env.js';
import { addActivity, vnDate } from '../../lib/activity.js';
import { notFound, premiumRequired, tooMany } from '../../lib/errors.js';
import { nextReview } from '../../lib/srs.js';
import { getAccessibleTopic } from '../vocabulary/vocabulary.service.js';

/** Điều kiện Prisma: từ thuộc ít nhất 1 topic A1–B2 viewer được xem. */
function accessibleWordWhere(viewer) {
  return {
    topics: {
      some: {
        topic: {
          isPublished: true,
          level: { in: ['A1', 'A2', 'B1', 'B2'] },
          ...(viewer.isPremium ? {} : { accessTier: 'FREE' }),
        },
      },
    },
  };
}

async function reviewsToday(userId) {
  const row = await prisma.dailyActivity.findUnique({ where: { userId_date: { userId, date: vnDate() } } });
  return row?.reviews ?? 0;
}

/** Số lượt ôn còn lại hôm nay (null = không giới hạn). */
export async function remainingReviews(viewer) {
  if (viewer.isPremium) return null;
  return Math.max(0, env.FREE_DAILY_REVIEWS - (await reviewsToday(viewer.id)));
}

export async function getDue(viewer, limit = 20) {
  const now = new Date();
  const accessible = accessibleWordWhere(viewer);
  const where = { userId: viewer.id, dueAt: { lte: now }, word: accessible };
  const [items, dueCount, remaining, totalSaved, masteredCount] = await Promise.all([
    prisma.userWordProgress.findMany({
      where,
      orderBy: { dueAt: 'asc' },
      take: limit,
      include: { word: { select: { id: true, term: true, ipa: true, partOfSpeech: true, meaningVi: true, definitionEn: true, example: true, exampleVi: true, audioUrl: true, imageUrl: true } } },
    }),
    prisma.userWordProgress.count({ where }),
    remainingReviews(viewer),
    prisma.userWordProgress.count({ where: { userId: viewer.id, word: accessible } }),
    prisma.userWordProgress.count({ where: { userId: viewer.id, intervalDays: { gte: 21 }, word: accessible } }),
  ]);
  return {
    dueCount,
    totalSaved,
    masteredCount,
    remainingToday: remaining,
    cards: items.map((p) => ({ ...p.word, repetitions: p.repetitions, intervalDays: p.intervalDays })),
  };
}

/** Thêm toàn bộ từ của một topic vào danh sách ôn tập. */
export async function learnTopic(viewer, slug) {
  const topic = await getAccessibleTopic(slug, viewer);
  const links = await prisma.topicWord.findMany({ where: { topicId: topic.id }, select: { wordId: true } });
  const { count } = await prisma.userWordProgress.createMany({
    data: links.map((l) => ({ userId: viewer.id, wordId: l.wordId })),
    skipDuplicates: true,
  });
  return { added: count, total: links.length };
}

/** Hoàn thành phiên Learn Mode của chủ đề: đánh dấu đã học lượt đầu & cộng XP. */
export async function completeLearnSession(viewer, slug) {
  const topic = await getAccessibleTopic(slug, viewer);
  const links = await prisma.topicWord.findMany({ where: { topicId: topic.id }, select: { wordId: true } });
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const { count } = await prisma.userWordProgress.createMany({
    data: links.map((l) => ({
      userId: viewer.id,
      wordId: l.wordId,
      repetitions: 1,
      intervalDays: 1,
      dueAt: tomorrow,
      lastReviewedAt: new Date(),
    })),
    skipDuplicates: true,
  });
  await addActivity(viewer.id, { xp: 20 });
  return { added: count, total: links.length, xpEarned: 20 };
}

export async function review(viewer, wordId, grade) {
  const progress = await prisma.userWordProgress.findUnique({
    where: { userId_wordId: { userId: viewer.id, wordId } },
  });
  if (!progress) throw notFound('Từ này chưa có trong danh sách ôn tập');

  const accessible = await prisma.word.count({ where: { id: wordId, ...accessibleWordWhere(viewer) } });
  if (!accessible) throw premiumRequired();

  const remaining = await remainingReviews(viewer);
  if (remaining !== null && remaining <= 0) {
    throw tooMany(`Gói miễn phí giới hạn ${env.FREE_DAILY_REVIEWS} lượt ôn mỗi ngày. Nâng cấp để ôn không giới hạn.`);
  }

  const next = nextReview(progress, grade);
  await prisma.userWordProgress.update({ where: { userId_wordId: { userId: viewer.id, wordId } }, data: next });
  await addActivity(viewer.id, { reviews: 1, xp: grade >= 3 ? 2 : 1 });
  return { ...next, remainingToday: remaining === null ? null : remaining - 1 };
}
