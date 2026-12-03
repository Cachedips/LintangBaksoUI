
import { z } from 'zod';

/**
 * Validasi input login pengguna.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),

  password: z
    .string()
    .min(1, 'Password wajib diisi'),
});

/**
 * Tipe data input login.
 */
export type LoginInput = z.infer<typeof loginSchema>;

/**
 * Fungsi validasi input login.
 */
export function validateLogin(data: unknown) {
  return loginSchema.safeParse(data);
}
