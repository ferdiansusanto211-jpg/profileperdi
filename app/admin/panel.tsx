'use client';
import { useState, type FormEvent } from 'react';
import type { Settings } from '../../lib/settings';

export default function Panel({ awal }: { awal: Settings | null }) {
  const [info, setInfo] = useState('');

  async function kirim(e: FormEvent<HTMLFormElement>, url: string, method: string) {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    const res = await fetch(url, { method, body, headers: { 'Content-Type': 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (res.ok && !awal) location.reload();
    else setInfo(res.ok ? 'Tersimpan.' : data.error ?? `Gagal (${res.status}). Cek environment variable.`);
  }

  if (!awal) return (
    <form className="kartu" onSubmit={(e) => kirim(e, '/api/login', 'POST')}>
      <h2>Login admin</h2>
      <input name="username" placeholder="Username" required />
      <input name="password" type="password" placeholder="Password" required />
      <button className="btn">Masuk</button>
      <p role="status">{info}</p>
    </form>
  );

  return (
    <form onSubmit={(e) => kirim(e, '/api/settings', 'PUT')}>
      <h2>Setting website</h2>
      {Object.entries(awal).map(([k, v]) => (
        <label key={k}>{k}<input name={k} type={k === 'warna' ? 'color' : 'text'} defaultValue={v} maxLength={300} /></label>
      ))}
      <button className="btn">Simpan</button>{' '}
      <a className="btn o" href="/">Lihat web</a>
      <button type="button" className="btn o" onClick={async () => { await fetch('/api/login', { method: 'DELETE' }); location.reload(); }}>Keluar</button>
      <p role="status">{info}</p>
    </form>
  );
}
