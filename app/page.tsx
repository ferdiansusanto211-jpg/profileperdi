import Form from './form';

import { baca } from '../lib/settings';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await baca();
  return (
    <>
<style>{`:root{--v:${s.warna}}`}</style>
<header><nav><b><i>&lt;/&gt;</i> Ferdian</b><a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#materi">Materi</a><a href="/login">Login</a></nav></header>

<section id="home"><div className="w g">
<div><p className="tag">{s.label}</p><h1>Hi, gw <i>{s.nama}</i></h1><p>{s.intro}</p><a className="btn" href="#projects">Lihat karya</a><a className="btn o" href="#about">Tentang gw</a></div>
<div><div className="foto"><img src="/foto.jpg" alt="Ferdian dari belakang, jersey PERDI nomor 29" /></div></div>
</div></section>

<section id="about"><div className="w g">
<div><p className="tag">ABOUT ME</p><h2>Membangun dan mengamankan</h2><p>{s.tentang}</p></div>
<div className="g"><div className="card"><span>&lt;/&gt;</span><h3>Programming</h3><p>Bikin kode yang jalan dan rapi.</p></div><div className="card"><span>🛡️</span><h3>Security</h3><p>Cari celah dengan izin, lalu tutup.</p></div></div>
</div></section>

<section id="skills"><div className="w"><p className="tag">TEKNOLOGI</p><h2>Yang dipakai di web ini</h2><span className="chip">HTML</span><span className="chip">CSS</span><span className="chip">JavaScript</span></div></section>

<section id="projects"><div className="w"><p className="tag">PROJECTS</p><h2>Karya gw</h2><div className="g">
<div className="card"><span>01</span><h3>Web Portofolio</h3><p>Website yang lagi lu buka ini.</p></div>
<div className="card"><span>02</span><h3>{s.proyek2}</h3><p>Slot proyek berikutnya.</p></div>
<div className="card"><span>03</span><h3>{s.proyek3}</h3><p>Slot proyek berikutnya.</p></div>
</div></div></section>

<section id="materi"><div className="w"><p className="tag">CATATAN CODING</p><h2>Materi</h2><div className="g"><div><h3>Jaringan & API</h3><details><summary>Rate limiting</summary><p>Batasi jumlah request per user.</p></details><details><summary>Throttling</summary><p>Perlambat request saat terlalu ramai.</p></details><details><summary>Load balancing</summary><p>Bagi trafik ke banyak server.</p></details><details><summary>Reverse proxy</summary><p>Server depan yang meneruskan request ke backend.</p></details><details><summary>API gateway</summary><p>Satu pintu untuk semua API.</p></details><details><summary>CORS policy</summary><p>Aturan browser soal akses lintas domain.</p></details><details><summary>Timeout</summary><p>Batas waktu menunggu respons.</p></details><details><summary>Exponential backoff</summary><p>Coba ulang dengan jeda yang makin lama.</p></details><details><summary>Idempotency</summary><p>Request diulang, hasilnya tetap sama.</p></details><details><summary>gRPC</summary><p>Komunikasi antar layanan lewat HTTP/2 dan Protobuf.</p></details><details><summary>WebSocket</summary><p>Koneksi dua arah yang tetap terbuka.</p></details><details><summary>JSON</summary><p>Format pertukaran data berbasis teks.</p></details><details><summary>Payload</summary><p>Isi data yang dikirim di request atau respons.</p></details><details><summary>TCP port exhaustion</summary><p>Port habis karena terlalu banyak koneksi.</p></details></div><div><h3>Keamanan</h3><details><summary>SSL/TLS</summary><p>Enkripsi data di perjalanan.</p></details><details><summary>JWT token</summary><p>Token bertanda tangan untuk autentikasi.</p></details><details><summary>Mitigasi DDoS</summary><p>Saring dan serap banjir trafik serangan.</p></details><details><summary>SQL injection</summary><p>Input jadi perintah SQL; cegah dengan parameterized query.</p></details><details><summary>Hardcoded credentials</summary><p>Jangan tulis rahasia di kode; pakai environment variable.</p></details></div><div><h3>Database</h3><details><summary>N+1 query</summary><p>Satu query memicu banyak query tambahan.</p></details><details><summary>Query builder</summary><p>Menyusun query lewat kode.</p></details><details><summary>Database seeder</summary><p>Mengisi data awal atau data contoh.</p></details><details><summary>Missing index</summary><p>Pencarian lambat karena tabel dipindai penuh.</p></details><details><summary>Index fragmentation</summary><p>Index berantakan sehingga baca jadi boros.</p></details><details><summary>Distributed transaction</summary><p>Transaksi yang melibatkan beberapa sistem.</p></details><details><summary>Deadlock storm</summary><p>Banyak transaksi saling mengunci beruntun.</p></details><details><summary>Connection pool habis</summary><p>Semua koneksi terpakai, request mengantre.</p></details><details><summary>Koneksi bocor</summary><p>Koneksi dibuka tapi tidak dikembalikan.</p></details></div><div><h3>Bug & performa</h3><details><summary>Variable</summary><p>Tempat menyimpan nilai.</p></details><details><summary>Deadlock</summary><p>Proses saling menunggu selamanya.</p></details><details><summary>Race condition</summary><p>Hasil berubah tergantung urutan eksekusi.</p></details><details><summary>Concurrent map writes</summary><p>Di Go, map ditulis bersamaan tanpa lock lalu crash.</p></details><details><summary>Unchecked type assertion</summary><p>Di Go, salah tipe tanpa cek bikin panic.</p></details><details><summary>Memory leak</summary><p>Memori tidak dilepas dan terus membengkak.</p></details><details><summary>OOM</summary><p>Memori habis, proses dimatikan.</p></details><details><summary>Disk I/O bottleneck</summary><p>Baca tulis disk jadi penghambat.</p></details><details><summary>Lonjakan latensi tulis disk</summary><p>Penulisan mendadak lambat.</p></details></div><div><h3>DevOps</h3><details><summary>CI/CD</summary><p>Tes dan deploy otomatis.</p></details><details><summary>Docker</summary><p>Bungkus aplikasi beserta kebutuhannya.</p></details><details><summary>Kubernetes</summary><p>Mengatur banyak container.</p></details><details><summary>Caching</summary><p>Simpan hasil supaya tidak dihitung ulang.</p></details><details><summary>Queue</summary><p>Antrean: masuk pertama, keluar pertama.</p></details><details><summary>Message queue</summary><p>Pesan antar layanan diproses belakangan.</p></details><details><summary>Health check</summary><p>Cek rutin apakah layanan hidup.</p></details><details><summary>Log aggregation & monitoring</summary><p>Kumpulkan log dan pantau kondisi sistem.</p></details></div></div></div></section>

<section><div className="w"><p className="tag">MOTIVASI</p><h2>{s.motivasi}</h2><p>Kerjain dikit-dikit, yang penting jalan. Capek boleh istirahat, besok lanjut lagi.</p></div></section>
<section><div className="w"><Form /></div></section>
<footer>© 2026 Ferdian</footer>
    </>
  );
}
