import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().default('postgresql://english:english@localhost:5432/english'),
  JWT_ACCESS_SECRET: z.string().min(8).default('dev-access-secret'),
  JWT_REFRESH_SECRET: z.string().min(8).default('dev-refresh-secret'),
  ACCESS_TOKEN_TTL: z.string().default('15m'),
  REFRESH_TOKEN_DAYS: z.coerce.number().default(30),
  CORS_ORIGINS: z.string().default('http://localhost:5173,http://localhost:5174'),
  APP_URL: z.string().default('http://localhost:5173'),
  API_URL: z.string().default('http://localhost:4000'),
  ADMIN_EMAIL: z.string().email().default('admin@example.com'),
  ADMIN_PASSWORD: z.string().min(8).default('Admin@123456'),
  FREE_DAILY_REVIEWS: z.coerce.number().default(20),
  SMTP_HOST: z.string().optional().default(''),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().optional().default(''),
  SMTP_PASS: z.string().optional().default(''),
  MAIL_FROM: z.string().default('English Practice <no-reply@example.com>'),
  PAYMENT_PROVIDER: z.enum(['vnpay', 'vietqr', 'mock']).default('mock'),
  VNPAY_TMN_CODE: z.string().optional().default(''),
  VNPAY_HASH_SECRET: z.string().optional().default(''),
  VNPAY_URL: z.string().default('https://sandbox.vnpayment.vn/paymentv2/vpcpay.html'),
  VIETQR_BANK_ID: z.string().optional().default('MB'),
  VIETQR_ACCOUNT_NO: z.string().optional().default(''),
  VIETQR_ACCOUNT_NAME: z.string().optional().default(''),
  VIETQR_WEBHOOK_SECRET: z.string().optional().default(''),
  GOOGLE_CLIENT_ID: z.string().optional().default(''),
  MEDIA_BASE_URL: z.string().optional().default(''),
});

const parsed = schema.parse(process.env);

if (parsed.NODE_ENV === 'production') {
  const weakSecrets = ['change-me', 'dev-access-secret', 'dev-refresh-secret'];
  if (weakSecrets.some((w) => parsed.JWT_ACCESS_SECRET.startsWith(w) || parsed.JWT_REFRESH_SECRET.startsWith(w))) {
    throw new Error('JWT secrets must be changed in production');
  }
  if (parsed.PAYMENT_PROVIDER === 'mock') {
    throw new Error('PAYMENT_PROVIDER=mock is not allowed in production');
  }
}

export const env = {
  ...parsed,
  corsOrigins: parsed.CORS_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean),
};
