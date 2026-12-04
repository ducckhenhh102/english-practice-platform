import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../../config/db.js';
import { computeNewPeriod } from '../../lib/access.js';
import { ah } from '../../lib/asyncHandler.js';
import { badRequest, notFound } from '../../lib/errors.js';
import { validate } from '../../middleware/validate.js';
import { audit } from '../rbac/audit.js';
import { fulfillOrder } from '../payments/payments.service.js';
import { deleteUserCompletely } from '../me/me.service.js';
import { getLatestExpiry } from '../subscriptions/subscriptions.service.js';

/** Quản lý user, gói, đơn hàng, thống kê — chỉ ADMIN. */
export const adminUsersRouter = Router();

const page = z.object({
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

adminUsersRouter.get('/stats', ah(async (_req, res) => {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const [users, newUsers, premiumUsers, revenueAll, revenueMonth, ordersPending] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: monthStart } } }),
    prisma.subscription.findMany({ where: { canceledAt: null, startAt: { lte: now }, expiresAt: { gt: now } }, distinct: ['userId'], select: { userId: true } }),
    prisma.order.aggregate({ where: { status: 'PAID' }, _sum: { amountVnd: true } }),
    prisma.order.aggregate({ where: { status: 'PAID', paidAt: { gte: monthStart } }, _sum: { amountVnd: true } }),
    prisma.order.count({ where: { status: 'PENDING' } }),
  ]);
  res.json({
    users,
    newUsersThisMonth: newUsers,
    premiumUsers: premiumUsers.length,
    revenueTotal: revenueAll._sum.amountVnd ?? 0,
    revenueThisMonth: revenueMonth._sum.amountVnd ?? 0,
    ordersPending,
  });
}));

adminUsersRouter.get('/users', validate({ query: page }), ah(async (req, res) => {
  const { q, page: p, pageSize } = req.validQuery;
  const where = {
    role: 'USER',
    ...(q ? { OR: [{ email: { contains: q, mode: 'insensitive' } }, { displayName: { contains: q, mode: 'insensitive' } }] } : {}),
  };
  const now = new Date();
  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (p - 1) * pageSize,
      take: pageSize,
      select: {
        id: true, email: true, displayName: true, role: true, status: true, emailVerifiedAt: true, createdAt: true,
        subscriptions: { where: { canceledAt: null, expiresAt: { gt: now } }, orderBy: { expiresAt: 'desc' }, select: { startAt: true, expiresAt: true, plan: { select: { name: true } } } },
      },
    }),
    prisma.user.count({ where }),
  ]);
  res.json({
    items: items.map(({ subscriptions, ...u }) => {
      const current = subscriptions.find((s) => s.startAt <= now) || subscriptions[0];
      const latest = subscriptions[0];
      return { ...u, activePlan: latest ? { name: current.plan.name, expiresAt: latest.expiresAt } : null };
    }),
    total,
    page: p,
    pageSize,
  });
}));

adminUsersRouter.patch(
  '/users/:id',
  validate({ body: z.object({ role: z.enum(['ADMIN', 'USER']).optional(), status: z.enum(['ACTIVE', 'LOCKED']).optional() }) }),
  ah(async (req, res) => {
    if (req.params.id === req.user.id) throw badRequest('Không thể tự đổi quyền hoặc khóa chính mình');
    const user = await prisma.user.update({ where: { id: req.params.id }, data: req.body, select: { id: true, email: true, role: true, status: true } });
    if (req.body.status === 'LOCKED') {
      await prisma.refreshToken.updateMany({ where: { userId: user.id, revokedAt: null }, data: { revokedAt: new Date() } });
    }
    await audit(req.user.id, 'user.update', user.id, req.body);
    res.json(user);
  }),
);

/** Xóa vĩnh viễn người dùng và mọi dữ liệu liên quan. */
adminUsersRouter.delete('/users/:id', ah(async (req, res) => {
  if (req.params.id === req.user.id) throw badRequest('Không thể tự xóa tài khoản đang đăng nhập');
  const target = await prisma.user.findUnique({ where: { id: req.params.id }, select: { id: true, email: true } });
  if (!target) throw notFound('Không tìm thấy user');
  await deleteUserCompletely(target.id);
  await audit(req.user.id, 'user.delete', target.id, { email: target.email });
  res.status(204).end();
}));

/** Cấp gói thủ công (ví dụ khách chuyển khoản, tặng gói). */
adminUsersRouter.post(
  '/users/:id/grant',
  validate({ body: z.object({ planCode: z.string().min(1), note: z.string().max(200).optional() }) }),
  ah(async (req, res) => {
    const plan = await prisma.plan.findUnique({ where: { code: req.body.planCode } });
    if (!plan) throw notFound('Gói không tồn tại');
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) throw notFound('Không tìm thấy user');
    const period = computeNewPeriod(await getLatestExpiry(user.id), plan.durationDays);
    const sub = await prisma.subscription.create({ data: { userId: user.id, planId: plan.id, source: 'ADMIN_GRANT', ...period } });
    await audit(req.user.id, 'subscription.grant', user.id, { planCode: plan.code, expiresAt: sub.expiresAt, note: req.body.note });
    res.status(201).json(sub);
  }),
);

/** Thu hồi / xóa mọi gói còn hiệu lực của user. */
adminUsersRouter.post('/users/:id/revoke', ah(async (req, res) => {
  const { count } = await prisma.subscription.updateMany({
    where: { userId: req.params.id, canceledAt: null, expiresAt: { gt: new Date() } },
    data: { canceledAt: new Date() },
  });
  await audit(req.user.id, 'subscription.revoke', req.params.id, { count });
  res.json({ revoked: count });
}));

/** Cập nhật ngày hết hạn hiệu lực gói Pro của user. */
adminUsersRouter.patch(
  '/users/:id/plan',
  validate({ body: z.object({ expiresAt: z.string().min(1) }) }),
  ah(async (req, res) => {
    const raw = req.body.expiresAt.trim();
    const newExpiry = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(`${raw}T23:59:59.999`) : new Date(raw);
    const now = new Date();
    if (Number.isNaN(newExpiry.getTime())) throw badRequest('Ngày hết hạn không hợp lệ');
    if (newExpiry <= now) throw badRequest('Ngày hết hạn phải lớn hơn hiện tại (hoặc bấm Xóa gói)');

    const updated = await prisma.$transaction(async (tx) => {
      const subs = await tx.subscription.findMany({
        where: { userId: req.params.id, canceledAt: null, expiresAt: { gt: now } },
        orderBy: { expiresAt: 'desc' },
      });
      if (!subs.length) throw badRequest('Người dùng chưa có gói Pro nào đang hoạt động');

      const keep = subs.find((s) => s.startAt < newExpiry);
      if (keep) {
        const cancelIds = subs.filter((s) => s.startAt >= newExpiry).map((s) => s.id);
        if (cancelIds.length) {
          await tx.subscription.updateMany({ where: { id: { in: cancelIds } }, data: { canceledAt: now } });
        }
        return tx.subscription.update({ where: { id: keep.id }, data: { expiresAt: newExpiry } });
      }
      const earliest = subs[subs.length - 1];
      const cancelIds = subs.filter((s) => s.id !== earliest.id).map((s) => s.id);
      if (cancelIds.length) {
        await tx.subscription.updateMany({ where: { id: { in: cancelIds } }, data: { canceledAt: now } });
      }
      return tx.subscription.update({ where: { id: earliest.id }, data: { startAt: now, expiresAt: newExpiry } });
    });

    await audit(req.user.id, 'subscription.updateExpiry', req.params.id, { expiresAt: updated.expiresAt });
    res.json(updated);
  }),
);

adminUsersRouter.get('/orders', validate({ query: page.extend({ status: z.enum(['PENDING', 'PAID', 'FAILED', 'REFUNDED']).optional() }) }), ah(async (req, res) => {
  const { q, status, page: p, pageSize } = req.validQuery;
  const where = {
    ...(status ? { status } : {}),
    ...(q ? { OR: [{ code: { contains: q } }, { buyerEmail: { contains: q, mode: 'insensitive' } }, { user: { email: { contains: q, mode: 'insensitive' } } }] } : {}),
  };
  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where, orderBy: { createdAt: 'desc' }, skip: (p - 1) * pageSize, take: pageSize,
      select: { id: true, code: true, status: true, amountVnd: true, provider: true, providerTxnId: true, createdAt: true, paidAt: true, buyerEmail: true, user: { select: { email: true } }, plan: { select: { name: true } } },
    }),
    prisma.order.count({ where }),
  ]);
  res.json({ items, total, page: p, pageSize });
}));

adminUsersRouter.post('/orders/:code/confirm', ah(async (req, res) => {
  const order = await prisma.order.findUnique({ where: { code: req.params.code } });
  if (!order) throw notFound('Không tìm thấy đơn hàng');
  if (!order.userId) throw badRequest('Tài khoản người mua đã bị xóa, không thể kích hoạt gói');
  const status = await fulfillOrder(order.code, { amountVnd: order.amountVnd, providerTxnId: `ADMIN-${req.user.id}-${Date.now()}`, raw: { by: req.user.id } });
  await audit(req.user.id, 'order.confirm', order.code, { status });
  res.json({ ok: true, status });
}));

const planBody = z.object({
  code: z.string().regex(/^[A-Z0-9_]+$/),
  name: z.string().min(1).max(100),
  priceVnd: z.number().int().min(1000),
  durationDays: z.number().int().min(1).max(3650),
  isActive: z.boolean().default(true),
  features: z.array(z.string()).optional(),
});

adminUsersRouter.get('/plans', ah(async (_req, res) => res.json(await prisma.plan.findMany({ orderBy: { priceVnd: 'asc' } }))));
adminUsersRouter.post('/plans', validate({ body: planBody }), ah(async (req, res) => {
  const plan = await prisma.plan.create({ data: req.body });
  await audit(req.user.id, 'plan.create', plan.id, req.body);
  res.status(201).json(plan);
}));
adminUsersRouter.patch('/plans/:id', validate({ body: planBody.partial().omit({ code: true }) }), ah(async (req, res) => {
  const plan = await prisma.plan.update({ where: { id: req.params.id }, data: req.body });
  await audit(req.user.id, 'plan.update', plan.id, req.body);
  res.json(plan);
}));

adminUsersRouter.get('/audit', validate({ query: page }), ah(async (req, res) => {
  const { page: p, pageSize } = req.validQuery;
  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' }, skip: (p - 1) * pageSize, take: pageSize, include: { actor: { select: { email: true } } } }),
    prisma.auditLog.count(),
  ]);
  res.json({ items, total, page: p, pageSize });
}));
