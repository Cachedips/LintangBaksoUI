
import type { User } from '@/lib/types';
import { createClient } from '@/lib/supabase/server';

export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Login menggunakan Supabase Auth.
 * Sesi akan dikelola melalui cookie oleh Supabase SSR.
 */
export async function login(
  payload: LoginPayload,
): Promise<User> {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: payload.email,
    password: payload.password,
  });

  if (error || !data.user) {
    throw new Error('Email atau password tidak valid.');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, email, phone, avatar_url, role')
    .eq('id', data.user.id)
    .single();

  if (profileError || !profile) {
    await supabase.auth.signOut();
    throw new Error('Profil pengguna tidak ditemukan.');
  }

  return {
    id: profile.id,
    name: profile.full_name,
    email: profile.email,
    phone: profile.phone,
    avatarUrl: profile.avatar_url,
    role: profile.role,
  };
}

/**
 * Logout dan hapus sesi autentikasi.
 */
export async function logout(): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error('Gagal keluar dari akun.');
  }
}

/**
 * Mengambil pengguna yang sedang login.
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();

  const { data: authData, error: authError } =
    await supabase.auth.getUser();

  if (authError || !authData.user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, email, phone, avatar_url, role')
    .eq('id', authData.user.id)
    .single();

  if (profileError || !profile) {
    return null;
  }

  return {
    id: profile.id,
    name: profile.full_name,
    email: profile.email,
    phone: profile.phone,
    avatarUrl: profile.avatar_url,
    role: profile.role,
  };
}
