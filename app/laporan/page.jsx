"use client";
import React, { useState } from 'react';
import { mockKelas, mockSiswa } from '@/data/mockDB';

export default function GenerateLaporan() {
  const [selectedBulan, setSelectedBulan] = useState("Maret");
  const [selectedTahun, setSelectedTahun] = useState("2026");
  const [selectedKelas, setSelectedKelas] = useState("XII TKJ 2");

  const studentsInClass = mockSiswa.filter(s => s.nama_kelas === selectedKelas);
  const days = Array.from({length: 31}, (_, i) => i + 1);

  const getFakeStatus = (day) => {
    if (day % 7 === 0) return 'L';
    if (day === 2) return 'A';
    if (day === 3) return 'T';
    if (day > 3 && day < 8) return 'A';
    if (day > 7 && day < 20) return 'A';
    if (day === 20) return 'H';
    return '-'; 
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'H': return 'bg-emerald-500 text-white';
      case 'T': return 'bg-amber-500 text-white';
      case 'I': return 'bg-blue-500 text-white';
      case 'S': return 'bg-rose-500 text-white';
      case 'A': return 'bg-rose-600 text-white';
      case 'L': return 'bg-slate-500 text-white';
      default: return 'bg-slate-50 text-slate-300';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Container */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">GENERATE LAPORAN</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">UNDUH LAPORAN ABSENSI BULANAN PER KELAS</p>
        </div>
        
        {/* Inline Filter */}
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div>
            <label className="text-[8px] font-black text-indigo-200 uppercase tracking-widest mb-1 block">BULAN</label>
            <select value={selectedBulan} onChange={e => setSelectedBulan(e.target.value)} className="bg-indigo-900/50 border border-indigo-500/30 text-white rounded-lg px-4 py-2 text-xs font-bold focus:outline-none appearance-none min-w-[120px]">
              {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="text-[8px] font-black text-indigo-200 uppercase tracking-widest mb-1 block">TAHUN</label>
            <input type="text" value={selectedTahun} onChange={e => setSelectedTahun(e.target.value)} className="bg-indigo-900/50 border border-indigo-500/30 text-white rounded-lg px-4 py-2 text-xs font-bold focus:outline-none min-w-[80px]" />
          </div>
          <div>
            <label className="text-[8px] font-black text-indigo-200 uppercase tracking-widest mb-1 block">KELAS</label>
            <select value={selectedKelas} onChange={e => setSelectedKelas(e.target.value)} className="bg-indigo-900/50 border border-indigo-500/30 text-white rounded-lg px-4 py-2 text-xs font-bold focus:outline-none appearance-none min-w-[150px]">
              {mockKelas.map(k => <option key={k.id} value={k.nama_kelas}>{k.nama_kelas}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors h-[34px]">
              GENERATE
            </button>
          </div>
        </div>
        <i className="fa-solid fa-file-invoice absolute -right-10 -bottom-10 text-[150px] text-white/5 pointer-events-none"></i>
      </div>

      {/* Laporan Preview (A4 Paper Simulation) */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
        {/* Kop Surat */}
        <div className="p-8 md:p-12 border-b-4 border-slate-800 flex justify-between items-start">
          <div className="flex items-center gap-6">
            <img src="/tutwuri.png" alt="Logo Sekolah" className="w-24 h-24 object-contain bg-slate-100 rounded-full p-2" onError={(e) => { e.target.onerror = null; e.target.src = "https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg" }} />
            <div>
              <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">LAPORAN ABSENSI DIGITAL</div>
              <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase mb-2">SMKN 4 TAKALAR</h1>
              <p className="text-xs font-bold text-slate-500">Laporan Rekapitulasi Kehadiran Siswa Bulanan</p>
              
              <div className="flex gap-6 mt-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><i className="fa-regular fa-calendar text-slate-400"></i> BULAN: {selectedBulan.toUpperCase()} {selectedTahun}</span>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><i className="fa-solid fa-users text-slate-400"></i> KELAS: {selectedKelas}</span>
              </div>
            </div>
          </div>
          <button className="bg-slate-900 text-white hover:bg-slate-800 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2">
            <i className="fa-solid fa-download"></i> UNDUH LAPORAN (PDF)
          </button>
        </div>

        {/* Tabel Laporan */}
        <div className="overflow-x-auto p-8">
            <table className="w-full min-w-max border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="p-3 text-[9px] font-black text-slate-400 uppercase tracking-widest border border-slate-200 w-10">NO</th>
                    <th className="p-3 text-[9px] font-black text-slate-400 uppercase tracking-widest border border-slate-200 text-left w-48">NAMA SISWA</th>
                    {days.map(d => (
                      <th key={d} className="p-2 text-[9px] font-black text-slate-400 border border-slate-200 text-center w-6">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                {studentsInClass.length === 0 ? (
                    <tr>
                    <td colSpan={days.length + 2} className="py-20 text-center text-slate-300 border border-slate-200">
                        <p className="font-black uppercase tracking-widest text-xs">TIDAK ADA SISWA</p>
                    </td>
                    </tr>
                ) : (
                    studentsInClass.map((s, idx) => (
                        <tr key={s.id}>
                          <td className="p-3 text-[10px] font-mono font-bold text-slate-400 border border-slate-200 text-center">{(idx + 1).toString().padStart(2, '0')}</td>
                          <td className="p-3 text-[10px] font-black text-slate-700 uppercase border border-slate-200">{s.nama_siswa}</td>
                          {days.map(d => {
                            const status = getFakeStatus(d);
                            return (
                              <td key={d} className="p-1 border border-slate-200 text-center">
                                <div className={`w-5 h-5 mx-auto rounded-sm flex items-center justify-center text-[8px] font-black ${getStatusColor(status)}`}>
                                  {status !== '-' ? status : ''}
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

        {/* Footer Laporan */}
        <div className="px-8 pb-12 flex justify-between items-end">
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-emerald-500"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">H</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-amber-500"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">T</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-blue-500"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">I</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-rose-500"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">S</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-rose-600"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">A</span></div>
            <div className="flex flex-col items-center gap-2"><div className="w-6 h-6 rounded bg-slate-500"></div><span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">L</span></div>
          </div>
          
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-500 mb-16">Dicetak pada: 20/03/2026 19:18</p>
            <div className="border-b-2 border-slate-800 pb-2 mb-1 w-48 inline-block">
               <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest text-center">TTD KEPALA SEKOLAH</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
