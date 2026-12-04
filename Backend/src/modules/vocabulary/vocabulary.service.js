import { prisma } from '../../config/db.js';
import { canAccessTier } from '../../lib/access.js';
import { notFound, premiumRequired } from '../../lib/errors.js';
import { bypassesSequence, ensureOrderUnlocked, getCompletedOrders } from '../../lib/roadmap.js';

const ALLOWED_LEVELS = ['A1', 'A2', 'B1', 'B2'];

const wordSelect = {
  id: true, term: true, ipa: true, partOfSpeech: true, meaningVi: true,
  definitionEn: true, example: true, exampleVi: true, audioUrl: true, imageUrl: true,
};

export async function listTopics(viewer, { level } = {}) {
  const topics = await prisma.topic.findMany({
    where: { isPublished: true, level: level ? level : { in: ALLOWED_LEVELS } },
    orderBy: [{ level: 'asc' }, { order: 'asc' }, { name: 'asc' }],
    include: { words: { select: { wordId: true } } },
  });

  let learnedSet = new Set();
  if (viewer) {
    const rows = await prisma.userWordProgress.findMany({
      where: { userId: viewer.id },
      select: { wordId: true },
    });
    learnedSet = new Set(rows.map((r) => r.wordId));
  }
  const completedOrders = await getCompletedOrders(viewer);
  const bypassSeq = bypassesSequence(viewer);

  return topics.map(({ words, ...t }) => {
    const tierLocked = !canAccessTier(t.accessTier, viewer);
    const seqLocked = t.order > 1 && !bypassSeq && !completedOrders.has(t.order - 1);
    return {
      ...t,
      wordCount: words.length,
      learnedCount: viewer ? words.filter((w) => learnedSet.has(w.wordId)).length : 0,
      tierLocked,
      sequenceLocked: seqLocked,
      locked: tierLocked || seqLocked,
      lockReason: tierLocked ? 'PREMIUM_REQUIRED' : seqLocked ? 'SEQUENCE_LOCKED' : null,
    };
  });
}

/** Lấy topic đã publish (trong phạm vi A1–B2) và kiểm tra quyền; ném lỗi nếu không được xem. */
export async function getAccessibleTopic(slug, viewer) {
  const topic = await prisma.topic.findUnique({ where: { slug } });
  if (!topic || !topic.isPublished || !ALLOWED_LEVELS.includes(topic.level)) throw notFound('Không tìm thấy chủ đề');
  if (!canAccessTier(topic.accessTier, viewer)) throw premiumRequired();
  await ensureOrderUnlocked(topic.order, viewer);
  return topic;
}

export async function getTopicDetail(slug, viewer) {
  const topic = await getAccessibleTopic(slug, viewer);
  const links = await prisma.topicWord.findMany({
    where: { topicId: topic.id },
    orderBy: { order: 'asc' },
    include: { word: { select: wordSelect } },
  });
  let progress = {};
  if (viewer) {
    const rows = await prisma.userWordProgress.findMany({
      where: { userId: viewer.id, wordId: { in: links.map((l) => l.wordId) } },
      select: { wordId: true, repetitions: true, intervalDays: true, dueAt: true },
    });
    progress = Object.fromEntries(rows.map((r) => [r.wordId, r]));
  }
  return {
    ...topic,
    words: links.map((l) => ({ ...l.word, progress: progress[l.wordId] ?? null })),
  };
}

/** Từ được xem nếu thuộc ít nhất một topic mà viewer truy cập được. */
export async function getWord(id, viewer) {
  const word = await prisma.word.findUnique({
    where: { id },
    select: { ...wordSelect, topics: { select: { topic: { select: { slug: true, name: true, level: true, accessTier: true, isPublished: true } } } } },
  });
  if (!word) throw notFound('Không tìm thấy từ');
  const topics = word.topics.map((t) => t.topic).filter((t) => t.isPublished && ALLOWED_LEVELS.includes(t.level));
  if (!topics.some((t) => canAccessTier(t.accessTier, viewer))) throw premiumRequired();
  return { ...word, topics: topics.map(({ slug, name, level }) => ({ slug, name, level })) };
}

export async function searchWords(q, viewer) {
  const words = await prisma.word.findMany({
    where: {
      OR: [{ term: { contains: q, mode: 'insensitive' } }, { meaningVi: { contains: q, mode: 'insensitive' } }],
      topics: { some: { topic: { isPublished: true, level: { in: ALLOWED_LEVELS }, ...(viewer?.isPremium ? {} : { accessTier: 'FREE' }) } } },
    },
    select: wordSelect,
    take: 24,
    orderBy: { term: 'asc' },
  });
  return words;
}
