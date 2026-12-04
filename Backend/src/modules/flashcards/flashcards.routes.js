import { Router } from 'express';
import { z } from 'zod';
import { ah } from '../../lib/asyncHandler.js';
import { authenticate } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { loadViewer } from '../../middleware/viewer.js';
import * as svc from './flashcards.service.js';

export const flashcardsRouter = Router();
flashcardsRouter.use(authenticate, loadViewer);

flashcardsRouter.get('/due', validate({ query: z.object({ limit: z.coerce.number().int().min(1).max(100).default(20) }) }), ah(async (req, res) => {
  res.json(await svc.getDue(req.viewer, req.validQuery.limit));
}));

flashcardsRouter.post('/learn', validate({ body: z.object({ topicSlug: z.string().min(1) }) }), ah(async (req, res) => {
  res.json(await svc.learnTopic(req.viewer, req.body.topicSlug));
}));

flashcardsRouter.post('/complete-session', validate({ body: z.object({ topicSlug: z.string().min(1) }) }), ah(async (req, res) => {
  res.json(await svc.completeLearnSession(req.viewer, req.body.topicSlug));
}));

flashcardsRouter.post(
  '/review',
  validate({ body: z.object({ wordId: z.string().min(1), grade: z.union([z.literal(0), z.literal(3), z.literal(4), z.literal(5)]) }) }),
  ah(async (req, res) => res.json(await svc.review(req.viewer, req.body.wordId, req.body.grade))),
);
