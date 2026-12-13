import { createHmac, createHash, timingSafeEqual, scryptSync, randomBytes } from 'node:crypto';

export const COOKIE = 'sesi';
export const UMUR = 60 * 60 * 2; // 2 jam

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('AUTH_SECRET belum diatur (min 32 karakter)');
  return s;
}
const sign = (x: string) => createHmac('sha256', secret()).update(x).digest('base64url');
const sama = (a: string, b: string) =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

export function cekAdmin(u: unknown, p: unknown): boolean {
  const nama = process.env.ADMIN_USERNAME;
  return typeof u === 'string' && !!nama && sama(u, nama) && cekPassword(p);
}
function cekPassword(p: unknown): boolean {
  const asli = process.env.ADMIN_PASSWORD;
  return typeof p === 'string' && !!asli && asli.length >= 8 && sama(p, asli);
}
export function buatSesi(now = Date.now()): string {
  const exp = String(now + UMUR * 1000);
  return `${exp}.${sign(exp)}`;
}
export function sesiValid(token: string | undefined, now = Date.now()): boolean {
  const [exp, sig] = (token ?? '').split('.');
  if (!exp || !sig || !process.env.AUTH_SECRET) return false;
  return sama(sig, sign(exp)) && Number(exp) > now;
}

export function hashPassword(p: string, salt = randomBytes(16).toString('hex')): string {
  return `${salt}:${scryptSync(p, salt, 32).toString('hex')}`;
}
export const cocok = (p: string, simpanan: string) => sama(hashPassword(p, simpanan.split(':')[0]), simpanan);

export function sesiUser(nama: string, now = Date.now()): string {
  const isi = `${nama}.${now + UMUR * 1000}`;
  return `${isi}.${sign(`user:${isi}`)}`;
}
export function bacaUser(token: string | undefined, now = Date.now()): string | null {
  const [nama, exp, sig] = (token ?? '').split('.');
  if (!nama || !exp || !sig || !process.env.AUTH_SECRET) return null;
  return sama(sig, sign(`user:${nama}.${exp}`)) && Number(exp) > now ? nama : null;
}
