// Rate limit: 5 request per menit per kunci
const hits = new Map<string, { n: number; reset: number }>();
export function allow(key: string, now = Date.now()): boolean {
  // buang data kedaluwarsa supaya tidak memory leak
  for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  if (hits.size >= 1000 && !hits.has(key)) return false;
  const h = hits.get(key) ?? { n: 0, reset: now + 60_000 };
  hits.set(key, h);
  return ++h.n <= 5;
}

// Validasi payload tanpa type assertion buta
export function parsePesan(x: unknown): { nama: string; pesan: string } | null {
  if (typeof x !== 'object' || x === null || !('nama' in x) || !('pesan' in x)) return null;
  const { nama, pesan } = x;
  if (typeof nama !== 'string' || typeof pesan !== 'string') return null;
  if (!nama.trim() || nama.length > 50 || !pesan.trim() || pesan.length > 500) return null;
  return { nama: nama.trim(), pesan: pesan.trim() };
}

// Idempotency + antrean terbatas (di memori, hilang saat restart)
const seen = new Set<string>();
const queue: { nama: string; pesan: string }[] = [];
export function enqueue(key: string, item: { nama: string; pesan: string }): 'baru' | 'duplikat' {
  if (seen.has(key)) return 'duplikat';
  seen.add(key);
  queue.push(item);
  if (queue.length > 100) queue.shift();
  if (seen.size > 500) seen.delete(seen.values().next().value ?? '');
  return 'baru';
}
