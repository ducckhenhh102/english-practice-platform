import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../../config/env.js';
import { ah } from '../../lib/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { getMe } from '../me/me.service.js';
import * as s from './auth.schema.js';
import * as auth from './auth.service.js';

const COOKIE = 'rt';
function isCrossOriginDeploy() {
  try {
    return new URL(env.APP_URL).origin !== new URL(env.API_URL).origin;
  } catch {
    return false;
  }
}
const cookieOpts = {
  httpOnly: true,
  sameSite: env.NODE_ENV === 'production' && isCrossOriginDeploy() ? 'none' : 'lax',
  secure: env.NODE_ENV === 'production',
  path: '/api/auth',
  maxAge: env.REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000,
};

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.NODE_ENV === 'test' ? 1000 : 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Thử lại sau ít phút' } },
});

async function respondWithSession(res, { user, accessToken, refreshToken }, status = 200) {
  res.cookie(COOKIE, refreshToken, cookieOpts);
  res.status(status).json({ accessToken, user: await getMe(user.id) });
}

export const authRouter = Router();

authRouter.get('/config', (_req, res) => {
  res.json({ googleClientId: env.GOOGLE_CLIENT_ID || null });
});

authRouter.post('/google', limiter, validate({ body: s.googleLoginSchema }), ah(async (req, res) => {
  await respondWithSession(res, await auth.loginWithGoogle(req.body.credential));
}));

authRouter.post('/register', limiter, validate({ body: s.registerSchema }), ah(async (req, res) => {
  await respondWithSession(res, await auth.register(req.body), 201);
}));

authRouter.post('/login', limiter, validate({ body: s.loginSchema }), ah(async (req, res) => {
  await respondWithSession(res, await auth.login(req.body));
}));

authRouter.post('/refresh', ah(async (req, res) => {
  try {
    await respondWithSession(res, await auth.refresh(req.cookies?.[COOKIE]));
  } catch (err) {
    res.clearCookie(COOKIE, { path: cookieOpts.path });
    throw err;
  }
}));

authRouter.post('/logout', ah(async (req, res) => {
  await auth.logout(req.cookies?.[COOKIE]);
  res.clearCookie(COOKIE, { path: cookieOpts.path });
  res.status(204).end();
}));

authRouter.post('/verify-email', validate({ body: s.tokenSchema }), ah(async (req, res) => {
  await auth.verifyEmail(req.body.token);
  res.json({ ok: true });
}));

authRouter.post('/forgot-password', limiter, validate({ body: s.emailSchema }), ah(async (req, res) => {
  await auth.forgotPassword(req.body.email);
  res.json({ ok: true });
}));

authRouter.post('/reset-password', limiter, validate({ body: s.resetSchema }), ah(async (req, res) => {
  await auth.resetPassword(req.body.token, req.body.password);
  res.json({ ok: true });
}));
