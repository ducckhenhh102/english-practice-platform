import { badRequest } from '../lib/errors.js';

/** validate({ body, query, params }) với Zod schema; gán lại dữ liệu đã parse. */
export const validate = (schemas) => (req, _res, next) => {
  for (const key of ['body', 'query', 'params']) {
    if (!schemas[key]) continue;
    const r = schemas[key].safeParse(req[key]);
    if (!r.success) return next(badRequest('Dữ liệu không hợp lệ', r.error.flatten()));
    if (key === 'query') req.validQuery = r.data;
    else req[key] = r.data;
  }
  next();
};
