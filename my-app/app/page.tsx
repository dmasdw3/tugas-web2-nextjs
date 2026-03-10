import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: '#0f172a', /* Latar belakang dark mode */
      color: '#f8fafc', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem', 
        backgroundColor: '#1e293b', 
        borderRadius: '16px', 
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)', 
        maxWidth: '600px', 
        width: '90%',
        border: '1px solid #334155'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#38bdf8' }}>
          Sistem Informasi Web II
        </h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', color: '#cbd5e1', lineHeight: '1.6' }}>
          Selamat datang di portal proyek Next.js. Aplikasi ini dibangun dengan mengimplementasikan arsitektur web modern.
        </p>
        
        <Link href="/profile" style={{ 
          display: 'inline-block', 
          padding: '0.8rem 1.8rem', 
          backgroundColor: '#0ea5e9', 
          color: '#ffffff', 
          textDecoration: 'none', 
          borderRadius: '8px', 
          fontWeight: 'bold',
          letterSpacing: '0.5px',
          boxShadow: '0 4px 6px rgba(14, 165, 233, 0.3)'
        }}>
          Akses Dasbor Profil
        </Link>
      </div>
    </main>
  );
}