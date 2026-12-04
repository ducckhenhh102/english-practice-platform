import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/db.js';
import { ah } from '../../lib/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { audit } from '../rbac/audit.js';
import { lessonBody, questionBody, topicBody, wordBody } from './content.schema.js';

/** Quản lý nội dung — ADMIN và EDITOR. */
export const adminContentRouter = Router();

// ───── Topics ─────
adminContentRouter.get('/topics', ah(async (_req, res) => {
  const topics = await prisma.topic.findMany({ orderBy: [{ level: 'asc' }, { order: 'asc' }], include: { _count: { select: { words: true } } } });
  res.json(topics.map(({ _count, ...t }) => ({ ...t, wordCount: _count.words })));
}));
adminContentRouter.get('/topics/:id', ah(async (req, res) => {
  const topic = await prisma.topic.findUniqueOrThrow({
    where: { id: req.params.id },
    include: { words: { orderBy: { order: 'asc' }, include: { word: true } } },
  });
  res.json({ ...topic, words: topic.words.map((w) => w.word) });
}));
adminContentRouter.post('/topics', validate({ body: topicBody }), ah(async (req, res) => {
  const t = await prisma.topic.create({ data: req.body });
  await audit(req.user.id, 'topic.create', t.id);
  res.status(201).json(t);
}));
adminContentRouter.patch('/topics/:id', validate({ body: topicBody.partial() }), ah(async (req, res) => {
  const t = await prisma.topic.update({ where: { id: req.params.id }, data: req.body });
  await audit(req.user.id, 'topic.update', t.id, req.body);
  res.json(t);
}));
adminContentRouter.delete('/topics/:id', ah(async (req, res) => {
  await prisma.topic.delete({ where: { id: req.params.id } });
  await audit(req.user.id, 'topic.delete', req.params.id);
  res.status(204).end();
}));

/** Nhập hàng loạt từ vào topic (từ đã có — trùng term+partOfSpeech — sẽ được cập nhật). */
adminContentRouter.post(
  '/topics/:id/words/import',
  validate({ body: z.object({ words: z.array(wordBody).min(1).max(1000) }) }),
  ah(async (req, res) => {
    const topic = await prisma.topic.findUniqueOrThrow({ where: { id: req.params.id } });
    const base = await prisma.topicWord.count({ where: { topicId: topic.id } });
    let i = 0;
    for (const w of req.body.words) {
      const pos = w.partOfSpeech ?? '';
      const word = await prisma.word.upsert({
        where: { term_partOfSpeech: { term: w.term, partOfSpeech: pos } },
        create: { ...w, partOfSpeech: pos },
        update: { ...w, partOfSpeech: pos },
      });
      await prisma.topicWord.upsert({
        where: { topicId_wordId: { topicId: topic.id, wordId: word.id } },
        create: { topicId: topic.id, wordId: word.id, order: base + i },
        update: {},
      });
      i += 1;
    }
    await audit(req.user.id, 'topic.import', topic.id, { count: i });
    res.json({ imported: i });
  }),
);

adminContentRouter.delete('/topics/:id/words/:wordId', ah(async (req, res) => {
  await prisma.topicWord.delete({ where: { topicId_wordId: { topicId: req.params.id, wordId: req.params.wordId } } });
  res.status(204).end();
}));

// ───── Words ─────
adminContentRouter.patch('/words/:id', validate({ body: wordBody.partial() }), ah(async (req, res) => {
  res.json(await prisma.word.update({ where: { id: req.params.id }, data: req.body }));
}));
adminContentRouter.delete('/words/:id', ah(async (req, res) => {
  await prisma.word.delete({ where: { id: req.params.id } });
  await audit(req.user.id, 'word.delete', req.params.id);
  res.status(204).end();
}));

// ───── Grammar lessons ─────
adminContentRouter.get('/lessons', ah(async (_req, res) => {
  res.json(await prisma.grammarLesson.findMany({
    orderBy: [{ level: 'asc' }, { order: 'asc' }],
    select: { id: true, slug: true, title: true, level: true, accessTier: true, order: true, isPublished: true, updatedAt: true, _count: { select: { questions: true } } },
  }));
}));
adminContentRouter.get('/lessons/:id', ah(async (req, res) => {
  res.json(await prisma.grammarLesson.findUniqueOrThrow({ where: { id: req.params.id }, include: { questions: { orderBy: { createdAt: 'asc' } } } }));
}));
adminContentRouter.post('/lessons', validate({ body: lessonBody }), ah(async (req, res) => {
  const l = await prisma.grammarLesson.create({ data: req.body });
  await audit(req.user.id, 'lesson.create', l.id);
  res.status(201).json(l);
}));
adminContentRouter.patch('/lessons/:id', validate({ body: lessonBody.partial() }), ah(async (req, res) => {
  const l = await prisma.grammarLesson.update({ where: { id: req.params.id }, data: req.body });
  await audit(req.user.id, 'lesson.update', l.id);
  res.json(l);
}));
adminContentRouter.delete('/lessons/:id', ah(async (req, res) => {
  await prisma.grammarLesson.delete({ where: { id: req.params.id } });
  await audit(req.user.id, 'lesson.delete', req.params.id);
  res.status(204).end();
}));

// ───── Questions ─────
adminContentRouter.get('/questions', validate({ query: z.object({ lessonId: z.string().optional(), topicId: z.string().optional() }) }), ah(async (req, res) => {
  const { lessonId, topicId } = req.validQuery;
  res.json(await prisma.question.findMany({
    where: { ...(lessonId ? { lessonId } : {}), ...(topicId ? { word: { topics: { some: { topicId } } } } : {}) },
    orderBy: { createdAt: 'asc' },
    include: { word: { select: { term: true } } },
  }));
}));
adminContentRouter.post('/questions', validate({ body: questionBody }), ah(async (req, res) => {
  res.status(201).json(await prisma.question.create({ data: req.body }));
}));
adminContentRouter.put('/questions/:id', validate({ body: questionBody }), ah(async (req, res) => {
  res.json(await prisma.question.update({ where: { id: req.params.id }, data: req.body }));
}));
adminContentRouter.delete('/questions/:id', ah(async (req, res) => {
  await prisma.question.delete({ where: { id: req.params.id } });
  res.status(204).end();
}));
