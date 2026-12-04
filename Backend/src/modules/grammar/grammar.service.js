import { prisma } from '../../config/db.js';
import { canAccessTier } from '../../lib/access.js';
import { addActivity } from '../../lib/activity.js';
import { notFound, premiumRequired } from '../../lib/errors.js';
import { bypassesSequence, ensureOrderUnlocked, getCompletedOrders } from '../../lib/roadmap.js';

const ALLOWED_LEVELS = ['A1', 'A2', 'B1', 'B2'];

export async function listLessons(viewer, { level } = {}) {
  const lessons = await prisma.grammarLesson.findMany({
    where: { isPublished: true, level: level ? level : { in: ALLOWED_LEVELS } },
    orderBy: [{ level: 'asc' }, { order: 'asc' }],
    select: { id: true, slug: true, title: true, summary: true, level: true, accessTier: true, order: true, _count: { select: { questions: true } } },
  });
  let done = new Set();
  if (viewer) {
    const rows = await prisma.lessonProgress.findMany({ where: { userId: viewer.id }, select: { lessonId: true } });
    done = new Set(rows.map((r) => r.lessonId));
  }
  const completedOrders = await getCompletedOrders(viewer);
  const bypassSeq = bypassesSequence(viewer);

  return lessons.map(({ _count, ...l }) => {
    const tierLocked = !canAccessTier(l.accessTier, viewer);
    const seqLocked = l.order > 1 && !bypassSeq && !completedOrders.has(l.order - 1);
    return {
      ...l,
      questionCount: _count.questions,
      tierLocked,
      sequenceLocked: seqLocked,
      locked: tierLocked || seqLocked,
      lockReason: tierLocked ? 'PREMIUM_REQUIRED' : seqLocked ? 'SEQUENCE_LOCKED' : null,
      completed: done.has(l.id),
    };
  });
}

export async function getAccessibleLesson(slug, viewer) {
  const lesson = await prisma.grammarLesson.findUnique({ where: { slug } });
  if (!lesson || !lesson.isPublished || !ALLOWED_LEVELS.includes(lesson.level)) throw notFound('Không tìm thấy bài học');
  if (!canAccessTier(lesson.accessTier, viewer)) throw premiumRequired();
  await ensureOrderUnlocked(lesson.order, viewer);
  return lesson;
}

export async function getLesson(slug, viewer) {
  const lesson = await getAccessibleLesson(slug, viewer);
  const [completed, questionCount, siblings] = await Promise.all([
    viewer
      ? prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId: viewer.id, lessonId: lesson.id } } }).then(Boolean)
      : false,
    prisma.question.count({ where: { lessonId: lesson.id } }),
    prisma.grammarLesson.findMany({
      where: { isPublished: true, level: { in: ALLOWED_LEVELS } },
      orderBy: [{ level: 'asc' }, { order: 'asc' }],
      select: { slug: true, title: true, level: true, accessTier: true },
    }),
  ]);
  const idx = siblings.findIndex((s) => s.slug === slug);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
  return {
    ...lesson,
    completed,
    questionCount,
    prevLesson: prev ? { ...prev, locked: !canAccessTier(prev.accessTier, viewer) } : null,
    nextLesson: next ? { ...next, locked: !canAccessTier(next.accessTier, viewer) } : null,
  };
}

export async function completeLesson(slug, viewer) {
  const lesson = await getAccessibleLesson(slug, viewer);
  const existing = await prisma.lessonProgress.findUnique({ where: { userId_lessonId: { userId: viewer.id, lessonId: lesson.id } } });
  if (!existing) {
    await prisma.lessonProgress.create({ data: { userId: viewer.id, lessonId: lesson.id } });
    await addActivity(viewer.id, { xp: 15 });
  }
  return { ok: true };
}
