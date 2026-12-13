export const bawaan = {
  nama: 'Ferdian',
  label: 'PROGRAMMER & CYBER SECURITY',
  intro: 'Gw ngulik kode buat bikin web, dan security buat jagainnya.',
  tentang: 'Nama gw Ferdian. Kegiatan gw di dunia programming dan cyber security.',
  proyek2: 'Segera hadir',
  proyek3: 'Segera hadir',
  motivasi: 'Error itu biasa. Baca dulu pesannya.',
  warna: '#7c5cff',
};
export type Settings = typeof bawaan;

export function bersihkan(x: unknown): Settings {
  const hasil = { ...bawaan };
  if (typeof x !== 'object' || x === null) return hasil;
  for (const [k, v] of Object.entries(x)) {
    for (const key of Object.keys(hasil) as (keyof Settings)[]) {
      if (k === key && typeof v === 'string' && v.trim() && v.length <= 300) hasil[key] = v.trim();
    }
  }
  if (!/^#[0-9a-f]{6}$/i.test(hasil.warna)) hasil.warna = bawaan.warna;
  return hasil;
}

export async function redis(cmd: string[]): Promise<unknown> {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('Database belum dihubungkan');
  const res = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: 'no-store', signal: AbortSignal.timeout(3000) });
  if (!res.ok) throw new Error('Database error');
  const data = await res.json();
  return data.result;
}

export async function baca(): Promise<Settings> {
  try {
    const raw = await redis(['GET', 'settings']);
    return bersihkan(typeof raw === 'string' ? JSON.parse(raw) : null);
  } catch {
    return bawaan; // web tetap tampil walau database mati
  }
}
export const simpan = (s: Settings) => redis(['SET', 'settings', JSON.stringify(s)]);
