import { cookies } from 'next/headers';
import { allow } from '../../../lib/guard';
import { UMUR, hashPassword, cocok, sesiUser } from '../../../lib/auth';
import { redis } from '../../../lib/settings';

const gagal = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'lokal';
  if (!allow(`user:${ip}`)) return gagal('Terlalu sering, tunggu 1 menit', 429);
  const body = await req.json().catch(() => null);
  const nama = String(body?.username ?? '').toLowerCase();
  const pass = String(body?.password ?? '');
  if (!/^[a-z0-9_]{3,20}$/.test(nama) || pass.length < 8 || pass.length > 72) return gagal('Username 3-20 huruf/angka, password 8-72 karakter', 400);

  try {
    if (body?.aksi === 'daftar') {
      // NX: hanya tersimpan kalau belum ada (aman dari race condition)
      if ((await redis(['SET', `user:${nama}`, hashPassword(pass), 'NX'])) === null) return gagal('Username sudah dipakai', 409);
    } else {
      const simpanan = await redis(['GET', `user:${nama}`]);
      if (typeof simpanan !== 'string' || !cocok(pass, simpanan)) return gagal('Username atau password salah', 401);
    }
    (await cookies()).set('user', sesiUser(nama), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: UMUR, path: '/' });
    return Response.json({ ok: true });
  } catch {
    return gagal('Database atau AUTH_SECRET belum diatur', 503);
  }
}

export async function DELETE() {
  (await cookies()).delete('user');
  return Response.json({ ok: true });
}
