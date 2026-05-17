export default function Riwayat() {
  const riwayatData = [
    { id: 1, tanggal: "17 Mei 2026", kelas: "12 IPA 1", mapel: "Matematika", guru: "Drs. Budiarjo, M.Pd", hadir: 30, izin: 1, sakit: 0, alpa: 1 },
    { id: 2, tanggal: "17 Mei 2026", kelas: "12 IPA 2", mapel: "Fisika", guru: "Agus Setiawan, S.Pd", hadir: 28, izin: 0, sakit: 2, alpa: 0 },
    { id: 3, tanggal: "16 Mei 2026", kelas: "12 IPS 1", mapel: "Bahasa Indonesia", guru: "Dra. Siti Nurbaya", hadir: 34, izin: 0, sakit: 0, alpa: 0 },
    { id: 4, tanggal: "16 Mei 2026", kelas: "11 Bahasa", mapel: "Biologi", guru: "Linda Purnamasari, S.Pd", hadir: 25, izin: 2, sakit: 1, alpa: 0 },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Riwayat Absensi</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Lihat rekapitulasi dan riwayat absensi harian</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn" style={{ backgroundColor: '#10B981', color: 'white' }}>Cetak Laporan</button>
        </div>
      </div>

      <div className="table-container">
        <div className="table-header">
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <input 
              type="date" 
              defaultValue="2026-05-17"
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} 
            />
            <span style={{ color: 'var(--text-muted)' }}>s/d</span>
            <input 
              type="date" 
              defaultValue="2026-05-17"
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} 
            />
            <button className="btn btn-primary" style={{ padding: '8px 16px' }}>Filter</button>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>No</th>
                <th>Tanggal</th>
                <th>Kelas</th>
                <th>Mata Pelajaran</th>
                <th>Guru Pengajar</th>
                <th style={{ textAlign: 'center' }}>Hadir</th>
                <th style={{ textAlign: 'center' }}>Izin</th>
                <th style={{ textAlign: 'center' }}>Sakit</th>
                <th style={{ textAlign: 'center' }}>Alpa</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {riwayatData.map((riwayat, index) => (
                <tr key={riwayat.id}>
                  <td>{index + 1}</td>
                  <td style={{ fontWeight: '500' }}>{riwayat.tanggal}</td>
                  <td>{riwayat.kelas}</td>
                  <td>{riwayat.mapel}</td>
                  <td>{riwayat.guru}</td>
                  <td style={{ textAlign: 'center' }}><span className="badge badge-success">{riwayat.hadir}</span></td>
                  <td style={{ textAlign: 'center' }}><span className="badge badge-warning">{riwayat.izin}</span></td>
                  <td style={{ textAlign: 'center' }}><span className="badge" style={{ backgroundColor: '#DBEAFE', color: '#1E40AF' }}>{riwayat.sakit}</span></td>
                  <td style={{ textAlign: 'center' }}><span className="badge badge-danger">{riwayat.alpa}</span></td>
                  <td>
                    <button style={{ padding: '6px 12px', backgroundColor: 'var(--primary-color)', color: 'white', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600' }}>Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
