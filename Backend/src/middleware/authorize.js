import { forbidden, unauthorized } from '../lib/errors.js';

/** Chỉ cho phép các role được liệt kê. */
export const authorize = (...roles) => (req, _res, next) => {
  if (!req.user) return next(unauthorized());
  if (!roles.includes(req.user.role)) return next(forbidden());
  next();
};
