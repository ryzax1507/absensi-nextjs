"use client";
import React, { useState } from 'react';
import { mockKelas, mockSiswa } from '@/data/mockDB';

export default function AbsenSiswaManual() {
  const [selectedTanggal, setSelectedTanggal] = useState("2026-03-20");
  const [selectedKelas, setSelectedKelas] = useState("XI TKJ 1");
  const [processedKelas, setProcessedKelas] = useState(null);
  
  // State for attendance options per student
  // Format: { [siswaId]: 'H' | 'S' | 'I' | 'A' }
  const [attendanceData, setAttendanceData] = useState({});

  const filteredSiswa = processedKelas 
    ? mockSiswa.filter(s => s.nama_kelas === processedKelas) 
    : [];

  const handleProses = () => {
    setProcessedKelas(selectedKelas);
    // Initialize default attendance to Hadir ('H')
    const initialData = {};
    mockSiswa.filter(s => s.nama_kelas === selectedKelas).forEach(s => {
      initialData[s.id] = 'H';
    });
    setAttendanceData(initialData);
  };

  const handleStatusChange = (siswaId, status) => {
    setAttendanceData(prev => ({
      ...prev,
      [siswaId]: status
    }));
  };

  const getStatusLabel = (code) => {
    switch (code) {
      case 'H': return <span className="text-[9px] font-black text-emerald-600 tracking-widest mt-2 block">HADIR</span>;
      case 'S': return <span className="text-[9px] font-black text-blue-600 tracking-widest mt-2 block">SAKIT</span>;
      case 'I': return <span className="text-[9px] font-black text-amber-600 tracking-widest mt-2 block">IZIN</span>;
      case 'A': return <span className="text-[9px] font-black text-rose-600 tracking-widest mt-2 block">ALPA</span>;
      default: return null;
    }
  };

  const getStatusStyle = (currentCode, targetCode) => {
    if (currentCode !== targetCode) {
      return "bg-white text-slate-400 border-slate-200 hover:border-slate-300";
    }
    switch (targetCode) {
      case 'H': return "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/30";
      case 'S': return "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30";
      case 'I': return "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/30";
      case 'A': return "bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/30";
      default: return "";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">ABSENSI SISWA (MANUAL)</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">INPUT DAN PENYESUAIAN DATA KEHADIRAN MANUAL PER KELAS</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-pen-to-square text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-file-signature absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Toolbar Filter */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
        <div className="w-full md:w-5/12">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">TANGGAL ABSENSI</label>
          <div className="relative">
            <input 
              type="date" 
              value={selectedTanggal}
              onChange={(e) => setSelectedTanggal(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all pl-12"
            />
            <i className="fa-regular fa-calendar absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500"></i>
          </div>
        </div>

        <div className="w-full md:w-5/12">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">PILIH TARGET KELAS</label>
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
          </div>
        </div>

        <div className="w-full md:w-2/12">
          <button onClick={handleProses} className="w-full bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/30 active:scale-95 flex items-center justify-center gap-2">
            <i className="fa-solid fa-magnifying-glass"></i> PROSES DATA
          </button>
        </div>
      </div>

      {/* Daftar Siswa */}
      {processedKelas && (
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-user-check text-indigo-600"></i>
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">DAFTAR SISWA — <span className="text-indigo-600">{filteredSiswa.length} MURID TERDETEKSI</span></h3>
            </div>
            <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest">
              INPUT SIAP
            </span>
          </div>

          <div className="p-6 overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-4 px-4 text-left text-[9px] font-black text-slate-400 uppercase tracking-widest w-16">NO</th>
                  <th className="py-4 px-4 text-left text-[9px] font-black text-slate-400 uppercase tracking-widest">PROFIL SISWA</th>
                  <th className="py-4 px-4 text-left text-[9px] font-black text-slate-400 uppercase tracking-widest">OPSI KEHADIRAN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredSiswa.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-slate-400 font-bold text-sm">Tidak ada murid di kelas ini.</td>
                  </tr>
                ) : (
                  filteredSiswa.map((siswa, index) => (
                    <tr key={siswa.id} className="hover:bg-slate-50/30 transition-all group">
                      <td className="py-6 px-4 text-xs font-mono font-bold text-slate-400">
                        {(index + 1).toString().padStart(2, '0')}
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                            <i className="fa-solid fa-user-graduate"></i>
                          </div>
                          <div>
                            <div className="text-[11px] font-black text-slate-800 uppercase tracking-tighter">{siswa.nama_siswa}</div>
                            <div className="text-[9px] font-bold text-slate-400">{siswa.nis}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex items-start gap-4">
                          {['H', 'S', 'I', 'A'].map(code => (
                            <div key={code} className="flex flex-col items-center">
                              <button
                                onClick={() => handleStatusChange(siswa.id, code)}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-black transition-all ${getStatusStyle(attendanceData[siswa.id], code)}`}
                              >
                                {code}
                              </button>
                              {attendanceData[siswa.id] === code && getStatusLabel(code)}
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {filteredSiswa.length > 0 && (
              <div className="mt-8 flex justify-end border-t border-slate-100 pt-8">
                <button 
                  onClick={() => alert('Absensi manual berhasil disimpan!')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/30 active:scale-95 flex items-center gap-3"
                >
                  <i className="fa-solid fa-floppy-disk"></i> SIMPAN ABSENSI SEKARANG
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
