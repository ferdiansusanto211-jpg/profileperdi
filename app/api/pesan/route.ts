import { allow, parsePesan, enqueue } from '../../../lib/guard';

export async function POST(req: Request) {
  // CORS: tolak origin lain (atur lewat environment variable, bukan hardcode)
  const origin = req.headers.get('origin');
  const allowed = process.env.ALLOWED_ORIGIN;
  if (allowed && origin && origin !== allowed) return Response.json({ error: 'origin ditolak' }, { status: 403 });

  // x-forwarded-for hanya bisa dipercaya di belakang reverse proxy
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'lokal';
  if (!allow(ip)) return Response.json({ error: 'terlalu sering' }, { status: 429, headers: { 'Retry-After': '60' } });

  const text = await req.text();
  if (text.length > 2000) return Response.json({ error: 'payload kebesaran' }, { status: 413 });
  let data: unknown;
  try { data = JSON.parse(text); } catch { return Response.json({ error: 'JSON rusak' }, { status: 400 }); }
  const item = parsePesan(data);
  const key = req.headers.get('idempotency-key');
  if (!item || !key || key.length > 64) return Response.json({ error: 'data tidak valid' }, { status: 400 });

  const status = enqueue(key, item);
  console.log(JSON.stringify({ level: 'info', event: 'pesan', status }));
  return Response.json({ status }, { status: 202 });
}
