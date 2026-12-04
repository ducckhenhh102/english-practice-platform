export class AppError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const badRequest = (message = 'Dữ liệu không hợp lệ', details) => new AppError(400, 'BAD_REQUEST', message, details);
export const unauthorized = (message = 'Chưa đăng nhập') => new AppError(401, 'UNAUTHORIZED', message);
export const forbidden = (message = 'Không có quyền truy cập') => new AppError(403, 'FORBIDDEN', message);
export const premiumRequired = () => new AppError(403, 'PREMIUM_REQUIRED', 'Nội dung này dành cho gói nâng cao');
export const sequenceLocked = (msg = 'Bạn cần hoàn thành bài trước đó để mở khóa bài này theo lộ trình') =>
  new AppError(403, 'SEQUENCE_LOCKED', msg);
export const notFound = (message = 'Không tìm thấy') => new AppError(404, 'NOT_FOUND', message);
export const conflict = (message) => new AppError(409, 'CONFLICT', message);
export const tooMany = (message) => new AppError(429, 'LIMIT_REACHED', message);
