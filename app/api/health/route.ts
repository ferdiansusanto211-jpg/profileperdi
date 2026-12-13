// Health check: sengaja tanpa rate limit supaya probe tidak gagal
export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json({ status: 'ok' });
}
