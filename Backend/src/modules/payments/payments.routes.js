import { Router } from 'express';
import { z } from 'zod';
import { env } from '../../config/env.js';
import { ah } from '../../lib/asyncHandler.js';
import { forbidden, notFound } from '../../lib/errors.js';
import { authenticate } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validate.js';
import * as svc from './payments.service.js';
import * as vnpay from './vnpay.js';

export const plansRouter = Router();
plansRouter.get('/', ah(async (_req, res) => res.json(await svc.listPlans())));

export const paymentsRouter = Router();

paymentsRouter.post('/checkout', authenticate, validate({ body: z.object({ planCode: z.string().min(1) }) }), ah(async (req, res) => {
  res.json(await svc.checkout(req.user, req.body.planCode, req.ip));
}));

paymentsRouter.get('/orders', authenticate, ah(async (req, res) => res.json(await svc.listOrdersForUser(req.user.id))));
paymentsRouter.get('/orders/:code', authenticate, ah(async (req, res) => res.json(await svc.getOrderForUser(req.user.id, req.params.code))));

// VNPay gọi server-to-server. Chỉ IPN mới được kích hoạt gói.
paymentsRouter.get('/vnpay/ipn', ah(async (req, res) => {
  res.json(await svc.handleVnpayIpn(req.query));
}));

// Trang kết quả phía trình duyệt gọi để kiểm tra chữ ký và lấy trạng thái đơn (không kích hoạt gói).
paymentsRouter.get('/vnpay/return', authenticate, ah(async (req, res) => {
  const valid = vnpay.verify(req.query, env.VNPAY_HASH_SECRET);
  const order = await svc.getOrderForUser(req.user.id, String(req.query.vnp_TxnRef || ''));
  res.json({ validSignature: valid, responseCode: req.query.vnp_ResponseCode, order });
}));

// Lấy thông tin mã QR VietQR cho đơn hàng
paymentsRouter.get('/vietqr/:code', authenticate, ah(async (req, res) => {
  res.json(await svc.getVietQrOrder(req.user.id, req.params.code));
}));

// Webhook nhận biến động số dư tự động từ SePay / Casso
paymentsRouter.post('/vietqr/webhook', ah(async (req, res) => {
  const r = await svc.handleVietQrWebhook({
    authHeader: req.headers.authorization,
    secretHeader: req.headers['x-webhook-secret'],
    body: req.body,
  });
  if (!r.ok) return res.status(403).json(r);
  return res.json(r);
}));

// Chỉ dùng khi dev (PAYMENT_PROVIDER=mock): giả lập cổng thanh toán báo thành công/thất bại.
paymentsRouter.post(
  '/mock/confirm',
  authenticate,
  validate({ body: z.object({ orderCode: z.string().min(1), success: z.boolean().default(true) }) }),
  ah(async (req, res) => {
    if (env.PAYMENT_PROVIDER !== 'mock' || env.NODE_ENV === 'production') throw forbidden('Mock payment is disabled');
    const order = await svc.getOrderForUser(req.user.id, req.body.orderCode);
    if (!order) throw notFound();
    if (req.body.success) await svc.fulfillOrder(order.code, { amountVnd: order.amountVnd, providerTxnId: `MOCK-${order.code}` });
    else await svc.markFailed(order.code, { mock: true });
    res.json(await svc.getOrderForUser(req.user.id, order.code));
  }),
);
