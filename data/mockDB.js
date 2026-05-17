export const mockSiswa = [
    { id: 1, nama_siswa: 'Budi Santoso', nis: '10010051234567', nama_kelas: 'X RPL 1', jk: '1', no_wa_ortu: '081234567890', status: 'aktif', foto: '', rfid: '123' },
    { id: 2, nama_siswa: 'Siti Aminah', nis: '10020051234568', nama_kelas: 'XI TKJ 2', jk: '2', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '124' },
    { id: 3, nama_siswa: 'Ahmad Fauzi', nis: '10030051234569', nama_kelas: 'XII DKV 1', jk: '1', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '125', skorsing_until: '2026-12-31' },
    { id: 4, nama_siswa: 'Rina Melati', nis: '10040051234570', nama_kelas: 'XII RPL 2', jk: '2', no_wa_ortu: '-', status: 'aktif', foto: '', rfid: '126' },
];

export const mockKelas = [
    { id: 1, nama_kelas: 'X RPL 1', wali_kelas: 'Drs. Budiarjo, M.Pd' },
    { id: 2, nama_kelas: 'XI TKJ 2', wali_kelas: 'Agus Setiawan, S.Pd' },
    { id: 3, nama_kelas: 'XII DKV 1', wali_kelas: 'Dra. Siti Nurbaya' },
    { id: 4, nama_kelas: 'XII RPL 2', wali_kelas: null }
];

export const mockLogAktivitas = [
    { id: 1, nama_siswa: 'Budi Santoso', kelas: 'X RPL 1', status: 'Hadir', waktu: '06:45:12', bgStatus: 'bg-emerald-500', bgBadge: 'bg-emerald-50', textBadge: 'text-emerald-600', borderBadge: 'border-emerald-100' },
    { id: 2, nama_siswa: 'Siti Aminah', kelas: 'XI TKJ 2', status: 'Terlambat', waktu: '07:15:30', bgStatus: 'bg-amber-500', bgBadge: 'bg-amber-50', textBadge: 'text-amber-600', borderBadge: 'border-amber-100' },
    { id: 3, nama_siswa: 'Ahmad Fauzi', kelas: 'XII DKV 1', status: 'Hadir', waktu: '06:50:05', bgStatus: 'bg-emerald-500', bgBadge: 'bg-emerald-50', textBadge: 'text-emerald-600', borderBadge: 'border-emerald-100' },
    { id: 4, nama_siswa: 'Rina Melati', kelas: 'XII RPL 2', status: 'Pulang', waktu: '15:30:00', bgStatus: 'bg-indigo-500', bgBadge: 'bg-indigo-50', textBadge: 'text-indigo-600', borderBadge: 'border-indigo-100' },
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
    { id: 1, nama_jurusan: 'Rekayasa Perangkat Lunak', singkatan: 'RPL' },
    { id: 2, nama_jurusan: 'Teknik Komputer Jaringan', singkatan: 'TKJ' },
    { id: 3, nama_jurusan: 'Desain Komunikasi Visual', singkatan: 'DKV' }
];

export const mockWaliKelas = [
    { id: 1, nama_guru: 'Drs. Budiarjo, M.Pd' },
    { id: 2, nama_guru: 'Agus Setiawan, S.Pd' },
    { id: 3, nama_guru: 'Dra. Siti Nurbaya' },
    { id: 4, nama_guru: 'Linda Purnamasari, S.Pd' }
];
