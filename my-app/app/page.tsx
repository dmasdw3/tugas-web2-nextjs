import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Selamat Datang di Tugas 1 Pemrograman Web II</h1>
      <p>Ini adalah halaman utama proyek perdana saya.</p>
      <Link href="/profile" style={{ color: 'blue', textDecoration: 'underline' }}>
        Lihat Profil Saya
      </Link>
    </main>
  );
}