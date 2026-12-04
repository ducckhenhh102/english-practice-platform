import { prisma } from '../../config/db.js';
import { logger } from '../../lib/logger.js';

/** Ghi nhật ký thao tác quản trị; lỗi ghi log không làm hỏng request. */
export async function audit(actorId, action, target, meta) {
  try {
    await prisma.auditLog.create({ data: { actorId, action, target, meta } });
  } catch (err) {
    logger.error({ err, action }, 'audit failed');
  }
}
