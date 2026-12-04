import { Router } from 'express';
import { z } from 'zod';
import { ah } from '../../lib/asyncHandler.js';
import { authenticate, optionalAuth } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { loadViewer } from '../../middleware/viewer.js';
import * as svc from './quizzes.service.js';

export const quizzesRouter = Router();

const source = z.string().regex(/^(lesson|topic|cambridge):[a-zA-Z0-9-]+$/, 'source không hợp lệ');
const qType = z.enum(['MULTIPLE_CHOICE', 'FILL_BLANK', 'TRUE_FALSE', 'REORDER', 'WORD_FORMATION', 'KEYWORD_TRANSFORM']).optional();

quizzesRouter.get('/cambridge-overview', optionalAuth, loadViewer, ah(async (req, res) => {
  res.json(await svc.getCambridgeOverview(req.viewer));
}));

quizzesRouter.get('/placement', ah(async (_req, res) => {
  res.json(await svc.getPlacementQuiz());
}));

quizzesRouter.post(
  '/placement',
  validate({ body: z.object({ answers: z.array(z.object({ questionId: z.string().min(1), response: z.any() })).max(50) }) }),
  ah(async (req, res) => res.json(await svc.submitPlacementQuiz(req.body.answers))),
);

quizzesRouter.get('/', optionalAuth, loadViewer, validate({ query: z.object({ source, type: qType }) }), ah(async (req, res) => {
  res.json(await svc.getQuiz(req.validQuery.source, req.viewer, req.validQuery.type));
}));

quizzesRouter.post(
  '/check-one',
  optionalAuth,
  loadViewer,
  validate({ body: z.object({ source, questionId: z.string().min(1), response: z.any() }) }),
  ah(async (req, res) => res.json(await svc.checkSingleQuestion(req.viewer, req.body))),
);

quizzesRouter.post(
  '/submit',
  authenticate,
  loadViewer,
  validate({
    body: z.object({
      source,
      answers: z.array(z.object({ questionId: z.string().min(1), response: z.any() })).max(200),
    }),
  }),
  ah(async (req, res) => res.json(await svc.submitQuiz(req.viewer, req.body))),
);

quizzesRouter.get('/attempts', authenticate, ah(async (req, res) => res.json(await svc.listAttempts(req.user.id))));

quizzesRouter.get('/exams', optionalAuth, loadViewer, ah(async (req, res) => {
  res.json(await svc.listExams(req.viewer));
}));

quizzesRouter.get('/exams/:examId', optionalAuth, loadViewer, ah(async (req, res) => {
  res.json(await svc.getExam(req.params.examId, req.viewer));
}));

quizzesRouter.post(
  '/exams/:examId/submit',
  optionalAuth,
  loadViewer,
  validate({
    body: z.object({
      answers: z.array(z.object({ questionId: z.string().min(1), response: z.any() })).max(100),
      durationSeconds: z.number().int().min(0).max(7200).optional(),
    }),
  }),
  ah(async (req, res) => res.json(await svc.submitExam(req.viewer, req.params.examId, req.body))),
);
