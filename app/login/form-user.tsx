'use client';
import { useState, type FormEvent } from 'react';

export default function FormUser({ nama }: { nama: string | null }) {
  const [info, setInfo] = useState('');
  const [sibuk, setSibuk] = useState(false);

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const tombol = (e.nativeEvent as SubmitEvent).submitter;
    const aksi = tombol?.getAttribute('value') ?? 'masuk';
    const body = JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), aksi });
    setSibuk(true);
    const res = await fetch('/api/user', { method: 'POST', body, headers: { 'Content-Type': 'application/json' } });
    if (res.ok) location.reload();
    else {
      setInfo((await res.json().catch(() => ({}))).error ?? 'Gagal');
      setSibuk(false);
      form.classList.remove('goyang'); void form.offsetWidth; form.classList.add('goyang');
    }
  }

  if (nama) return (
    <>
      <h2>Halo, {nama}</h2>
      <a className="btn" href="/">Ke web</a>
      <button className="btn o" onClick={async () => { await fetch('/api/user', { method: 'DELETE' }); location.reload(); }}>Keluar</button>
    </>
  );

  return (
    <form className="kartu" onSubmit={kirim}>
      <h2>Login / Daftar</h2>
      <input name="username" placeholder="Username" required />
      <input name="password" type="password" placeholder="Password" required />
      <button className="btn" value="masuk" disabled={sibuk}>{sibuk ? 'Memproses…' : 'Masuk'}</button>
      <button className="btn o" value="daftar" disabled={sibuk}>Daftar</button>
      <p role="status">{info}</p>
      <a href="/admin">Login admin</a>
    </form>
  );
}
