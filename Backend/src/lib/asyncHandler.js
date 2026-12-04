/** Bọc handler async để lỗi được chuyển tới errorHandler. */
export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
