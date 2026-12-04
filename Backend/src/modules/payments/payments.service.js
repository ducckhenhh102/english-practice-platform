import { prisma } from '../../config/db.js';
import { env } from '../../config/env.js';
import { computeNewPeriod, isStaff } from '../../lib/access.js';
import { randomToken } from '../../lib/crypto.js';
import { badRequest, notFound } from '../../lib/errors.js';
import { logger } from '../../lib/logger.js';
import { sendMail, templates } from '../../lib/mailer.js';
import { getLatestExpiry } from '../subscriptions/subscriptions.service.js';
import * as vnpay from './vnpay.js';

export function listPlans() {
  return prisma.plan.findMany({ where: { isActive: true }, orderBy: { priceVnd: 'asc' } });
}

function newOrderCode() {
  return `EP${Date.now()}${randomToken(2).toUpperCase()}`;
}

export async function checkout(user, planCode, ipAddr) {
  if (isStaff(user.role)) throw badRequest('Tài khoản quản trị đã có toàn quyền, không cần mua gói');
  const plan = await prisma.plan.findUnique({ where: { code: planCode } });
  if (!plan || !plan.isActive) throw notFound('Gói không tồn tại');

  const order = await prisma.order.create({
    data: { code: newOrderCode(), userId: user.id, planId: plan.id, amountVnd: plan.priceVnd, provider: env.PAYMENT_PROVIDER },
  });

  if (env.PAYMENT_PROVIDER === 'vnpay') {
    const paymentUrl = vnpay.buildPaymentUrl({
      baseUrl: env.VNPAY_URL,
      tmnCode: env.VNPAY_TMN_CODE,
      secret: env.VNPAY_HASH_SECRET,
      txnRef: order.code,
      amountVnd: order.amountVnd,
      orderInfo: `Thanh toan goi ${plan.code} don ${order.code}`,
      returnUrl: `${env.APP_URL}/payment/result`,
      ipAddr,
    });
    return { orderCode: order.code, paymentUrl };
  }
  if (env.PAYMENT_PROVIDER === 'vietqr') {
    return { orderCode: order.code, paymentUrl: `${env.APP_URL}/payment/vietqr?order=${order.code}` };
  }
  return { orderCode: order.code, paymentUrl: `${env.APP_URL}/payment/mock?order=${order.code}` };
}

/**
 * Kích hoạt gói cho đơn hàng đã thanh toán. Idempotent: gọi nhiều lần
 * (IPN gửi lại) chỉ tạo đúng một Subscription.
 * Trả về: 'OK' | 'ALREADY_PAID' | 'NOT_FOUND' | 'INVALID_AMOUNT'
 */
export async function fulfillOrder(orderCode, { amountVnd, providerTxnId, raw }) {
  const result = await prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { code: orderCode }, include: { plan: true, user: true } });
    if (!order || !order.userId) return { status: 'NOT_FOUND' };
    if (order.status === 'PAID') return { status: 'ALREADY_PAID' };
    if (order.amountVnd !== amountVnd) return { status: 'INVALID_AMOUNT' };

    const { count } = await tx.order.updateMany({
      where: { id: order.id, status: { not: 'PAID' } },
      data: { status: 'PAID', paidAt: new Date(), providerTxnId: providerTxnId ?? null, rawCallback: raw ?? undefined },
    });
    if (count !== 1) return { status: 'ALREADY_PAID' };

    const period = computeNewPeriod(await getLatestExpiry(order.userId, tx), order.plan.durationDays);
    const sub = await tx.subscription.create({
      data: { userId: order.userId, planId: order.planId, orderId: order.id, source: 'PAYMENT', ...period },
    });
    return { status: 'OK', order, sub };
  }, { isolationLevel: 'Serializable' });

  if (result.status === 'OK' && result.order.user) {
    const t = templates.paymentSuccess(result.order.user.displayName, result.order.plan.name, result.sub.expiresAt);
    sendMail({ to: result.order.user.email, ...t }).catch(() => {});
  }
  return result.status;
}

export async function markFailed(orderCode, raw) {
  await prisma.order.updateMany({ where: { code: orderCode, status: 'PENDING' }, data: { status: 'FAILED', rawCallback: raw } });
}

/** Xử lý IPN từ VNPay; trả về body JSON VNPay yêu cầu. */
export async function handleVnpayIpn(query) {
  if (!vnpay.verify(query, env.VNPAY_HASH_SECRET)) return { RspCode: '97', Message: 'Invalid Checksum' };
  const orderCode = query.vnp_TxnRef;
  const amountVnd = Math.round(Number(query.vnp_Amount) / 100);
  const success = query.vnp_ResponseCode === '00' && query.vnp_TransactionStatus === '00';

  const order = await prisma.order.findUnique({ where: { code: orderCode } });
  if (!order) return { RspCode: '01', Message: 'Order not found' };
  if (order.amountVnd !== amountVnd) return { RspCode: '04', Message: 'Invalid amount' };
  if (order.status !== 'PENDING') return { RspCode: '02', Message: 'Order already confirmed' };

  if (!success) {
    await markFailed(orderCode, query);
    return { RspCode: '00', Message: 'Confirm Success' };
  }
  const status = await fulfillOrder(orderCode, { amountVnd, providerTxnId: query.vnp_TransactionNo, raw: query });
  logger.info({ orderCode, status }, 'vnpay ipn');
  if (status === 'ALREADY_PAID') return { RspCode: '02', Message: 'Order already confirmed' };
  if (status === 'INVALID_AMOUNT') return { RspCode: '04', Message: 'Invalid amount' };
  if (status === 'NOT_FOUND') return { RspCode: '01', Message: 'Order not found' };
  return { RspCode: '00', Message: 'Confirm Success' };
}

export async function getOrderForUser(userId, code) {
  const order = await prisma.order.findFirst({
    where: { code, userId },
    select: { code: true, status: true, amountVnd: true, createdAt: true, paidAt: true, plan: { select: { code: true, name: true } } },
  });
  if (!order) throw notFound('Không tìm thấy đơn hàng');
  return order;
}

export function listOrdersForUser(userId) {
  return prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    select: { code: true, status: true, amountVnd: true, provider: true, createdAt: true, paidAt: true, plan: { select: { code: true, name: true } } },
  });
}

/** Tạo thông tin chuyển khoản VietQR cho đơn hàng của user. */
export async function getVietQrOrder(userId, code) {
  const order = await getOrderForUser(userId, code);
  const bankId = env.VIETQR_BANK_ID || 'MB';
  const accountNo = env.VIETQR_ACCOUNT_NO;
  const accountName = env.VIETQR_ACCOUNT_NAME;
  const qrUrl = accountNo
    ? `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNo)}-compact2.png?amount=${order.amountVnd}&addInfo=${encodeURIComponent(order.code)}&accountName=${encodeURIComponent(accountName || '')}`
    : null;
  return { order, bankId, accountNo, accountName, qrUrl };
}

/**
 * Xử lý webhook biến động số dư tự động từ SePay hoặc Casso.
 * Hỗ trợ xác thực bằng `VIETQR_WEBHOOK_SECRET` (Apikey / Bearer / x-webhook-secret).
 */
export async function handleVietQrWebhook({ authHeader, secretHeader, body }) {
  if (env.VIETQR_WEBHOOK_SECRET) {
    const token = secretHeader || (authHeader?.replace(/^(Apikey|Bearer)\s+/i, '') || '');
    if (token !== env.VIETQR_WEBHOOK_SECRET) {
      return { ok: false, error: 'INVALID_SECRET' };
    }
  }

  // Hỗ trợ cả payload SePay (object đơn) và Casso (mảng data[])
  const txList = Array.isArray(body?.data) ? body.data : [body];
  const results = [];

  for (const tx of txList) {
    if (!tx) continue;
    // SePay gửi transferType='in'; Casso gửi amount > 0
    if (tx.transferType && String(tx.transferType).toLowerCase() !== 'in') continue;
    const content = String(tx.content || tx.description || '');
    const amountVnd = Math.round(Number(tx.transferAmount ?? tx.amount ?? 0));
    const match = content.match(/EP\d+[A-Z0-9]+/i);
    if (!match || amountVnd <= 0) continue;

    const orderCode = match[0].toUpperCase();
    const order = await prisma.order.findUnique({ where: { code: orderCode } });
    if (!order || amountVnd < order.amountVnd) {
      results.push({ orderCode, status: order ? 'INSUFFICIENT_AMOUNT' : 'NOT_FOUND' });
      continue;
    }
    const status = await fulfillOrder(orderCode, {
      amountVnd: order.amountVnd,
      providerTxnId: String(tx.id || tx.referenceCode || `QR-${Date.now()}`),
      raw: tx,
    });
    logger.info({ orderCode, amountVnd, status }, 'vietqr webhook');
    results.push({ orderCode, status });
  }

  return { ok: true, processed: results };
}
