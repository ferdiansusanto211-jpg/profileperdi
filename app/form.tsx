'use client';
import { useRef, useState, type FormEvent } from 'react';

const tunggu = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Form() {
  const [info, setInfo] = useState('');
  const sibuk = useRef(false); // cegah klik ganda (race condition)

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sibuk.current) return;
    sibuk.current = true;
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    const key = crypto.randomUUID(); // sama untuk semua percobaan ulang
    let hasil = 'Gagal terkirim.';
    for (let i = 0; i < 3; i++) {
      try {
        const res = await fetch('/api/pesan', { method: 'POST', body, headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key }, signal: AbortSignal.timeout(5000) });
        if (res.ok) { hasil = 'Pesan diterima (demo, tidak disimpan permanen).'; break; }
        if (res.status < 500) { hasil = `Ditolak (${res.status}).`; break; }
      } catch { /* timeout atau jaringan putus: coba lagi */ }
      await tunggu(500 * 2 ** i); // exponential backoff
    }
    setInfo(hasil);
    sibuk.current = false;
  }

  return (
    <form onSubmit={kirim}>
      <h2>Kirim pesan (demo)</h2>
      <input name="nama" placeholder="Nama" maxLength={50} required />
      <textarea name="pesan" placeholder="Pesan" maxLength={500} required />
      <button className="btn">Kirim</button>
      <p role="status">{info}</p>
    </form>
  );
}
