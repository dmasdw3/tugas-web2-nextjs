import Link from 'next/link';

export default function Profile() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '3rem 1rem', 
      backgroundColor: '#0f172a', 
      color: '#f8fafc', 
      fontFamily: 'system-ui, -apple-system, sans-serif', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>
      <div style={{ 
        backgroundColor: '#1e293b', 
        borderRadius: '16px', 
        padding: '2.5rem', 
        width: '100%', 
        maxWidth: '600px', 
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)', 
        border: '1px solid #334155' 
      }}>
        {/* Header Profil */}
        <div style={{ borderBottom: '1px solid #334155', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '2rem', margin: '0', color: '#38bdf8' }}>Data Profil Mahasiswa</h2>
          <p style={{ margin: '0.5rem 0 0', color: '#94a3b8', fontSize: '0.9rem' }}>
            Status: Aktif | Lingkungan: Development
          </p>
        </div>
        
        {/* Konten Data */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: '#0f172a', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #0ea5e9' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.3rem' }}>NAMA LENGKAP</span>
            <strong style={{ fontSize: '1.2rem', letterSpacing: '0.5px' }}>Dimas Dwi Laksono</strong>
          </div>
          
          <div style={{ backgroundColor: '#0f172a', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.3rem' }}>NOMOR INDUK MAHASISWA</span>
            <strong style={{ fontSize: '1.2rem', letterSpacing: '0.5px' }}>3.34.24.3.06</strong>
          </div>

          <div style={{ backgroundColor: '#0f172a', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #8b5cf6' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.3rem' }}>PROGRAM STUDI & INSTITUSI</span>
            <strong style={{ fontSize: '1.1rem' }}>DIII Informatika - Polines</strong>
          </div>
          
          <div style={{ backgroundColor: '#0f172a', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginBottom: '0.3rem' }}>FOKUS & MINAT TOPIK WEB</span>
            <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.5', color: '#e2e8f0' }}>
              Pengembangan antarmuka visualisasi data yang responsif, integrasi infrastruktur jaringan dan server, serta rekayasa manajemen sistem tugas terpadu.
            </p>
          </div>
        </div>

        {/* Tombol Kembali */}
        <Link href="/" style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          color: '#cbd5e1', 
          textDecoration: 'none', 
          fontSize: '1rem',
          padding: '0.5rem 0',
          transition: 'color 0.3s'
        }}>
          <span style={{ fontSize: '1.2rem' }}>&larr;</span> Kembali ke Sistem Utama
        </Link>
      </div>
    </main>
  );
}