import { z } from 'zod';

const password = z.string().min(8, 'Mật khẩu tối thiểu 8 ký tự').max(100);

export const registerSchema = z.object({
  email: z.string().email('Email không hợp lệ').max(200),
  password,
  displayName: z.string().trim().min(1, 'Vui lòng nhập tên').max(60),
});

export const loginSchema = z.object({
  email: z.string().email().max(200),
  password: z.string().min(1).max(100),
});

export const emailSchema = z.object({ email: z.string().email().max(200) });
export const tokenSchema = z.object({ token: z.string().min(10).max(200) });
export const resetSchema = z.object({ token: z.string().min(10).max(200), password });
export const changePasswordSchema = z.object({ currentPassword: z.string().min(1), newPassword: password });
export const googleLoginSchema = z.object({ credential: z.string().min(20).max(4096) });
