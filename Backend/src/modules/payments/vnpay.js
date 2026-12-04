import crypto from 'node:crypto';

/**
 * Tiện ích ký/kiểm tra chữ ký VNPay (API v2.1.0).
 * Chuỗi ký: các tham số vnp_* sắp xếp theo key, key/value encodeURIComponent,
 * khoảng trắng thành '+', nối bằng '&', HMAC-SHA512 với hash secret.
 */
function encode(v) {
  return encodeURIComponent(String(v)).replace(/%20/g, '+');
}

export function buildSignData(params) {
  return Object.keys(params)
    .filter((k) => k !== 'vnp_SecureHash' && k !== 'vnp_SecureHashType' && params[k] !== undefined && params[k] !== '')
    .sort()
    .map((k) => `${encode(k)}=${encode(params[k])}`)
    .join('&');
}

export function sign(params, secret) {
  return crypto.createHmac('sha512', secret).update(Buffer.from(buildSignData(params), 'utf-8')).digest('hex');
}

export function verify(params, secret) {
  const given = String(params.vnp_SecureHash || '').toLowerCase();
  if (!given || !secret) return false;
  const expected = sign(params, secret);
  return given.length === expected.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected));
}

/** yyyyMMddHHmmss theo giờ GMT+7 như VNPay yêu cầu. */
export function vnpDate(d = new Date()) {
  const t = new Date(d.getTime() + 7 * 60 * 60 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${t.getUTCFullYear()}${p(t.getUTCMonth() + 1)}${p(t.getUTCDate())}${p(t.getUTCHours())}${p(t.getUTCMinutes())}${p(t.getUTCSeconds())}`;
}

export function buildPaymentUrl({ baseUrl, tmnCode, secret, txnRef, amountVnd, orderInfo, returnUrl, ipAddr, now = new Date() }) {
  const params = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: tmnCode,
    vnp_Locale: 'vn',
    vnp_CurrCode: 'VND',
    vnp_TxnRef: txnRef,
    vnp_OrderInfo: orderInfo,
    vnp_OrderType: 'other',
    vnp_Amount: amountVnd * 100,
    vnp_ReturnUrl: returnUrl,
    vnp_IpAddr: ipAddr || '127.0.0.1',
    vnp_CreateDate: vnpDate(now),
    vnp_ExpireDate: vnpDate(new Date(now.getTime() + 15 * 60 * 1000)),
  };
  const secureHash = sign(params, secret);
  return `${baseUrl}?${buildSignData(params)}&vnp_SecureHash=${secureHash}`;
}
