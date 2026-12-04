import { Router } from 'express';
import { prisma } from '../../config/db.js';
import { computeStreak, vnDate } from '../../lib/activity.js';
import { ah } from '../../lib/asyncHandler.js';
import { authenticate } from '../../middleware/authenticate.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2'];

export const progressRouter = Router();
progressRouter.use(authenticate);

progressRouter.get('/', ah(async (req, res) => {
  const userId = req.user.id;
  const since = new Date(vnDate().getTime() - 365 * 24 * 60 * 60 * 1000);

  const [activity, userWords, doneLessons, dueNow, attempts, allTopics, allLessons] = await Promise.all([
    prisma.dailyActivity.findMany({ where: { userId, date: { gte: since } }, orderBy: { date: 'asc' } }),
    prisma.userWordProgress.findMany({ where: { userId }, select: { wordId: true, intervalDays: true, repetitions: true } }),
    prisma.lessonProgress.findMany({ where: { userId }, select: { lessonId: true } }),
    prisma.userWordProgress.count({ where: { userId, dueAt: { lte: new Date() } } }),
    prisma.attempt.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 8, select: { id: true, source: true, score: true, total: true, createdAt: true } }),
    prisma.topic.findMany({ where: { isPublished: true, level: { in: LEVELS } }, select: { level: true, words: { select: { wordId: true } } } }),
    prisma.grammarLesson.findMany({ where: { isPublished: true, level: { in: LEVELS } }, select: { id: true, level: true } }),
  ]);

  const learnedWordIds = new Set(userWords.map((w) => w.wordId));
  const doneLessonIds = new Set(doneLessons.map((l) => l.lessonId));

  const levels = LEVELS.map((lv) => {
    const lvTopics = allTopics.filter((t) => t.level === lv);
    const wordIds = [...new Set(lvTopics.flatMap((t) => t.words.map((w) => w.wordId)))];
    const wordsLearned = wordIds.filter((id) => learnedWordIds.has(id)).length;
    const lvLessons = allLessons.filter((l) => l.level === lv);
    const lessonsDone = lvLessons.filter((l) => doneLessonIds.has(l.id)).length;
    const totalUnits = wordIds.length + lvLessons.length * 5;
    const doneUnits = wordsLearned + lessonsDone * 5;
    return {
      level: lv,
      topicsTotal: lvTopics.length,
      wordsTotal: wordIds.length,
      wordsLearned,
      lessonsTotal: lvLessons.length,
      lessonsDone,
      percent: totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0,
    };
  });

  const srsStages = {
    learning: userWords.filter((w) => w.intervalDays < 3).length,
    reviewing: userWords.filter((w) => w.intervalDays >= 3 && w.intervalDays < 21).length,
    mastered: userWords.filter((w) => w.intervalDays >= 21).length,
  };

  const todayKey = vnDate().toISOString().slice(0, 10);
  const today = activity.find((a) => a.date.toISOString().slice(0, 10) === todayKey);

  res.json({
    streak: computeStreak(activity.filter((a) => a.reviews > 0 || a.xp > 0).map((a) => a.date)),
    totalXp: activity.reduce((s, a) => s + a.xp, 0),
    today: { reviews: today?.reviews ?? 0, xp: today?.xp ?? 0 },
    wordsLearning: userWords.length,
    wordsMastered: srsStages.mastered,
    lessonsCompleted: doneLessons.length,
    dueNow,
    levels,
    srsStages,
    last30Days: activity.slice(-30).map((a) => ({ date: a.date.toISOString().slice(0, 10), reviews: a.reviews, xp: a.xp })),
    recentAttempts: attempts,
  });
}));
