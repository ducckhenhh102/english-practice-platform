import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { prisma } from '../config/db.js';
import { env } from '../config/env.js';
import { lessons, plans, topics } from './content-data.js';
import { listeningLessons, speakingLessons } from './prepare-skills-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENRICHED_PATH = path.join(__dirname, 'vocab-enriched.json');

function loadEnriched() {
  try {
    return JSON.parse(fs.readFileSync(ENRICHED_PATH, 'utf-8'));
  } catch {
    return {};
  }
}

async function seedAdmin() {
  const email = env.ADMIN_EMAIL.toLowerCase();
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return console.log(`• Admin ${email} đã tồn tại`);
  await prisma.user.create({
    data: { email, passwordHash: await bcrypt.hash(env.ADMIN_PASSWORD, 10), displayName: 'Administrator', role: 'ADMIN', emailVerifiedAt: new Date() },
  });
  console.log(`• Tạo admin ${email}`);
}

async function seedPlans() {
  for (const p of plans) {
    await prisma.plan.upsert({ where: { code: p.code }, create: p, update: { name: p.name, priceVnd: p.priceVnd, durationDays: p.durationDays, features: p.features } });
  }
  console.log(`• ${plans.length} gói`);
}

/** Câu hỏi "chọn nghĩa đúng" tự sinh cho mỗi từ trong topic. */
function meaningQuestion(word, all) {
  const others = all.filter((w) => w[0] !== word.term).map((w) => w[2]).slice(0, 3);
  const options = [...others];
  const answer = Math.floor(Math.random() * (options.length + 1));
  options.splice(answer, 0, word.meaningVi);
  return { skill: 'VOCAB', type: 'MULTIPLE_CHOICE', payload: { prompt: `"${word.term}" nghĩa là gì?`, options, answer }, wordId: word.id };
}

async function seedTopics() {
  // Xóa toàn bộ chủ đề cũ không thuộc bộ Cambridge hiện tại
  await prisma.topic.deleteMany({
    where: { slug: { notIn: topics.map((t) => t.slug) } },
  });

  const enriched = loadEnriched();
  let wordCount = 0;

  for (const t of topics) {
    const { words, ...data } = t;
    const topic = await prisma.topic.upsert({ where: { slug: t.slug }, create: data, update: data });
    for (const [i, [term, partOfSpeech, meaningVi, example, exampleVi, bookIpa]] of words.entries()) {
      const extra = enriched[`${term}::${partOfSpeech}`] || {};
      const payload = {
        ipa: bookIpa || extra.ipa || null,
        definitionEn: extra.definitionEn || null,
        audioUrl: extra.audioUrl || null,
        meaningVi,
        example: example || extra.apiExample || null,
        exampleVi: exampleVi || null,
      };
      const word = await prisma.word.upsert({
        where: { term_partOfSpeech: { term, partOfSpeech } },
        create: { term, partOfSpeech, ...payload },
        update: payload,
      });
      await prisma.topicWord.upsert({
        where: { topicId_wordId: { topicId: topic.id, wordId: word.id } },
        create: { topicId: topic.id, wordId: word.id, order: i },
        update: { order: i },
      });
      const hasQ = await prisma.question.count({ where: { wordId: word.id } });
      if (!hasQ) await prisma.question.create({ data: meaningQuestion(word, words) });
      wordCount++;
    }
  }
  console.log(`• ${topics.length} chủ đề A1–B2 (${wordCount} từ vựng)`);
}

async function seedLessons() {
  // Xóa toàn bộ bài ngữ pháp cũ không thuộc bộ Cambridge hiện tại
  await prisma.grammarLesson.deleteMany({
    where: { slug: { notIn: lessons.map((l) => l.slug) } },
  });

  for (const l of lessons) {
    const { questions, ...data } = l;
    const lesson = await prisma.grammarLesson.upsert({ where: { slug: l.slug }, create: data, update: data });
    const existingCount = await prisma.question.count({ where: { lessonId: lesson.id } });
    if (existingCount === 0) {
      await prisma.question.createMany({ data: questions.map((q) => ({ ...q, skill: 'GRAMMAR', lessonId: lesson.id })) });
    } else if (existingCount < questions.length) {
      const answered = await prisma.attemptAnswer.count({ where: { question: { lessonId: lesson.id } } });
      if (answered === 0) {
        await prisma.question.deleteMany({ where: { lessonId: lesson.id } });
        await prisma.question.createMany({ data: questions.map((q) => ({ ...q, skill: 'GRAMMAR', lessonId: lesson.id })) });
      }
    }
  }
  console.log(`• ${lessons.length} bài ngữ pháp A1–B2`);
}

async function seedSkills() {
  for (const l of listeningLessons) {
    await prisma.listeningLesson.upsert({ where: { slug: l.slug }, create: l, update: l });
  }
  for (const s of speakingLessons) {
    await prisma.speakingLesson.upsert({ where: { slug: s.slug }, create: s, update: s });
  }
  console.log(`• ${listeningLessons.length} bài Nghe & ${speakingLessons.length} bài Nói`);
}

async function main() {
  await seedAdmin();
  await seedPlans();
  await seedTopics();
  await seedLessons();
  await seedSkills();
}

main()
  .then(() => console.log('Seed xong.'))
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
