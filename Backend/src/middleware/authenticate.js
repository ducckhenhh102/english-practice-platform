import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { unauthorized } from '../lib/errors.js';

function readToken(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7) : null;
}

function decode(token) {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
  return { id: payload.sub, role: payload.role };
}

/** Bắt buộc đăng nhập. Gắn req.user = { id, role }. */
export function authenticate(req, _res, next) {
  const token = readToken(req);
  if (!token) return next(unauthorized());
  try {
    req.user = decode(token);
    next();
  } catch {
    next(unauthorized('Phiên đăng nhập hết hạn'));
  }
}

/** Không bắt buộc đăng nhập (ví dụ trang danh sách công khai). */
export function optionalAuth(req, _res, next) {
  const token = readToken(req);
  if (token) {
    try {
      req.user = decode(token);
    } catch {
      /* bỏ qua token lỗi */
    }
  }
  next();
}
