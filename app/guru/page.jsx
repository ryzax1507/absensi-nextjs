export default function Guru() {
  const guruData = [
    { nip: "198001012005011001", nama: "Drs. Budiarjo, M.Pd", mapel: "Matematika", no_telp: "081234567890" },
    { nip: "198205022008012002", nama: "Dra. Siti Nurbaya", mapel: "Bahasa Indonesia", no_telp: "081298765432" },
    { nip: "197508152002121003", nama: "Agus Setiawan, S.Pd", mapel: "Fisika", no_telp: "085612345678" },
    { nip: "198811202014042004", nama: "Linda Purnamasari, S.Pd", mapel: "Biologi", no_telp: "089512345678" },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Data Guru</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Kelola daftar guru dan staf pengajar</p>
        </div>
        <button className="btn btn-primary">+ Tambah Guru</button>
      </div>

      <div className="table-container">
        <div className="table-header">
          <input 
            type="text" 
            placeholder="Cari guru..." 
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)', outline: 'none' }} 
          />
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>No</th>
                <th>NIP</th>
                <th>Nama Lengkap</th>
                <th>Mata Pelajaran Utama</th>
                <th>No Telepon</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {guruData.map((guru, index) => (
                <tr key={guru.nip}>
                  <td>{index + 1}</td>
                  <td>{guru.nip}</td>
                  <td style={{ fontWeight: '500' }}>{guru.nama}</td>
                  <td>{guru.mapel}</td>
                  <td>{guru.no_telp}</td>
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
