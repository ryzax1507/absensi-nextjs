export default function Petugas() {
  const petugasData = [
    { id: 1, nama: "Ahmad Admin", username: "admin", level: "Administrator", status: "Aktif" },
    { id: 2, nama: "Budi Tata Usaha", username: "tu_budi", level: "Staff TU", status: "Aktif" },
    { id: 3, nama: "Citra Piket", username: "piket_citra", level: "Guru Piket", status: "Aktif" },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Data Petugas</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Kelola daftar pengguna sistem (Admin, Staff TU, Guru Piket)</p>
        </div>
        <button className="btn btn-primary">+ Tambah Petugas</button>
      </div>

      <div className="table-container">
        <div className="table-header">
          <input 
            type="text" 
            placeholder="Cari petugas..." 
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} 
          />
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>No</th>
                <th>Nama Lengkap</th>
                <th>Username</th>
                <th>Level Akses</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {petugasData.map((petugas, index) => (
                <tr key={petugas.id}>
                  <td>{index + 1}</td>
                  <td style={{ fontWeight: '500' }}>{petugas.nama}</td>
                  <td>{petugas.username}</td>
                  <td>
                    <span className={`badge ${petugas.level === 'Administrator' ? 'badge-danger' : 'badge-warning'}`} style={{ backgroundColor: petugas.level === 'Administrator' ? '#FEE2E2' : '#FEF3C7' }}>
                      {petugas.level}
                    </span>
                  </td>
                  <td><span className="badge badge-success">{petugas.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ padding: '6px 12px', backgroundColor: '#FEF3C7', color: '#D97706', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600' }}>Edit</button>
                      <button style={{ padding: '6px 12px', backgroundColor: '#FEE2E2', color: '#DC2626', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '600' }}>Hapus</button>
                    </div>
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
