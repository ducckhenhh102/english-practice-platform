/**
 * SM-2 rút gọn cho flashcard.
 * grade: 0 = Again (quên), 3 = Hard, 4 = Good, 5 = Easy
 */
export const GRADES = { again: 0, hard: 3, good: 4, easy: 5 };

export function nextReview(state, grade, now = new Date()) {
  if (![0, 3, 4, 5].includes(grade)) throw new Error('invalid grade');
  let { easeFactor = 2.5, intervalDays = 0, repetitions = 0 } = state || {};

  if (grade < 3) {
    repetitions = 0;
    intervalDays = 0; // ôn lại ngay trong phiên (10 phút)
  } else {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = grade === 3 ? 3 : 6;
    else intervalDays = Math.round(intervalDays * easeFactor * (grade === 3 ? 0.8 : grade === 5 ? 1.3 : 1));
  }

  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)));
  easeFactor = Math.round(easeFactor * 100) / 100;

  const dueAt = intervalDays === 0
    ? new Date(now.getTime() + 10 * 60 * 1000)
    : new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return { easeFactor, intervalDays, repetitions, dueAt, lastReviewedAt: now };
}
