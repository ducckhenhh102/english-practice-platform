import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/db.js';
import { ah } from '../../lib/asyncHandler.js';
import { badRequest } from '../../lib/errors.js';
import { authenticate } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import { changePasswordSchema } from '../auth/auth.schema.js';
import { changePassword, sendVerifyEmail } from '../auth/auth.service.js';
import { listUserSubscriptions } from '../subscriptions/subscriptions.service.js';
import { deleteMyAccount, getMe, updateMe } from './me.service.js';

export const meRouter = Router();
meRouter.use(authenticate);

meRouter.get('/', ah(async (req, res) => res.json(await getMe(req.user.id))));

meRouter.patch(
  '/',
  validate({ body: z.object({ displayName: z.string().trim().min(1).max(60).optional(), dailyGoal: z.number().int().min(5).max(200).optional() }) }),
  ah(async (req, res) => res.json(await updateMe(req.user.id, req.body))),
);

meRouter.post('/password', validate({ body: changePasswordSchema }), ah(async (req, res) => {
  await changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
  res.json({ ok: true });
}));

meRouter.post('/resend-verification', ah(async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user.id } });
  if (user.emailVerifiedAt) throw badRequest('Email đã được xác thực');
  await sendVerifyEmail(user);
  res.json({ ok: true });
}));

meRouter.get('/subscriptions', ah(async (req, res) => res.json(await listUserSubscriptions(req.user.id))));

meRouter.post('/delete', validate({ body: z.object({ password: z.string().min(1) }) }), ah(async (req, res) => {
  await deleteMyAccount(req.user.id, req.body.password);
  res.clearCookie('rt', { path: '/api/auth' });
  res.status(204).end();
}));
