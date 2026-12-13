import { cookies } from 'next/headers';
import { allow } from '../../../lib/guard';
import { COOKIE, UMUR, buatSesi, cekAdmin } from '../../../lib/auth';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'lokal';
  if (!allow(`login:${ip}`)) return Response.json({ error: 'Terlalu banyak percobaan, tunggu 1 menit' }, { status: 429 });
  const body = await req.json().catch(() => null);
  if (!cekAdmin(body?.username, body?.password)) return Response.json({ error: 'Username atau password salah' }, { status: 401 });
  (await cookies()).set(COOKIE, buatSesi(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: UMUR, path: '/' });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}
