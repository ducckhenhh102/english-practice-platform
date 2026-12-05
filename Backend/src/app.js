import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pinoHttp from 'pino-http';
import { dbHealthy } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';
import { authenticate } from './middleware/authenticate.js';
import { authorize } from './middleware/authorize.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { adminContentRouter } from './modules/admin/admin.content.routes.js';
import { adminUsersRouter } from './modules/admin/admin.users.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { flashcardsRouter } from './modules/flashcards/flashcards.routes.js';
import { grammarRouter } from './modules/grammar/grammar.routes.js';
import { meRouter } from './modules/me/me.routes.js';
import { paymentsRouter, plansRouter } from './modules/payments/payments.routes.js';
import { progressRouter } from './modules/progress/progress.routes.js';
import { quizzesRouter } from './modules/quizzes/quizzes.routes.js';
import { skillsRouter } from './modules/skills/skills.routes.js';
import { vocabularyRouter } from './modules/vocabulary/vocabulary.routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
function resolveMediaDir(compactName, legacyName) {
  const compact = path.resolve(__dirname, `../../Media/${compactName}`);
  return fs.existsSync(compact) ? compact : path.resolve(__dirname, `../../${legacyName}`);
}
const PREPARE_DIR = resolveMediaDir('prepare', 'Prepare 2e Level 1');
const PREPARE_L2_DIR = resolveMediaDir('prepare-l2', 'Prepare 2e Level 2');
const PREPARE_L3_DIR = resolveMediaDir('prepare-l3', 'Prepare 2e Level 3');
const PREPARE_L4_DIR = resolveMediaDir('prepare-l4', 'Prepare 2e Level 4');
const PREPARE_L5_DIR = resolveMediaDir('prepare-l5', 'Prepare 2e Level 5');

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: env.corsOrigins, credentials: true }));
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());
  if (env.NODE_ENV !== 'test') app.use(pinoHttp({ logger, autoLogging: { ignore: (req) => req.url === '/health' } }));

  app.get('/health', async (_req, res) => {
    const db = await dbHealthy();
    res.status(db ? 200 : 503).json({ status: db ? 'ok' : 'degraded', db });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/me', meRouter);
  app.use('/api/plans', plansRouter);
  app.use('/api/payments', paymentsRouter);
  app.use('/api/vocabulary', vocabularyRouter);
  app.use('/api/grammar', grammarRouter);
  app.use('/api/quizzes', quizzesRouter);
  app.use('/api/skills', skillsRouter);
  app.use('/api/flashcards', flashcardsRouter);
  app.use('/api/progress', progressRouter);

  // Phục vụ file audio .mp3 & video .mp4 từ Media/ (hoặc redirect sang Cloudflare R2 nếu cấu hình MEDIA_BASE_URL)
  if (env.MEDIA_BASE_URL) {
    const r2Base = env.MEDIA_BASE_URL.replace(/\/$/, '');
    app.use('/media', (req, res) => res.redirect(302, `${r2Base}/media${req.url}`));
  }
  const mediaOnly = (req, res, next) => {
    const p = req.path.toLowerCase();
    return p.endsWith('.mp3') || p.endsWith('.mp4') ? next() : res.status(403).end();
  };
  app.use('/media/prepare', mediaOnly, express.static(PREPARE_DIR));
  app.use('/media/prepare-l2', mediaOnly, express.static(PREPARE_L2_DIR));
  app.use('/media/prepare-l3', mediaOnly, express.static(PREPARE_L3_DIR));
  app.use('/media/prepare-l4', mediaOnly, express.static(PREPARE_L4_DIR));
  app.use('/media/prepare-l5', mediaOnly, express.static(PREPARE_L5_DIR));
  app.use('/api/admin/content', authenticate, authorize('ADMIN'), adminContentRouter);
  app.use('/api/admin', authenticate, authorize('ADMIN'), adminUsersRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
