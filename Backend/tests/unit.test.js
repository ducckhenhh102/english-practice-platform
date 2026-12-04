import { describe, expect, it } from 'vitest';
import { canAccessTier, computeNewPeriod, isSubscriptionActive } from '../src/lib/access.js';
import { computeStreak } from '../src/lib/activity.js';
import { diagnoseCambridgeError, gradeAnswer, toPublicQuestion } from '../src/lib/scoring.js';
import { nextReview } from '../src/lib/srs.js';
import { buildPaymentUrl, sign, verify } from '../src/modules/payments/vnpay.js';
import { lessons, topics } from '../src/db/content-data.js';
import { questionBody } from '../src/modules/admin/content.schema.js';

const DAY = 24 * 60 * 60 * 1000;

describe('canAccessTier', () => {
  it('FREE content is open to everyone, including guests', () => {
    expect(canAccessTier('FREE', null)).toBe(true);
    expect(canAccessTier('FREE', { role: 'USER', isPremium: false })).toBe(true);
  });
  it('PREMIUM content needs a paid plan for USER', () => {
    expect(canAccessTier('PREMIUM', null)).toBe(false);
    expect(canAccessTier('PREMIUM', { role: 'USER', isPremium: false })).toBe(false);
    expect(canAccessTier('PREMIUM', { role: 'USER', isPremium: true })).toBe(true);
  });
  it('ADMIN bypasses without buying', () => {
    expect(canAccessTier('PREMIUM', { role: 'ADMIN', isPremium: false })).toBe(true);
    expect(canAccessTier('PREMIUM', { role: 'USER', isPremium: false })).toBe(false);
  });
});

describe('subscriptions', () => {
  const now = new Date('2026-01-10T00:00:00Z');
  it('active only between startAt and expiresAt and not canceled', () => {
    const sub = { startAt: new Date(now - DAY), expiresAt: new Date(+now + DAY), canceledAt: null };
    expect(isSubscriptionActive(sub, now)).toBe(true);
    expect(isSubscriptionActive({ ...sub, expiresAt: now }, now)).toBe(false);
    expect(isSubscriptionActive({ ...sub, canceledAt: now }, now)).toBe(false);
    expect(isSubscriptionActive(null, now)).toBe(false);
  });
  it('renewal stacks on top of remaining time', () => {
    const latest = new Date(+now + 5 * DAY);
    const p = computeNewPeriod(latest, 30, now);
    expect(p.startAt).toEqual(latest);
    expect(p.expiresAt).toEqual(new Date(+latest + 30 * DAY));
  });
  it('new purchase after expiry starts now', () => {
    const p = computeNewPeriod(new Date(+now - DAY), 30, now);
    expect(p.startAt).toEqual(now);
  });
});

describe('SM-2 nextReview', () => {
  const now = new Date('2026-01-01T00:00:00Z');
  it('good answers grow the interval 1 → 6 → ~15 days', () => {
    let s = nextReview({}, 4, now);
    expect(s.intervalDays).toBe(1);
    s = nextReview(s, 4, now);
    expect(s.intervalDays).toBe(6);
    s = nextReview(s, 4, now);
    expect(s.intervalDays).toBe(15);
  });
  it('again resets repetitions and schedules in 10 minutes', () => {
    const s = nextReview({ repetitions: 3, intervalDays: 15, easeFactor: 2.5 }, 0, now);
    expect(s.repetitions).toBe(0);
    expect(s.dueAt.getTime() - now.getTime()).toBe(10 * 60 * 1000);
    expect(s.easeFactor).toBeGreaterThanOrEqual(1.3);
  });
  it('rejects invalid grades', () => {
    expect(() => nextReview({}, 2, now)).toThrow();
  });
});

describe('gradeAnswer', () => {
  it('fill blank is case/space/punctuation tolerant and accepts alternatives', () => {
    const q = { type: 'FILL_BLANK', payload: { answers: ["don't like", 'do not like'] } };
    expect(gradeAnswer(q, '  Do not   LIKE. ')).toBe(true);
    expect(gradeAnswer(q, 'don’t like')).toBe(true);
    expect(gradeAnswer(q, 'not like')).toBe(false);
  });
  it('multiple choice, true/false, reorder', () => {
    expect(gradeAnswer({ type: 'MULTIPLE_CHOICE', payload: { answer: 1 } }, 1)).toBe(true);
    expect(gradeAnswer({ type: 'MULTIPLE_CHOICE', payload: { answer: 1 } }, 0)).toBe(false);
    expect(gradeAnswer({ type: 'TRUE_FALSE', payload: { answer: false } }, false)).toBe(true);
    expect(gradeAnswer({ type: 'REORDER', payload: { answer: 'Does she speak English' } }, ['Does', 'she', 'speak', 'English'])).toBe(true);
  });
  it('public question never leaks the answer', () => {
    const pub = toPublicQuestion({ id: 'q', skill: 'GRAMMAR', type: 'FILL_BLANK', payload: { prompt: 'a ___', answers: ['x'] } });
    expect(pub.payload.answers).toBeUndefined();
    const mc = toPublicQuestion({ id: 'q', skill: 'GRAMMAR', type: 'MULTIPLE_CHOICE', payload: { prompt: 'p', options: ['a', 'b'], answer: 1 } });
    expect(mc.payload.answer).toBeUndefined();
  });
  it('grades Cambridge Word Formation and Key Word Transformation with diagnostics', () => {
    const wf = { type: 'WORD_FORMATION', payload: { prompt: 'Daily ___', baseWord: 'PREPARE', answers: ['preparation'] } };
    expect(gradeAnswer(wf, 'Preparation')).toBe(true);
    expect(gradeAnswer(wf, 'prepare')).toBe(false);

    const kwt = {
      type: 'KEYWORD_TRANSFORM',
      payload: { leadSentence: 'If you do not hurry...', keyWord: 'UNLESS', prefix: 'You will miss it', suffix: '.', minWords: 2, maxWords: 4, answers: ['unless you hurry'] },
    };
    expect(gradeAnswer(kwt, 'unless you hurry')).toBe(true);
    expect(gradeAnswer(kwt, 'if not you hurry')).toBe(false);
    expect(diagnoseCambridgeError(kwt, 'if not you hurry')).toContain('UNLESS');
    expect(diagnoseCambridgeError(kwt, 'unless')).toContain('2 đến 4');
  });
});

describe('computeStreak', () => {
  const today = new Date('2026-01-10T00:00:00Z');
  const d = (s) => new Date(`2026-01-${s}T00:00:00Z`);
  it('counts consecutive days ending today or yesterday', () => {
    expect(computeStreak([d('08'), d('09'), d('10')], today)).toBe(3);
    expect(computeStreak([d('08'), d('09')], today)).toBe(2);
    expect(computeStreak([d('07'), d('09'), d('10')], today)).toBe(2);
    expect(computeStreak([d('07')], today)).toBe(0);
  });
});

describe('vnpay', () => {
  const secret = 'TESTSECRET';
  it('signature round-trips and detects tampering', () => {
    const params = { vnp_Amount: '9900000', vnp_TxnRef: 'EP1', vnp_ResponseCode: '00', vnp_OrderInfo: 'Thanh toan goi' };
    const signed = { ...params, vnp_SecureHash: sign(params, secret) };
    expect(verify(signed, secret)).toBe(true);
    expect(verify({ ...signed, vnp_Amount: '100' }, secret)).toBe(false);
    expect(verify(signed, 'other')).toBe(false);
  });
  it('payment url contains amount x100 and a valid hash', () => {
    const url = buildPaymentUrl({ baseUrl: 'https://pay', tmnCode: 'T', secret, txnRef: 'EP1', amountVnd: 99000, orderInfo: 'Thanh toan', returnUrl: 'http://r', ipAddr: '1.1.1.1' });
    const q = Object.fromEntries(new URL(url).searchParams);
    expect(q.vnp_Amount).toBe('9900000');
    expect(verify(q, secret)).toBe(true);
  });
});

describe('content-data integrity', () => {
  it('all topics and lessons stay strictly within CEFR A1-B2', () => {
    const allowed = new Set(['A1', 'A2', 'B1', 'B2']);
    for (const t of topics) expect(allowed.has(t.level)).toBe(true);
    for (const l of lessons) expect(allowed.has(l.level)).toBe(true);
  });

  it('all topics have valid slugs and non-empty word definitions', () => {
    for (const t of topics) {
      expect(t.slug).toMatch(/^[a-z0-9-]+$/);
      expect(t.words.length).toBeGreaterThanOrEqual(5);
      for (const [term, pos, meaningVi] of t.words) {
        expect(term.length).toBeGreaterThan(0);
        expect(pos.length).toBeGreaterThan(0);
        expect(meaningVi.length).toBeGreaterThan(0);
      }
    }
  });

  it('all lesson questions match schema and self-grade as true', () => {
    for (const l of lessons) {
      for (const q of l.questions) {
        const parsed = questionBody.safeParse({ ...q, skill: 'GRAMMAR', lessonId: l.slug });
        expect(parsed.success, `${l.slug}: ${JSON.stringify(q)}`).toBe(true);
    const expected = q.type === 'FILL_BLANK' || q.type === 'WORD_FORMATION' || q.type === 'KEYWORD_TRANSFORM'
      ? q.payload.answers[0]
      : q.payload.answer;
        expect(gradeAnswer(q, expected)).toBe(true);
      }
    }
  });
});
