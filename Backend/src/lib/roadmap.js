import { prisma } from '../config/db.js';
import { sequenceLocked } from './errors.js';

/** Kiểm tra user có bỏ qua khóa lộ trình không (Admin). */
export function bypassesSequence(viewer) {
  return Boolean(viewer && viewer.role === 'ADMIN');
}

/** Lấy tập hợp các `order` (1..100) mà user đã hoàn thành (qua LessonProgress hoặc đã học từ vựng của Topic). */
export async function getCompletedOrders(viewer) {
  if (!viewer) return new Set();

  const [doneLessons, learnedWords, topics, lessons] = await Promise.all([
    prisma.lessonProgress.findMany({ where: { userId: viewer.id }, select: { lessonId: true } }),
    prisma.userWordProgress.findMany({ where: { userId: viewer.id }, select: { wordId: true } }),
    prisma.topic.findMany({ where: { isPublished: true }, select: { order: true, words: { select: { wordId: true } } } }),
    prisma.grammarLesson.findMany({ where: { isPublished: true }, select: { id: true, order: true } }),
  ]);

  const doneLessonIds = new Set(doneLessons.map((l) => l.lessonId));
  const learnedWordIds = new Set(learnedWords.map((w) => w.wordId));
  const completed = new Set();

  for (const l of lessons) {
    if (doneLessonIds.has(l.id)) completed.add(l.order);
  }
  for (const t of topics) {
    if (t.words.some((w) => learnedWordIds.has(w.wordId))) completed.add(t.order);
  }
  return completed;
}

/** Kiểm tra xem bài có `order` đã mở khóa theo lộ trình tuần tự chưa (Unit 1 luôn mở; Unit N cần hoàn thành Unit N-1). */
export async function isOrderUnlocked(order, viewer, completedOrders = null) {
  if (!order || order <= 1) return true;
  if (bypassesSequence(viewer)) return true;
  if (!viewer) return false;
  const set = completedOrders || (await getCompletedOrders(viewer));
  return set.has(order - 1);
}

/** Ném lỗi SEQUENCE_LOCKED nếu chưa học bài trước. */
export async function ensureOrderUnlocked(order, viewer) {
  const ok = await isOrderUnlocked(order, viewer);
  if (!ok) {
    const prevUnit = ((order - 2) % 20) + 1;
    throw sequenceLocked(`Bạn cần hoàn thành Unit ${prevUnit} trước để mở khóa bài tiếp theo theo lộ trình.`);
  }
}
