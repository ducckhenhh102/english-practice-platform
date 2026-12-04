import { isStaff } from '../lib/access.js';
import { getActiveSubscription } from '../modules/subscriptions/subscriptions.service.js';

/**
 * Gắn req.viewer = { id, role, isPremium } để các service quyết định
 * nội dung FREE/PREMIUM. Không chặn request — việc chặn nằm ở service
 * (vì cùng một route có thể trả về cả nội dung FREE lẫn PREMIUM).
 */
export async function loadViewer(req, _res, next) {
  try {
    if (!req.user) {
      req.viewer = null;
      return next();
    }
    const { id, role } = req.user;
    let isPremium = isStaff(role);
    if (!isPremium) isPremium = Boolean(await getActiveSubscription(id));
    req.viewer = { id, role, isPremium };
    next();
  } catch (err) {
    next(err);
  }
}
