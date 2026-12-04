import { z } from 'zod';

export const level = z.enum(['A1', 'A2', 'B1', 'B2']);
export const tier = z.enum(['FREE', 'PREMIUM']);
const slug = z.string().regex(/^[a-z0-9-]+$/, 'slug chỉ gồm a-z, 0-9, -').max(80);
const url = z.string().url().max(500).nullable().optional();

export const topicBody = z.object({
  slug,
  name: z.string().trim().min(1).max(100),
  description: z.string().max(500).nullable().optional(),
  level,
  accessTier: tier.default('FREE'),
  imageUrl: url,
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

export const wordBody = z.object({
  term: z.string().trim().min(1).max(100),
  ipa: z.string().max(100).nullable().optional(),
  partOfSpeech: z.string().max(30).optional(),
  meaningVi: z.string().trim().min(1).max(300),
  definitionEn: z.string().max(500).nullable().optional(),
  example: z.string().max(500).nullable().optional(),
  exampleVi: z.string().max(500).nullable().optional(),
  audioUrl: url,
  imageUrl: url,
});

export const lessonBody = z.object({
  slug,
  title: z.string().trim().min(1).max(150),
  summary: z.string().max(500).nullable().optional(),
  level,
  contentMd: z.string().min(1).max(50000),
  accessTier: tier.default('FREE'),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
});

const payloads = {
  MULTIPLE_CHOICE: z.object({ prompt: z.string().min(1), options: z.array(z.string().min(1)).min(2).max(6), answer: z.number().int().min(0) })
    .refine((p) => p.answer < p.options.length, 'answer phải là chỉ số trong options'),
  FILL_BLANK: z.object({ prompt: z.string().includes('___', { message: 'prompt phải chứa ___' }), answers: z.array(z.string().min(1)).min(1) }),
  TRUE_FALSE: z.object({ prompt: z.string().min(1), answer: z.boolean() }),
  REORDER: z.object({ prompt: z.string().min(1), tokens: z.array(z.string().min(1)).min(2), answer: z.string().min(1) }),
  WORD_FORMATION: z.object({
    prompt: z.string().includes('___', { message: 'prompt phải chứa ___' }),
    baseWord: z.string().min(1),
    answers: z.array(z.string().min(1)).min(1),
  }),
  KEYWORD_TRANSFORM: z.object({
    leadSentence: z.string().min(1),
    keyWord: z.string().min(1),
    prefix: z.string(),
    suffix: z.string(),
    minWords: z.number().int().min(1).default(2),
    maxWords: z.number().int().min(1).default(5),
    answers: z.array(z.string().min(1)).min(1),
  }),
};

export const questionBody = z
  .object({
    skill: z.enum(['VOCAB', 'GRAMMAR', 'LISTENING', 'SPEAKING']),
    type: z.enum(['MULTIPLE_CHOICE', 'FILL_BLANK', 'TRUE_FALSE', 'REORDER', 'WORD_FORMATION', 'KEYWORD_TRANSFORM']),
    payload: z.any(),
    explanation: z.string().max(1000).nullable().optional(),
    wordId: z.string().nullable().optional(),
    lessonId: z.string().nullable().optional(),
  })
  .superRefine((q, ctx) => {
    const r = payloads[q.type].safeParse(q.payload);
    if (!r.success) ctx.addIssue({ code: 'custom', path: ['payload'], message: r.error.issues.map((i) => i.message).join('; ') });
    if (!q.wordId && !q.lessonId) ctx.addIssue({ code: 'custom', path: ['wordId'], message: 'Cần gắn câu hỏi với wordId hoặc lessonId' });
  });

export { payloads as questionPayloads };
