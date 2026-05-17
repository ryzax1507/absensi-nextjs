export default function Pengaturan() {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Pengaturan Sistem</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Konfigurasi pengaturan aplikasi absensi sekolah</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {/* Identitas Sekolah */}
        <div className="table-container" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Identitas Sekolah</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Nama Sekolah</label>
              <input type="text" defaultValue="SMA Negeri 1 Nusantara" style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>NPSN</label>
              <input type="text" defaultValue="10123456" style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Alamat Lengkap</label>
              <textarea defaultValue="Jl. Pendidikan No. 1, Kota Pelajar, Provinsi Ilmu" style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', minHeight: '80px', resize: 'vertical' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Nama Kepala Sekolah</label>
              <input type="text" defaultValue="Dr. H. Sudirman, M.Pd" style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>NIP Kepala Sekolah</label>
              <input type="text" defaultValue="19700101 199512 1 001" style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none' }} />
            </div>
            <div style={{ marginTop: '8px' }}>
              <button type="button" className="btn btn-primary">Simpan Identitas</button>
            </div>
          </form>
        </div>

        {/* Pengaturan Akademik & Tampilan */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="table-container" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Tahun Ajaran & Semester</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Tahun Ajaran Aktif</label>
                <select style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', backgroundColor: 'white' }}>
                  <option value="2024/2025">2024/2025</option>
                  <option value="2025/2026" selected>2025/2026</option>
                  <option value="2026/2027">2026/2027</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Semester Aktif</label>
                <select style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', backgroundColor: 'white' }}>
                  <option value="Ganjil" selected>Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
              </div>
              <div style={{ marginTop: '8px' }}>
                <button type="button" className="btn btn-primary">Simpan Akademik</button>
              </div>
            </form>
          </div>

          <div className="table-container" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>Backup & Restore</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Lakukan backup database secara berkala untuk menghindari kehilangan data penting.</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" className="btn btn-primary" style={{ backgroundColor: '#10B981' }}>Backup Database</button>
              <button type="button" className="btn" style={{ backgroundColor: '#F3F4F6', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>Restore Data</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
