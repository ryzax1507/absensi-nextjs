"use client";
import React, { useState } from 'react';
import { mockKelas, mockSiswa } from '@/data/mockDB';

export default function Rekapitulasi() {
  const [selectedKelas, setSelectedKelas] = useState("XI TKJ 1");
  const [selectedBulan, setSelectedBulan] = useState("Maret");
  const [selectedTahun, setSelectedTahun] = useState("2026");

  const studentsInClass = mockSiswa.filter(s => s.nama_kelas === selectedKelas);

  // Generate 1-31 days array
  const days = Array.from({length: 31}, (_, i) => i + 1);

  // Helper to generate fake attendance data
  const getFakeStatus = (day) => {
    if (day % 7 === 0) return 'L';
    if (day === 2) return 'A';
    if (day === 3) return 'T';
    if (day > 3 && day < 8) return 'A';
    if (day > 7 && day < 20) return 'A';
    if (day === 20) return 'H';
    return '-'; // default empty
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'H': return 'bg-emerald-500 text-white';
      case 'T': return 'bg-amber-500 text-white';
      case 'I': return 'bg-blue-500 text-white';
      case 'S': return 'bg-rose-500 text-white';
      case 'A': return 'bg-rose-600 text-white';
      case 'L': return 'bg-slate-200 text-slate-400 font-bold';
      default: return 'bg-slate-50 text-slate-300';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">REKAPITULASI ABSENSI</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">IKHTISAR KEHADIRAN HARIAN SISWA PER BULAN</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-calendar-days text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-table-list absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Akses Publik */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl border border-emerald-100">
            <i className="fa-solid fa-globe"></i>
          </div>
          <div>
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">AKSES TAUTAN PUBLIK</h3>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">ATUR VISIBILITAS DATA BAGI PENGGUNA EKSTERNAL</p>
          </div>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <input 
              type="text" 
              readOnly 
              value="http://localhost:3000/public/rekapitulasi" 
              className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-[10px] font-mono text-slate-500 w-full md:w-80 outline-none"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <button className="w-6 h-6 rounded bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 flex items-center justify-center shadow-sm"><i className="fa-regular fa-copy text-[10px]"></i></button>
              <button className="w-6 h-6 rounded bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 flex items-center justify-center shadow-sm"><i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i></button>
            </div>
          </div>
          <button className="bg-rose-500 text-white px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-rose-500/30 hover:bg-rose-600 active:scale-95 transition-all flex items-center gap-2">
            <i className="fa-solid fa-lock"></i> TARIK AKSES
          </button>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-1/4">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">PERIODE BULAN</label>
          <div className="relative">
            <select value={selectedBulan} onChange={(e) => setSelectedBulan(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 appearance-none pl-10">
              {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map(m => <option key={m}>{m}</option>)}
            </select>
            <i className="fa-regular fa-calendar absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500"></i>
          </div>
        </div>
        <div className="w-full md:w-1/4">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">TAHUN</label>
          <input type="text" value={selectedTahun} onChange={(e) => setSelectedTahun(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500" />
        </div>
        <div className="w-full md:w-2/4">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">FILTER BERDASARKAN KELAS</label>
          <div className="relative">
            <select value={selectedKelas} onChange={(e) => setSelectedKelas(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 appearance-none pl-10">
              {mockKelas.map(k => <option key={k.id} value={k.nama_kelas}>{k.nama_kelas}</option>)}
            </select>
            <i className="fa-solid fa-layer-group absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500"></i>
          </div>
        </div>
        <div className="w-full md:w-auto">
          <button className="w-full bg-indigo-600 text-white hover:bg-indigo-700 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 whitespace-nowrap active:scale-95">
             <i className="fa-solid fa-arrows-rotate"></i> TAMPILKAN REKAP
          </button>
        </div>
      </div>

      {/* Table Rekap */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
            <i className="fa-solid fa-list-check text-indigo-600"></i> REKAP BULANAN: <span className="text-indigo-600">{selectedBulan.toUpperCase()} {selectedTahun}</span>
          </h3>
          <button className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-colors flex items-center gap-2">
            <i className="fa-solid fa-print"></i> PRINT FULL LAPORAN
          </button>
        </div>

        <div className="overflow-x-auto pb-4 custom-scrollbar">
            <table className="w-full min-w-max border-separate border-spacing-0">
                <thead>
                  <tr>
                    <th className="p-4 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-left bg-white sticky left-0 z-20 w-12">NO</th>
                    <th className="p-4 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-left bg-white sticky left-12 z-20 w-64">NAMA LENGKAP SISWA</th>
                    {days.map(d => (
                      <th key={d} className="p-2 text-[9px] font-black text-slate-400 border-b border-slate-100 text-center w-8">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                {studentsInClass.length === 0 ? (
                    <tr>
                    <td colSpan={days.length + 2} className="py-20 text-center text-slate-300">
                        <p className="font-black uppercase tracking-widest text-xs">TIDAK ADA SISWA</p>
                    </td>
                    </tr>
                ) : (
                    studentsInClass.map((s, idx) => (
                        <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 text-[10px] font-mono font-bold text-slate-400 bg-white sticky left-0 z-10 border-b border-slate-50">{(idx + 1).toString().padStart(2, '0')}</td>
                          <td className="p-4 text-[10px] font-black text-slate-700 uppercase bg-white sticky left-12 z-10 border-b border-slate-50">{s.nama_siswa}</td>
                          {days.map(d => {
                            const status = getFakeStatus(d);
                            return (
                              <td key={d} className="p-1 border-b border-slate-50">
                                <div className={`w-6 h-6 mx-auto rounded flex items-center justify-center text-[9px] ${getStatusColor(status)}`}>
                                  {status}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>

        {/* Legend */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-8 justify-center">
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-black">H</div><span className="text-[9px] font-black text-slate-500 tracking-widest">HADIR</span></div>
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-black">T</div><span className="text-[9px] font-black text-slate-500 tracking-widest">TERLAMBAT</span></div>
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-black">I</div><span className="text-[9px] font-black text-slate-500 tracking-widest">IZIN</span></div>
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-black">S</div><span className="text-[9px] font-black text-slate-500 tracking-widest">SAKIT</span></div>
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-black">A</div><span className="text-[9px] font-black text-slate-500 tracking-widest">ALPA</span></div>
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center text-[10px] font-black">L</div><span className="text-[9px] font-black text-slate-500 tracking-widest">LIBUR</span></div>
        </div>
      </div>
    </div>
  );
}
