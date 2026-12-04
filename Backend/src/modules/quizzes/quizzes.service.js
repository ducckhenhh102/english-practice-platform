import { Prisma } from '@prisma/client';
import { prisma } from '../../config/db.js';
import { canAccessTier } from '../../lib/access.js';
import { addActivity } from '../../lib/activity.js';
import { badRequest, notFound, premiumRequired } from '../../lib/errors.js';
import { diagnoseCambridgeError, gradeAnswer, toPublicQuestion } from '../../lib/scoring.js';
import { getAccessibleLesson } from '../grammar/grammar.service.js';
import { completeLesson } from '../grammar/grammar.service.js';
import { getAccessibleTopic } from '../vocabulary/vocabulary.service.js';
import { TOEIC_EXAMS, buildToeicQuestions, estimateCefrFromToeic, scaleToeicSection } from './toeic-bank.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2'];

/** source: "lesson:<slug>" | "topic:<slug>" | "cambridge:<level>" → danh sách câu hỏi (đã kiểm tra quyền). */
async function loadQuestions(source, viewer, typeFilter) {
  const [kind, slug] = String(source).split(':');
  if (kind === 'lesson') {
    const lesson = await getAccessibleLesson(slug, viewer);
    return prisma.question.findMany({ where: { lessonId: lesson.id }, orderBy: { createdAt: 'asc' } });
  }
  if (kind === 'topic') {
    const topic = await getAccessibleTopic(slug, viewer);
    return prisma.question.findMany({
      where: { skill: 'VOCAB', word: { topics: { some: { topicId: topic.id } } } },
      orderBy: { createdAt: 'asc' },
    });
  }
  if (kind === 'cambridge') {
    const lv = slug.toUpperCase();
    if (!LEVELS.includes(lv)) throw badRequest('Cấp độ Cambridge chỉ hỗ trợ A1–B2');
    const qs = await prisma.question.findMany({
      where: {
        lesson: { isPublished: true, level: lv },
        ...(typeFilter ? { type: typeFilter } : {}),
      },
      orderBy: { createdAt: 'asc' },
      include: { lesson: { select: { accessTier: true, title: true, slug: true } } },
    });
    const accessible = qs.filter((q) => canAccessTier(q.lesson.accessTier, viewer));
    if (qs.length > 0 && accessible.length === 0) throw premiumRequired();
    return accessible;
  }
  throw badRequest('source không hợp lệ');
}

export async function getQuiz(source, viewer, typeFilter) {
  const questions = await loadQuestions(source, viewer, typeFilter);
  return { source, questions: questions.map(toPublicQuestion) };
}

/** Kiểm tra tức thì 1 câu hỏi khi người học bấm "Kiểm tra" (kèm chẩn đoán lỗi Cambridge). */
export async function checkSingleQuestion(viewer, { source, questionId, response }) {
  const questions = await loadQuestions(source, viewer);
  const q = questions.find((item) => item.id === questionId);
  if (!q) throw notFound('Không tìm thấy câu hỏi');
  const isCorrect = response !== null && response !== undefined && gradeAnswer(q, response);
  return {
    questionId: q.id,
    isCorrect,
    correctAnswer: q.payload.answer ?? q.payload.answers,
    diagnostic: isCorrect ? null : diagnoseCambridgeError(q, response),
    explanation: q.explanation,
  };
}

export async function submitQuiz(viewer, { source, answers }) {
  const questions = await loadQuestions(source, viewer);
  if (!questions.length) throw badRequest('Bài này chưa có câu hỏi');
  const byId = new Map(questions.map((q) => [q.id, q]));
  const responses = new Map(answers.map((a) => [a.questionId, a.response]));

  const results = questions.map((q) => {
    const response = responses.has(q.id) ? responses.get(q.id) : null;
    const isCorrect = response !== null && gradeAnswer(q, response);
    return {
      questionId: q.id,
      response,
      isCorrect,
      correctAnswer: q.payload.answer ?? q.payload.answers,
      diagnostic: isCorrect ? null : diagnoseCambridgeError(q, response),
      explanation: q.explanation,
    };
  });
  const unknown = answers.filter((a) => !byId.has(a.questionId));
  if (unknown.length) throw badRequest('Có câu hỏi không thuộc bài này');

  const score = results.filter((r) => r.isCorrect).length;
  const attempt = await prisma.attempt.create({
    data: {
      userId: viewer.id,
      source,
      score,
      total: questions.length,
      answers: { create: results.map((r) => ({ questionId: r.questionId, response: r.response ?? Prisma.JsonNull, isCorrect: r.isCorrect })) },
    },
  });
  await addActivity(viewer.id, { xp: Math.max(2, score * 3) });

  let autoCompleted = false;
  if (source.startsWith('lesson:') && score / questions.length >= 0.7) {
    await completeLesson(source.slice(7), viewer);
    autoCompleted = true;
  }

  return { attemptId: attempt.id, score, total: questions.length, autoCompleted, results };
}

/** Tổng quan ngân hàng bài luyện Use of English theo từng cấp kỳ thi Cambridge (A1–B2). */
export async function getCambridgeOverview(viewer) {
  const lessons = await prisma.grammarLesson.findMany({
    where: { isPublished: true, level: { in: LEVELS } },
    select: { level: true, accessTier: true, questions: { select: { type: true } } },
  });
  const examNames = {
    A1: 'Cambridge A1 Foundation',
    A2: 'A2 Key (KET)',
    B1: 'B1 Preliminary (PET)',
    B2: 'B2 First (FCE)',
  };
  return LEVELS.map((lv) => {
    const lvLessons = lessons.filter((l) => l.level === lv);
    const allQs = lvLessons.flatMap((l) => l.questions);
    const hasFree = lvLessons.some((l) => canAccessTier(l.accessTier, viewer));
    return {
      level: lv,
      examName: examNames[lv],
      locked: !hasFree,
      totalQuestions: allQs.length,
      byType: {
        MULTIPLE_CHOICE: allQs.filter((q) => q.type === 'MULTIPLE_CHOICE').length,
        FILL_BLANK: allQs.filter((q) => q.type === 'FILL_BLANK').length,
        WORD_FORMATION: allQs.filter((q) => q.type === 'WORD_FORMATION').length,
        KEYWORD_TRANSFORM: allQs.filter((q) => q.type === 'KEYWORD_TRANSFORM').length,
      },
    };
  });
}

/** Đề kiểm tra trình độ đầu vào (tối đa 12 câu; ưu tiên rải đều A1–B2, nếu mới có A1 thì lấy trải đều các Unit). */
async function loadPlacementQuestions() {
  const picked = [];
  for (const level of LEVELS) {
    const qs = await prisma.question.findMany({
      where: { lesson: { isPublished: true, level } },
      orderBy: { createdAt: 'asc' },
      take: 3,
      include: { lesson: { select: { level: true, title: true } } },
    });
    picked.push(...qs);
  }
  if (picked.length < 12) {
    const more = await prisma.question.findMany({
      where: { lesson: { isPublished: true, level: { in: LEVELS } }, id: { notIn: picked.map((q) => q.id) } },
      orderBy: [{ lesson: { order: 'asc' } }, { createdAt: 'asc' }],
      take: 12 - picked.length,
      include: { lesson: { select: { level: true, title: true } } },
    });
    picked.push(...more);
  }
  return picked;
}

export async function getPlacementQuiz() {
  const qs = await loadPlacementQuestions();
  return {
    levels: LEVELS,
    questions: qs.map((q) => ({ ...toPublicQuestion(q), level: q.lesson.level, topicTitle: q.lesson.title })),
  };
}

export async function submitPlacementQuiz(answers) {
  const qs = await loadPlacementQuestions();
  const responses = new Map(answers.map((a) => [a.questionId, a.response]));
  const breakdown = Object.fromEntries(LEVELS.map((l) => [l, { correct: 0, total: 0 }]));

  const results = qs.map((q) => {
    const response = responses.has(q.id) ? responses.get(q.id) : null;
    const isCorrect = response !== null && gradeAnswer(q, response);
    breakdown[q.lesson.level].total += 1;
    if (isCorrect) breakdown[q.lesson.level].correct += 1;
    return {
      questionId: q.id,
      level: q.lesson.level,
      isCorrect,
      correctAnswer: q.payload.answer ?? q.payload.answers,
      explanation: q.explanation,
    };
  });

  let recommendedLevel = 'A1';
  if (breakdown.A1.total > 0 && breakdown.A1.correct / breakdown.A1.total >= 0.66) recommendedLevel = 'A2';
  if (recommendedLevel === 'A2' && breakdown.A2.total > 0 && breakdown.A2.correct / breakdown.A2.total >= 0.66) recommendedLevel = 'B1';
  if (recommendedLevel === 'B1' && breakdown.B1.total > 0 && breakdown.B1.correct / breakdown.B1.total >= 0.66) recommendedLevel = 'B2';

  const score = results.filter((r) => r.isCorrect).length;
  return { score, total: qs.length, recommendedLevel, breakdown, results };
}

export function listAttempts(userId, take = 20) {
  return prisma.attempt.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take,
    select: { id: true, source: true, score: true, total: true, createdAt: true },
  });
}

export async function listExams(viewer) {
  return TOEIC_EXAMS.map((exam) => {
    const built = buildToeicQuestions(exam.id);
    const qs = built?.questions || [];
    const parts = [...new Set(qs.map((q) => q.part))];
    return {
      id: exam.id,
      category: exam.category,
      title: exam.title,
      description: exam.description,
      level: exam.level,
      durationMinutes: exam.durationMinutes,
      tier: exam.tier,
      availableQuestions: qs.length,
      parts,
      hasListening: qs.some((q) => q.section === 'LISTENING'),
      hasReading: qs.some((q) => q.section === 'READING'),
      locked: !canAccessTier(exam.tier, viewer),
    };
  });
}

export async function getExam(examId, viewer) {
  const built = buildToeicQuestions(examId);
  if (!built) throw notFound('Không tìm thấy đề thi TOEIC');
  const { exam, questions } = built;
  if (!canAccessTier(exam.tier, viewer)) throw premiumRequired();
  return {
    id: exam.id,
    category: exam.category,
    title: exam.title,
    description: exam.description,
    level: exam.level,
    durationMinutes: exam.durationMinutes,
    tier: exam.tier,
    questions: questions.map(({ answer, explanation, ...pub }) => pub),
  };
}

export async function submitExam(viewer, examId, { answers, durationSeconds }) {
  const built = buildToeicQuestions(examId);
  if (!built) throw notFound('Không tìm thấy đề thi TOEIC');
  const { exam, questions } = built;
  if (!canAccessTier(exam.tier, viewer)) throw premiumRequired();
  if (!questions.length) throw badRequest('Đề thi hiện chưa có câu hỏi');

  const responses = new Map(answers.map((a) => [a.questionId, a.response]));
  const partBreakdown = {};

  const results = questions.map((q) => {
    const response = responses.has(q.id) ? responses.get(q.id) : null;
    const isCorrect = typeof response === 'number' && response === q.answer;
    if (!partBreakdown[q.part]) partBreakdown[q.part] = { part: q.part, section: q.section, correct: 0, total: 0 };
    partBreakdown[q.part].total += 1;
    if (isCorrect) partBreakdown[q.part].correct += 1;
    return {
      questionId: q.id,
      number: q.number,
      part: q.part,
      section: q.section,
      response,
      isCorrect,
      correctAnswer: q.answer,
      explanation: q.explanation,
      audioScript: q.audioScript || null,
    };
  });

  const score = results.filter((r) => r.isCorrect).length;
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);
  const score10 = Math.round((score / total) * 100) / 10;

  const listeningItems = results.filter((r) => r.section === 'LISTENING');
  const readingItems = results.filter((r) => r.section === 'READING');
  const listeningCorrect = listeningItems.filter((r) => r.isCorrect).length;
  const readingCorrect = readingItems.filter((r) => r.isCorrect).length;
  const listeningScore = listeningItems.length ? scaleToeicSection(listeningCorrect, listeningItems.length) : 0;
  const readingScore = readingItems.length ? scaleToeicSection(readingCorrect, readingItems.length) : 0;
  const toeicTotal = listeningScore + readingScore;
  const toeicMax = (listeningItems.length ? 495 : 0) + (readingItems.length ? 495 : 0);

  let attemptId = null;
  if (viewer?.id) {
    const attempt = await prisma.attempt.create({
      data: {
        userId: viewer.id,
        source: `toeic:${exam.id}`,
        score,
        total,
      },
    });
    attemptId = attempt.id;
    await addActivity(viewer.id, { xp: Math.max(8, score * 4) });
  }

  return {
    attemptId,
    examId: exam.id,
    title: exam.title,
    score,
    total,
    score10,
    percentage,
    passed: percentage >= 60,
    listeningCorrect,
    listeningTotal: listeningItems.length,
    listeningScore,
    readingCorrect,
    readingTotal: readingItems.length,
    readingScore,
    toeicTotal,
    toeicMax,
    cefrEstimate: toeicMax === 990 ? estimateCefrFromToeic(toeicTotal) : null,
    partBreakdown: Object.values(partBreakdown).sort((a, b) => a.part - b.part),
    durationSeconds: durationSeconds ?? null,
    results,
  };
}
