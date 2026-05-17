export const mockSiswa = [
    { id: 1, nama_siswa: 'Budi Santoso', nis: '10010051234567', nama_kelas: 'X TKRO 1', jk: '1', no_wa_ortu: '081234567890', status: 'aktif', foto: '', rfid: '123' },
    { id: 2, nama_siswa: 'Siti Aminah', nis: '10020051234568', nama_kelas: 'XI TKJ 1', jk: '2', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '124' },
    { id: 3, nama_siswa: 'Ahmad Fauzi', nis: '10030051234569', nama_kelas: 'XII NKPI 1', jk: '1', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '125', skorsing_until: '2026-12-31' },
    { id: 4, nama_siswa: 'Rina Melati', nis: '10040051234570', nama_kelas: 'X APAT 1', jk: '2', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '126' },
];

export const mockKelas = [
    { id: 1, nama_kelas: 'X TKRO 1', wali_kelas: 'Drs. Budiarjo, M.Pd' },
    { id: 2, nama_kelas: 'XI TKJ 1', wali_kelas: 'Agus Setiawan, S.Pd' },
    { id: 3, nama_kelas: 'XII NKPI 1', wali_kelas: 'Dra. Siti Nurbaya' },
    { id: 4, nama_kelas: 'X APAT 1', wali_kelas: null },
    { id: 5, nama_kelas: 'XI MPLB 1', wali_kelas: 'Linda Purnamasari, S.Pd' }
];

export const mockLogAktivitas = [
    { id: 1, nama_siswa: 'Budi Santoso', kelas: 'X TKRO 1', status: 'Hadir', waktu: '06:45:12', bgStatus: 'bg-emerald-500', bgBadge: 'bg-emerald-50', textBadge: 'text-emerald-600', borderBadge: 'border-emerald-100' },
    { id: 2, nama_siswa: 'Siti Aminah', kelas: 'XI TKJ 1', status: 'Terlambat', waktu: '07:15:30', bgStatus: 'bg-amber-500', bgBadge: 'bg-amber-50', textBadge: 'text-amber-600', borderBadge: 'border-amber-100' },
    { id: 3, nama_siswa: 'Ahmad Fauzi', kelas: 'XII NKPI 1', status: 'Hadir', waktu: '06:50:05', bgStatus: 'bg-emerald-500', bgBadge: 'bg-emerald-50', textBadge: 'text-emerald-600', borderBadge: 'border-emerald-100' },
    { id: 4, nama_siswa: 'Rina Melati', kelas: 'X APAT 1', status: 'Pulang', waktu: '15:30:00', bgStatus: 'bg-indigo-500', bgBadge: 'bg-indigo-50', textBadge: 'text-indigo-600', borderBadge: 'border-indigo-100' },
];

export const mockDashboardStats = {
    totalSiswaAktif: mockSiswa.filter(s => s.status === 'aktif').length,
    hadirHariIni: mockLogAktivitas.filter(l => l.status === 'Hadir' || l.status === 'Terlambat').length,
    terlambat: mockLogAktivitas.filter(l => l.status === 'Terlambat').length,
    totalKelas: mockKelas.length,
    siswaSakit: 0,
    siswaIzin: 0,
    tanpaKet: mockSiswa.filter(s => s.status === 'aktif').length - mockLogAktivitas.filter(l => l.status === 'Hadir' || l.status === 'Terlambat' || l.status === 'Pulang').length
};

export const mockJurusan = [
    { id: 1, nama_jurusan: 'Teknik Kendaraan Ringan Otomotif', singkatan: 'TKRO' },
    { id: 2, nama_jurusan: 'Teknik Komputer dan Jaringan', singkatan: 'TKJ' },
    { id: 3, nama_jurusan: 'Nautika Kapal Penangkap Ikan', singkatan: 'NKPI' },
    { id: 4, nama_jurusan: 'Agribisnis Perikanan Air Tawar', singkatan: 'APAT' },
    { id: 5, nama_jurusan: 'Manajemen Perkantoran Layanan Bisnis', singkatan: 'MPLB' }
];

export const mockWaliKelas = [
    { id: 1, nama_guru: 'Drs. Budiarjo, M.Pd' },
    { id: 2, nama_guru: 'Agus Setiawan, S.Pd' },
    { id: 3, nama_guru: 'Dra. Siti Nurbaya' },
    { id: 4, nama_guru: 'Linda Purnamasari, S.Pd' }
];
