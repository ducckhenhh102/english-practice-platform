import { Router } from 'express';
import { z } from 'zod';
import { ah } from '../../lib/asyncHandler.js';
import { unauthorized } from '../../lib/errors.js';
import { optionalAuth } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { loadViewer } from '../../middleware/viewer.js';
import * as svc from './grammar.service.js';

export const grammarRouter = Router();
grammarRouter.use(optionalAuth, loadViewer);

grammarRouter.get(
  '/lessons',
  validate({ query: z.object({ level: z.enum(['A1', 'A2', 'B1', 'B2']).optional() }) }),
  ah(async (req, res) => res.json(await svc.listLessons(req.viewer, req.validQuery))),
);

grammarRouter.get('/lessons/:slug', ah(async (req, res) => res.json(await svc.getLesson(req.params.slug, req.viewer))));

grammarRouter.post('/lessons/:slug/complete', ah(async (req, res) => {
  if (!req.viewer) throw unauthorized();
  res.json(await svc.completeLesson(req.params.slug, req.viewer));
}));
