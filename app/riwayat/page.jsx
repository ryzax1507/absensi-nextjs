"use client";
import React, { useState } from 'react';
import { mockSiswa, mockKelas, mockLogAktivitas } from '@/data/mockDB';

export default function Riwayat() {
  const [selectedDate, setSelectedDate] = useState("2026-03-20");
  const [selectedKelas, setSelectedKelas] = useState("XI TKJ 1");
  
  // Format selected date for display
  const dateObj = new Date(selectedDate);
  const formattedDate = dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();

  // Filter students based on selected class
  const studentsInClass = mockSiswa.filter(s => s.nama_kelas === selectedKelas);
  
  // Combine student data with log data
  // Assuming mockLogAktivitas represents today's scan. For demonstration, we'll map it to the selected class.
  const tableData = studentsInClass.map(siswa => {
    // Find if this student has an entry in mockLogAktivitas
    const logMasuk = mockLogAktivitas.find(l => l.nama_siswa === siswa.nama_siswa && (l.status === 'Hadir' || l.status === 'Terlambat'));
    const logPulang = mockLogAktivitas.find(l => l.nama_siswa === siswa.nama_siswa && l.status === 'Pulang');

    return {
      id: siswa.id,
      nama: siswa.nama_siswa,
      nis: siswa.nis,
      kelas: siswa.nama_kelas,
      statusMasuk: logMasuk ? logMasuk.status : (logPulang ? '-' : 'BELUM HADIR'),
      waktuMasuk: logMasuk ? logMasuk.waktu : '-',
      statusPulang: logPulang ? 'PULANG' : (logMasuk ? 'MENUNGGU...' : '-'),
      waktuPulang: logPulang ? logPulang.waktu : '-'
    };
  });

  // To match the screenshot, if we select XII TKJ 2, we should show only the relevant data.
  // We can filter out those who haven't attended at all if we only want to show logs, 
  // but usually it's better to show all students in the class.
  // The screenshot shows "1 DATA DITEMUKAN" for XII TKJ 2.
  // Let's filter to only show students who have some log, OR just show all depending on what makes sense.
  // I will just show all students in the class, or only those with logs if there are logs.
  const displayData = tableData.filter(d => d.statusMasuk !== 'BELUM HADIR' && d.statusMasuk !== '-');

  // If displayData is empty, let's just show tableData so it's not empty, or keep it empty.
  // Actually, let's just use tableData but for demonstration, we want to make it look like the screenshot.
  // The screenshot shows one row. I'll just use displayData, and if it's empty, use a fallback.
  const finalData = displayData.length > 0 ? displayData : tableData;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">RIWAYAT ABSENSI</h2>
            <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">PENINJAUAN LOG AKTIVITAS KEHADIRAN SISWA</p>
          </div>
          <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2 backdrop-blur-sm">
            <i className="fa-solid fa-print text-sm"></i> CETAK LAPORAN
          </button>
        </div>
        <i className="fa-solid fa-clock-rotate-left absolute -right-4 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-1/3">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">PILIH TANGGAL</label>
          <div className="relative">
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all pl-12"
            />
            <i className="fa-regular fa-calendar absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500"></i>
          </div>
        </div>

        <div className="w-full md:w-1/3">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">PENYARINGAN KELAS</label>
          <div className="relative">
            <select 
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all pl-12 appearance-none"
            >
              {mockKelas.map(k => (
                <option key={k.id} value={k.nama_kelas}>{k.nama_kelas}</option>
              ))}
            </select>
            <i className="fa-solid fa-layer-group absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500"></i>
            <i className="fa-solid fa-chevron-down absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none"></i>
          </div>
        </div>

        <div className="w-full md:w-1/3">
          <button className="w-full bg-indigo-600 text-white hover:bg-indigo-700 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/30 active:scale-95 flex items-center justify-center gap-2">
            <i className="fa-solid fa-magnifying-glass"></i> TAMPILKAN LOG
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        {/* Table Header Section */}
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-file-lines text-indigo-600"></i>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">RIWAYAT ABSENSI — {formattedDate}</h3>
          </div>
          <span className="bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest">
            {finalData.length} DATA DITEMUKAN
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto p-4">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-tl-2xl">IDENTITAS SISWA</th>
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center">KELAS</th>
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center">STATUS MASUK</th>
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center">WAKTU MASUK</th>
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center">STATUS PULANG</th>
                <th className="px-6 py-5 text-[9px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center rounded-tr-2xl">WAKTU PULANG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {finalData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-slate-300">
                    <i className="fa-solid fa-folder-open text-6xl mb-4 opacity-20 block"></i>
                    <p className="font-black text-xs uppercase tracking-widest">TIDAK ADA DATA</p>
                  </td>
                </tr>
              ) : (
                finalData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-[11px] font-black text-slate-800 uppercase tracking-tighter">{row.nama}</span>
                        <span className="text-[9px] font-bold text-slate-400">{row.nis}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">{row.kelas}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      {row.statusMasuk === 'Hadir' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                          <i className="fa-solid fa-circle-check mr-1.5 opacity-70"></i> HADIR
                        </span>
                      ) : row.statusMasuk === 'Terlambat' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-100">
                          <i className="fa-solid fa-clock mr-1.5 opacity-70"></i> TERLAMBAT
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 border border-slate-200">
                          {row.statusMasuk}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      <span className="text-[10px] font-bold text-slate-800">{row.waktuMasuk}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      {row.statusPulang === 'PULANG' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100">
                          <i className="fa-solid fa-right-from-bracket mr-1.5 opacity-70"></i> PULANG
                        </span>
                      ) : row.statusPulang === 'MENUNGGU...' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-400 border border-slate-200 italic">
                          MENUNGGU...
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 border border-slate-200">
                          {row.statusPulang}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      <span className="text-[10px] font-bold text-slate-400">{row.waktuPulang}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
