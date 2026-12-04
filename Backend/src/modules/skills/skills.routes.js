import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/db.js';
import { canAccessTier } from '../../lib/access.js';
import { addActivity } from '../../lib/activity.js';
import { ah } from '../../lib/asyncHandler.js';
import { notFound, premiumRequired, unauthorized } from '../../lib/errors.js';
import { bypassesSequence, ensureOrderUnlocked, getCompletedOrders } from '../../lib/roadmap.js';
import { normalize } from '../../lib/scoring.js';
import { optionalAuth } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { loadViewer } from '../../middleware/viewer.js';
import { cultureVideos } from '../../db/prepare-videos-data.js';

export const skillsRouter = Router();
skillsRouter.use(optionalAuth, loadViewer);

// Ánh xạ 20 Unit mỗi cấp -> 5 bài Speaking tương ứng (L1: 1..5, L2: 21..25, L3: 41..45, L4: 61..65, L5: 81..85)
function speakingOrderForUnit(unitNum) {
  if (unitNum > 80) return 81 + Math.min(4, Math.floor((unitNum - 81) / 4));
  if (unitNum > 60) return 61 + Math.min(4, Math.floor((unitNum - 61) / 4));
  if (unitNum > 40) return 41 + Math.min(4, Math.floor((unitNum - 41) / 4));
  if (unitNum > 20) return 21 + Math.min(4, Math.floor((unitNum - 21) / 4));
  if (unitNum <= 4) return 1; // Talking about yourself (U1-4)
  if (unitNum <= 7) return 2; // Daily routines (U5, U7)
  if (unitNum === 6 || unitNum <= 9) return 3; // Ordering food (U6, U8-9)
  if (unitNum <= 16) return 4; // Describing a photo (U10-16)
  return 5; // Fun day story (U17-20)
}

skillsRouter.get('/units', ah(async (req, res) => {
  const levelFilter = typeof req.query.level === 'string' ? req.query.level.toUpperCase() : null;
  const [topics, lessons, listenings, speakings, learnedWords, doneLessons, completedOrders] = await Promise.all([
    prisma.topic.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' }, include: { words: { select: { wordId: true } } } }),
    prisma.grammarLesson.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' }, select: { id: true, slug: true, title: true, summary: true, accessTier: true, order: true, _count: { select: { questions: true } } } }),
    prisma.listeningLesson.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' }, select: { slug: true, title: true, accessTier: true, order: true, items: true } }),
    prisma.speakingLesson.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' }, select: { slug: true, title: true, accessTier: true, order: true } }),
    req.viewer ? prisma.userWordProgress.findMany({ where: { userId: req.viewer.id }, select: { wordId: true } }) : [],
    req.viewer ? prisma.lessonProgress.findMany({ where: { userId: req.viewer.id }, select: { lessonId: true } }) : [],
    getCompletedOrders(req.viewer),
  ]);

  const learnedSet = new Set(learnedWords.map((w) => w.wordId));
  const doneSet = new Set(doneLessons.map((l) => l.lessonId));
  const bypassSeq = bypassesSequence(req.viewer);

  const maxOrder = Math.max(20, ...topics.map((t) => t.order || 0), ...lessons.map((l) => l.order || 0));
  const units = Array.from({ length: maxOrder }, (_, i) => i + 1).map((u) => {
    const t = topics.find((x) => x.order === u);
    const l = lessons.find((x) => x.order === u);
    const li = listenings.find((x) => x.order === u);
    const spOrder = speakingOrderForUnit(u);
    const sp = speakings.find((x) => x.order === spOrder) || speakings[0];
    const tier = (t?.accessTier === 'FREE' || l?.accessTier === 'FREE') ? 'FREE' : 'PREMIUM';
    const tierLocked = !canAccessTier(tier, req.viewer);
    const sequenceLocked = u > 1 && !bypassSeq && !completedOrders.has(u - 1);
    const completed = completedOrders.has(u);
    const wordCount = t ? t.words.length : 0;
    const learnedCount = t && req.viewer ? t.words.filter((w) => learnedSet.has(w.wordId)).length : 0;
    const displayUnit = ((u - 1) % 20) + 1;
    const book = u <= 20 ? 'L1' : u <= 40 ? 'L2' : u <= 60 ? 'L3' : u <= 80 ? 'L4' : 'L5';
    return {
      unit: u,
      displayUnit,
      book,
      title: t?.name || `Unit ${displayUnit}`,
      description: t?.description || l?.summary || '',
      level: t?.level || (u <= 20 ? 'A1' : u <= 60 ? 'A2' : 'B1'),
      accessTier: tier,
      completed,
      tierLocked,
      sequenceLocked,
      locked: tierLocked || sequenceLocked,
      lockReason: tierLocked ? 'PREMIUM_REQUIRED' : sequenceLocked ? 'SEQUENCE_LOCKED' : null,
      topic: t ? { slug: t.slug, name: t.name, wordCount, learnedCount } : null,
      grammar: l ? { slug: l.slug, title: l.title, questionCount: l._count.questions, completed: doneSet.has(l.id) } : null,
      listening: li ? { slug: li.slug, title: li.title, questionCount: Array.isArray(li.items) ? li.items.length : 0 } : null,
      speaking: sp ? { slug: sp.slug, title: sp.title, locked: !canAccessTier(sp.accessTier, req.viewer) } : null,
    };
  }).filter((item) => !levelFilter || item.level === levelFilter);

  res.json(units);
}));

skillsRouter.post('/units/:unit/complete', ah(async (req, res) => {
  if (!req.viewer) throw unauthorized();
  const unitNum = Number(req.params.unit);
  const lesson = await prisma.grammarLesson.findFirst({ where: { order: unitNum, isPublished: true } });
  if (!lesson) throw notFound('Không tìm thấy Unit');
  if (!canAccessTier(lesson.accessTier, req.viewer)) throw premiumRequired();
  await ensureOrderUnlocked(unitNum, req.viewer);
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: req.viewer.id, lessonId: lesson.id } },
    create: { userId: req.viewer.id, lessonId: lesson.id },
    update: {},
  });
  await addActivity(req.viewer.id, { xp: 10 });
  res.json({ ok: true, unit: unitNum, nextUnlocked: unitNum + 1 });
}));

// ───────────── NGHE (LISTENING) ─────────────

skillsRouter.get('/listening', ah(async (req, res) => {
  const [rows, completedOrders] = await Promise.all([
    prisma.listeningLesson.findMany({
      where: { isPublished: true },
      orderBy: { order: 'asc' },
      select: { id: true, slug: true, title: true, summary: true, level: true, accessTier: true, order: true, items: true },
    }),
    getCompletedOrders(req.viewer),
  ]);
  const bypassSeq = bypassesSequence(req.viewer);
  res.json(rows.map(({ items, ...r }) => {
    const tierLocked = !canAccessTier(r.accessTier, req.viewer);
    const seqLocked = r.order > 1 && !bypassSeq && !completedOrders.has(r.order - 1);
    return {
      ...r,
      questionCount: Array.isArray(items) ? items.length : 0,
      tierLocked,
      sequenceLocked: seqLocked,
      locked: tierLocked || seqLocked,
      lockReason: tierLocked ? 'PREMIUM_REQUIRED' : seqLocked ? 'SEQUENCE_LOCKED' : null,
    };
  }));
}));

skillsRouter.get('/listening/:slug', ah(async (req, res) => {
  const lesson = await prisma.listeningLesson.findUnique({ where: { slug: req.params.slug } });
  if (!lesson || !lesson.isPublished) throw notFound('Không tìm thấy bài nghe');
  if (!canAccessTier(lesson.accessTier, req.viewer)) throw premiumRequired();
  await ensureOrderUnlocked(lesson.order, req.viewer);

  const items = Array.isArray(lesson.items) ? lesson.items : [];
  res.json({
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    summary: lesson.summary,
    level: lesson.level,
    accessTier: lesson.accessTier,
    audioUrl: lesson.audioUrl,
    questions: items.map(({ answer, answers, explanation, ...pub }) => pub),
  });
}));

skillsRouter.post(
  '/listening/:slug/submit',
  validate({ body: z.object({ answers: z.record(z.string(), z.any()) }) }),
  ah(async (req, res) => {
    const lesson = await prisma.listeningLesson.findUnique({ where: { slug: req.params.slug } });
    if (!lesson || !lesson.isPublished) throw notFound('Không tìm thấy bài nghe');
    if (!canAccessTier(lesson.accessTier, req.viewer)) throw premiumRequired();

    const items = Array.isArray(lesson.items) ? lesson.items : [];
    const given = req.body.answers || {};
    const results = items.map((q) => {
      const resp = given[q.id];
      const isCorrect = q.type === 'MULTIPLE_CHOICE'
        ? resp !== undefined && resp !== null && Number(resp) === Number(q.answer)
        : (q.answers || []).some((a) => normalize(a) === normalize(resp));
      return {
        id: q.id,
        isCorrect,
        correctAnswer: q.type === 'MULTIPLE_CHOICE' ? q.options?.[q.answer] : q.answers?.[0],
        explanation: q.explanation,
      };
    });
    const score = results.filter((r) => r.isCorrect).length;
    if (req.viewer) await addActivity(req.viewer.id, { xp: Math.max(5, score * 3) });

    res.json({
      score,
      total: items.length,
      transcript: lesson.transcript,
      results,
    });
  }),
);

// ───────────── NÓI (SPEAKING) ─────────────

skillsRouter.get('/speaking', ah(async (req, res) => {
  const rows = await prisma.speakingLesson.findMany({
    where: { isPublished: true },
    orderBy: { order: 'asc' },
    select: { id: true, slug: true, title: true, summary: true, level: true, accessTier: true, order: true, practiceItems: true },
  });
  res.json(rows.map(({ practiceItems, ...r }) => ({
    ...r,
    practiceCount: Array.isArray(practiceItems) ? practiceItems.length : 0,
    locked: !canAccessTier(r.accessTier, req.viewer),
  })));
}));

skillsRouter.get('/speaking/:slug', ah(async (req, res) => {
  const lesson = await prisma.speakingLesson.findUnique({ where: { slug: req.params.slug } });
  if (!lesson || !lesson.isPublished) throw notFound('Không tìm thấy bài nói');
  if (!canAccessTier(lesson.accessTier, req.viewer)) throw premiumRequired();
  res.json(lesson);
}));

skillsRouter.post('/speaking/:slug/complete', ah(async (req, res) => {
  const lesson = await prisma.speakingLesson.findUnique({ where: { slug: req.params.slug } });
  if (!lesson || !lesson.isPublished) throw notFound('Không tìm thấy bài nói');
  if (!canAccessTier(lesson.accessTier, req.viewer)) throw premiumRequired();
  if (req.viewer) await addActivity(req.viewer.id, { xp: 15 });
  res.json({ ok: true, xpEarned: req.viewer ? 15 : 0 });
}));

// ───────────── VIDEO VĂN HÓA (CULTURE VIDEOS) ─────────────

skillsRouter.get('/videos', ah(async (req, res) => {
  res.json(
    cultureVideos.map(({ videoUrl, subtitleVideoUrl, ...rest }) => ({
      ...rest,
      locked: !canAccessTier(rest.accessTier, req.viewer),
    })),
  );
}));

skillsRouter.get('/videos/:slug', ah(async (req, res) => {
  const item = cultureVideos.find((v) => v.slug === req.params.slug);
  if (!item) throw notFound('Không tìm thấy video');
  if (!canAccessTier(item.accessTier, req.viewer)) throw premiumRequired();
  res.json(item);
}));

skillsRouter.post('/videos/:slug/complete', ah(async (req, res) => {
  const item = cultureVideos.find((v) => v.slug === req.params.slug);
  if (!item) throw notFound('Không tìm thấy video');
  if (!canAccessTier(item.accessTier, req.viewer)) throw premiumRequired();
  if (req.viewer) await addActivity(req.viewer.id, { xp: 10 });
  res.json({ ok: true, xpEarned: req.viewer ? 10 : 0 });
}));
