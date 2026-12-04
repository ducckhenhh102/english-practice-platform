import { Router } from 'express';
import { z } from 'zod';
import { ah } from '../../lib/asyncHandler.js';
import { optionalAuth } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { loadViewer } from '../../middleware/viewer.js';
import * as svc from './vocabulary.service.js';

export const vocabularyRouter = Router();
vocabularyRouter.use(optionalAuth, loadViewer);

const level = z.enum(['A1', 'A2', 'B1', 'B2']).optional();

vocabularyRouter.get('/topics', validate({ query: z.object({ level }) }), ah(async (req, res) => {
  res.json(await svc.listTopics(req.viewer, req.validQuery));
}));

vocabularyRouter.get('/topics/:slug', ah(async (req, res) => {
  res.json(await svc.getTopicDetail(req.params.slug, req.viewer));
}));

vocabularyRouter.get('/search', validate({ query: z.object({ q: z.string().trim().min(1).max(50) }) }), ah(async (req, res) => {
  res.json(await svc.searchWords(req.validQuery.q, req.viewer));
}));

vocabularyRouter.get('/words/:id', ah(async (req, res) => {
  res.json(await svc.getWord(req.params.id, req.viewer));
}));
