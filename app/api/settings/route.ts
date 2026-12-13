import { cookies } from 'next/headers';
import { COOKIE, sesiValid } from '../../../lib/auth';
import { bersihkan, simpan } from '../../../lib/settings';

export async function PUT(req: Request) {
  if (!sesiValid((await cookies()).get(COOKIE)?.value)) return Response.json({ error: 'Belum login' }, { status: 401 });
  const body = await req.json().catch(() => null);
  try {
    await simpan(bersihkan(body));
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Gagal menyimpan, cek database' }, { status: 503 });
  }
}
