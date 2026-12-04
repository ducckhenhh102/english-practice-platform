/**
 * Test tích hợp với PostgreSQL thật. Cần DB đã migrate + seed:
 *   cd Infra && docker compose up -d postgres
 *   cd Backend && npx prisma migrate deploy && npm run db:seed
 * Tự bỏ qua nếu không kết nối được DB.
 */
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { dbHealthy, prisma } from '../src/config/db.js';
import { env } from '../src/config/env.js';
import { sign } from '../src/modules/payments/vnpay.js';

const dbUp = await dbHealthy();
const app = createApp();
const stamp = Date.now();
const email = `it-${stamp}@example.com`;

describe.skipIf(!dbUp)('API integration', () => {
  let token;
  let userId;

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/register').send({ email, password: 'Password123', displayName: 'Tester' });
    expect(res.status).toBe(201);
    token = res.body.accessToken;
    userId = res.body.user.id;
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { startsWith: 'it-' } } });
    await prisma.$disconnect();
  });

  const auth = () => ({ Authorization: `Bearer ${token}` });

  it('new account is a plain USER without premium', async () => {
    const me = await request(app).get('/api/me').set(auth());
    expect(me.body.role).toBe('USER');
    expect(me.body.isPremium).toBe(false);
  });

  it('cannot register the same email twice, and role cannot be injected', async () => {
    const dup = await request(app).post('/api/auth/register').send({ email: email.toUpperCase(), password: 'Password123', displayName: 'x' });
    expect(dup.status).toBe(409);
    const inj = await request(app).post('/api/auth/register').send({ email: `it-${stamp}-r@example.com`, password: 'Password123', displayName: 'x', role: 'ADMIN' });
    expect(inj.body.user.role).toBe('USER');
  });

  it('wrong password is rejected', async () => {
    const res = await request(app).post('/api/auth/login').send({ email, password: 'nope-nope' });
    expect(res.status).toBe(401);
  });

  it('free content opens, premium content is locked for free users and guests', async () => {
    expect((await request(app).get('/api/vocabulary/topics/prepare-u01-objects-nationalities').set(auth())).status).toBe(200);
    const locked = await request(app).get('/api/vocabulary/topics/prepare-u11-entertainment').set(auth());
    expect(locked.status).toBe(403);
    expect(locked.body.error.code).toBe('PREMIUM_REQUIRED');
    expect((await request(app).get('/api/grammar/lessons/prepare-u11-adverbs-frequency')).status).toBe(403);
    const list = await request(app).get('/api/vocabulary/topics').set(auth());
    expect(list.body.find((t) => t.slug === 'prepare-u11-entertainment').locked).toBe(true);
  });

  it('non-admin cannot reach admin APIs', async () => {
    expect((await request(app).get('/api/admin/users').set(auth())).status).toBe(403);
    expect((await request(app).get('/api/admin/content/topics').set(auth())).status).toBe(403);
  });

  it('quiz grading does not leak answers before submit', async () => {
    const quiz = await request(app).get('/api/quizzes?source=lesson:prepare-u01-be-possessives').set(auth());
    expect(quiz.status).toBe(200);
    for (const q of quiz.body.questions) {
      expect(q.payload.answer).toBeUndefined();
      expect(q.payload.answers).toBeUndefined();
    }
    const submit = await request(app).post('/api/quizzes/submit').set(auth()).send({ source: 'lesson:prepare-u01-be-possessives', answers: [] });
    expect(submit.body.score).toBe(0);
    expect(submit.body.total).toBe(quiz.body.questions.length);
  });

  it('free users hit the daily review limit', async () => {
    await request(app).post('/api/flashcards/learn').set(auth()).send({ topicSlug: 'prepare-u01-objects-nationalities' });
    const due = await request(app).get('/api/flashcards/due').set(auth());
    const wordId = due.body.cards[0].id;
    for (let i = 0; i < env.FREE_DAILY_REVIEWS; i++) {
      const r = await request(app).post('/api/flashcards/review').set(auth()).send({ wordId, grade: 0 });
      expect(r.status).toBe(200);
    }
    const blocked = await request(app).post('/api/flashcards/review').set(auth()).send({ wordId, grade: 0 });
    expect(blocked.status).toBe(429);
  });

  it('paying (mock) unlocks premium; replaying the callback does not double-grant', async () => {
    const co = await request(app).post('/api/payments/checkout').set(auth()).send({ planCode: 'PREMIUM_1M' });
    expect(co.status).toBe(200);
    const ok = await request(app).post('/api/payments/mock/confirm').set(auth()).send({ orderCode: co.body.orderCode });
    expect(ok.body.status).toBe('PAID');
    await request(app).post('/api/payments/mock/confirm').set(auth()).send({ orderCode: co.body.orderCode });
    expect(await prisma.subscription.count({ where: { userId } })).toBe(1);

    const me = await request(app).get('/api/me').set(auth());
    expect(me.body.isPremium).toBe(true);
    // Unit 1 đã học ở test trước nên Unit 2 mở khóa ngay sau khi mua Pro; Unit 11 vẫn bị khóa theo lộ trình
    expect((await request(app).get('/api/vocabulary/topics/prepare-u02-family').set(auth())).status).toBe(200);
    const seqBlocked = await request(app).get('/api/vocabulary/topics/prepare-u11-entertainment').set(auth());
    expect(seqBlocked.status).toBe(403);
    expect(seqBlocked.body.error.code).toBe('SEQUENCE_LOCKED');

    // gói hết hạn → khóa lại
    await prisma.subscription.updateMany({ where: { userId }, data: { expiresAt: new Date(Date.now() - 1000) } });
    expect((await request(app).get('/api/vocabulary/topics/prepare-u02-family').set(auth())).status).toBe(403);
  });

  it('VNPay IPN rejects bad signatures and wrong amounts', async () => {
    const order = await prisma.order.create({
      data: { code: `EPIT${stamp}`, userId, planId: (await prisma.plan.findFirst()).id, amountVnd: 99000, provider: 'vnpay' },
    });
    const secret = env.VNPAY_HASH_SECRET;
    const base = { vnp_TxnRef: order.code, vnp_Amount: String(99000 * 100), vnp_ResponseCode: '00', vnp_TransactionStatus: '00', vnp_TransactionNo: '123' };
    const bad = await request(app).get('/api/payments/vnpay/ipn').query({ ...base, vnp_SecureHash: 'deadbeef' });
    expect(bad.body.RspCode).toBe('97');
    if (secret) {
      const wrongAmt = { ...base, vnp_Amount: '100' };
      const r = await request(app).get('/api/payments/vnpay/ipn').query({ ...wrongAmt, vnp_SecureHash: sign(wrongAmt, secret) });
      expect(r.body.RspCode).toBe('04');
    }
  });

  it('admin can open premium content without buying', async () => {
    const login = await request(app).post('/api/auth/login').send({ email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD });
    expect(login.status).toBe(200);
    expect(login.body.user.isPremium).toBe(true);
    const r = await request(app).get('/api/grammar/lessons/prepare-u11-adverbs-frequency').set({ Authorization: `Bearer ${login.body.accessToken}` });
    expect(r.status).toBe(200);
  });

  it('refresh token rotates and old token cannot be reused', async () => {
    const login = await request(app).post('/api/auth/login').send({ email, password: 'Password123' });
    const cookie = login.headers['set-cookie'];
    const r1 = await request(app).post('/api/auth/refresh').set('Cookie', cookie);
    expect(r1.status).toBe(200);
    const r2 = await request(app).post('/api/auth/refresh').set('Cookie', cookie);
    expect(r2.status).toBe(401);
  });

  it('serves only CEFR A1-B2 content, rejects C1/C2 filters, and supports placement + instant check', async () => {
    const [topicsRes, lessonsRes, badFilter] = await Promise.all([
      request(app).get('/api/vocabulary/topics'),
      request(app).get('/api/grammar/lessons'),
      request(app).get('/api/vocabulary/topics?level=C1'),
    ]);
    expect(badFilter.status).toBe(400);
    for (const t of topicsRes.body) expect(['A1', 'A2', 'B1', 'B2']).toContain(t.level);
    for (const l of lessonsRes.body) expect(['A1', 'A2', 'B1', 'B2']).toContain(l.level);

    const placement = await request(app).get('/api/quizzes/placement');
    expect(placement.status).toBe(200);
    expect(placement.body.questions.length).toBeGreaterThanOrEqual(8);
    const graded = await request(app).post('/api/quizzes/placement').send({ answers: [] });
    expect(['A1', 'A2', 'B1', 'B2']).toContain(graded.body.recommendedLevel);

    const quiz = await request(app).get('/api/quizzes?source=lesson:prepare-u01-be-possessives');
    const q0 = quiz.body.questions[0];
    const check = await request(app).post('/api/quizzes/check-one').send({ source: 'lesson:prepare-u01-be-possessives', questionId: q0.id, response: 999 });
    expect(check.status).toBe(200);
    expect(check.body.isCorrect).toBe(false);
    expect(check.body.correctAnswer).toBeDefined();
  });

  it('serves listening & speaking lessons with tier gating and transcript reveal', async () => {
    const lList = await request(app).get('/api/skills/listening').set(auth());
    expect(lList.status).toBe(200);
    expect(lList.body.length).toBeGreaterThanOrEqual(5);
    expect(lList.body.find((x) => x.slug === 'prepare-listen-u11-w-vs-v').locked).toBe(true);

    const openL = await request(app).get('/api/skills/listening/prepare-listen-u01-from-strong-weak').set(auth());
    expect(openL.status).toBe(200);
    expect(openL.body.transcript).toBeUndefined();
    const subL = await request(app).post('/api/skills/listening/prepare-listen-u01-from-strong-weak/submit').set(auth()).send({ answers: { 'u1-1': 0 } });
    expect(subL.status).toBe(200);
    expect(subL.body.transcript).toContain('Where are you from?');

    const sList = await request(app).get('/api/skills/speaking').set(auth());
    expect(sList.status).toBe(200);
    expect(sList.body.length).toBeGreaterThanOrEqual(5);
    expect((await request(app).get('/api/skills/speaking/prepare-speak-04-describing-photo').set(auth())).status).toBe(403);
  });
});
