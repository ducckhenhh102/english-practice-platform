import { prepareLessons, prepareTopics } from './prepare-l1-data.js';
import { prepareL2Topics } from './prepare-l2-vocab.js';
import { prepareL2Lessons } from './prepare-l2-grammar.js';
import { prepareL3Topics } from './prepare-l3-vocab.js';
import { prepareL3Lessons } from './prepare-l3-grammar.js';
import { prepareL4Topics } from './prepare-l4-vocab.js';
import { prepareL4Lessons } from './prepare-l4-grammar.js';
import { prepareL5Topics } from './prepare-l5-vocab.js';
import { prepareL5Lessons } from './prepare-l5-grammar.js';

// Chỉ sử dụng học liệu chuẩn Cambridge Prepare 2nd Edition Level 1 (20 Units).
// Unit 1-10: Miễn phí (FREE) | Unit 11-20: Gói nâng cao (PREMIUM).
export const plans = [
  {
    code: 'PREMIUM_1M',
    name: 'Pro 1 tháng',
    priceVnd: 99000,
    durationDays: 30,
    features: [
      'Mở khóa toàn bộ 20 Unit Cambridge Prepare Level 1 (Unit 11–20)',
      'Chế độ Học chủ động, Ghép thẻ tốc độ & Ôn tập SRS không giới hạn',
      'Giải thích đáp án chi tiết từng câu theo Answer Key chuẩn Cambridge',
    ],
  },
  {
    code: 'PREMIUM_3M',
    name: 'Pro 3 tháng',
    priceVnd: 249000,
    durationDays: 90,
    features: [
      'Tiết kiệm 16% so với gói tháng',
      'Toàn bộ 20 Unit từ vựng, ngữ pháp & bài tập Cambridge không giới hạn',
      'Theo dõi tiến độ & ôn tập SRS thông minh mỗi ngày',
    ],
  },
  {
    code: 'PREMIUM_12M',
    name: 'Pro 12 tháng',
    priceVnd: 799000,
    durationDays: 365,
    features: [
      'Tiết kiệm 33% — Đồng hành trọn bộ giáo trình Cambridge',
      'Mở khóa toàn bộ học liệu & ôn tập không giới hạn',
      'Ưu tiên cập nhật miễn phí kỹ năng Nghe & Nói khi ra mắt',
    ],
  },
];

const rawTopics = [...prepareTopics, ...prepareL2Topics, ...prepareL3Topics, ...prepareL4Topics, ...prepareL5Topics];
const rawLessons = [...prepareLessons, ...prepareL2Lessons, ...prepareL3Lessons, ...prepareL4Lessons, ...prepareL5Lessons];

// Chỉ miễn phí duy nhất Unit 1 của A1 (order === 1); các Unit còn lại thuộc gói Pro (PREMIUM).
export const topics = rawTopics.map((t) => ({ ...t, accessTier: t.order === 1 ? 'FREE' : 'PREMIUM' }));
export const lessons = rawLessons.map((l) => ({ ...l, accessTier: l.order === 1 ? 'FREE' : 'PREMIUM' }));
