
import { NextRequest, NextResponse } from 'next/server';
import { login } from '@/lib/services/auth.service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const identifier = String(body.identifier ?? '').trim();
    const password = String(body.password ?? '');

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, message: 'Email dan password wajib diisi.' },
        { status: 400 },
      );
    }

    // Saat ini autentikasi Supabase menggunakan email.
    const user = await login({
      email: identifier,
      password,
    });

    return NextResponse.json({
      success: true,
      message: 'Login berhasil.',
      data: user,
      meta: { timestamp: new Date().toISOString() },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Gagal masuk. Silakan coba kembali.',
      },
      { status: 401 },
    );
  }
}
