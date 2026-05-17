export default function Absensi() {
  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Input Absensi</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Pilih kelas dan tanggal untuk mengisi absensi siswa</p>
        </div>
      </div>

      <div className="table-container" style={{ padding: '24px', marginBottom: '32px' }}>
        <form style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Tanggal</label>
            <input 
              type="date" 
              defaultValue="2026-05-17"
              style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none' }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Kelas</label>
            <select style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', backgroundColor: 'white' }}>
              <option>Pilih Kelas</option>
              <option>12 IPA 1</option>
              <option>12 IPA 2</option>
              <option>12 IPS 1</option>
              <option>11 Bahasa</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '8px' }}>Mata Pelajaran</label>
            <select style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', backgroundColor: 'white' }}>
              <option>Pilih Mata Pelajaran</option>
              <option>Matematika</option>
              <option>Bahasa Indonesia</option>
              <option>Fisika</option>
            </select>
          </div>
          <div>
            <button type="button" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Tampilkan Siswa</button>
          </div>
        </form>
      </div>

      <div className="table-container">
        <div className="table-header">
          <h2 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Daftar Siswa - 12 IPA 1</h2>
          <button className="btn btn-primary" style={{ backgroundColor: 'var(--secondary-color)' }}>Simpan Absensi</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th style={{ width: '50px' }}>No</th>
                <th>NIS</th>
                <th>Nama Siswa</th>
                <th>L/P</th>
                <th style={{ width: '300px' }}>Status Kehadiran</th>
              </tr>
            </thead>
            <tbody>
              {[
                { no: 1, nis: "1001", nama: "Budi Santoso", jk: "L" },
                { no: 2, nis: "1002", nama: "Siti Aminah", jk: "P" },
                { no: 3, nis: "1003", nama: "Ahmad Fauzi", jk: "L" },
                { no: 4, nis: "1004", nama: "Rina Melati", jk: "P" },
                { no: 5, nis: "1005", nama: "Joko Anwar", jk: "L" },
              ].map((siswa) => (
                <tr key={siswa.nis}>
                  <td>{siswa.no}</td>
                  <td>{siswa.nis}</td>
                  <td style={{ fontWeight: '500' }}>{siswa.nama}</td>
                  <td>{siswa.jk}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="radio" name={`status-${siswa.nis}`} defaultChecked /> <span style={{ fontSize: '0.875rem' }}>Hadir</span>
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="radio" name={`status-${siswa.nis}`} /> <span style={{ fontSize: '0.875rem' }}>Izin</span>
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="radio" name={`status-${siswa.nis}`} /> <span style={{ fontSize: '0.875rem' }}>Sakit</span>
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                        <input type="radio" name={`status-${siswa.nis}`} /> <span style={{ fontSize: '0.875rem' }}>Alpa</span>
                      </label>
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
