"use client";
import React from 'react';
import { mockSiswa, mockLogAktivitas } from '@/data/mockDB';

export default function ManajemenKehadiran() {
  const hadirTepat = mockLogAktivitas.filter(l => l.status === 'Hadir').length;
  const terlambat = mockLogAktivitas.filter(l => l.status === 'Terlambat').length;
  const izin = 0;
  const sakit = 0;
  const alpa = 0;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">MANAJEMEN KEHADIRAN</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">MONITORING MASUK & PULANG SISWA SECARA INSTAN</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-tower-broadcast text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-satellite-dish absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'HADIR TEPAT', count: hadirTepat, icon: 'fa-check-double', color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'TERLAMBAT', count: terlambat, icon: 'fa-clock', color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'IZIN', count: izin, icon: 'fa-envelope-open-text', color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'SAKIT', count: sakit, icon: 'fa-bed-pulse', color: 'text-rose-400', bg: 'bg-rose-50' },
          { label: 'ALPA', count: alpa, icon: 'fa-user-xmark', color: 'text-rose-600', bg: 'bg-rose-50' }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center text-center">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
              <i className={`fa-solid ${stat.icon} text-xl`}></i>
            </div>
            <div className="text-3xl font-black text-slate-800 tracking-tighter mb-1">{stat.count}</div>
            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Content - Aktivitas Masuk */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col">
          <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <i className="fa-solid fa-bolt text-amber-500"></i> AKTIVITAS MASUK TERBARU
            </h3>
            <span className="text-[8px] font-black text-slate-400 border border-slate-200 px-3 py-1 rounded-full tracking-widest uppercase">REAL-TIME UPDATE</span>
          </div>

          <div className="overflow-x-auto flex-grow">
            <table className="min-w-full text-left">
              <thead>
                <tr className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <th className="pb-4 px-4">NAMA MURID</th>
                  <th className="pb-4 px-4">WAKTU MASUK</th>
                  <th className="pb-4 px-4 text-right">STATUS PULANG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {mockLogAktivitas.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 border-2 border-white shadow-sm">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${log.nama_siswa}`} alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="text-[11px] font-black text-slate-800 uppercase tracking-tighter">{log.nama_siswa}</div>
                          <div className="text-[9px] font-bold text-slate-400">{log.kelas}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-[10px] font-black text-emerald-600 mb-1">{log.waktu}</div>
                      <div className={`text-[8px] font-black px-2 py-0.5 rounded inline-block uppercase tracking-widest ${log.status === 'Hadir' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        {log.status === 'Hadir' ? 'TEPAT WAKTU' : 'TERLAMBAT'}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {log.status === 'Pulang' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100">
                           <i className="fa-solid fa-house"></i> SUDAH PULANG
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-100">
                           <i className="fa-solid fa-school"></i> DI SEKOLAH
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Content */}
        <div className="space-y-6 flex flex-col">
          {/* Scan Cepat */}
          <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex-shrink-0">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <i className="fa-solid fa-qrcode text-2xl"></i>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter">SCAN CEPAT</h3>
              </div>
              <p className="text-[11px] font-medium text-indigo-100 leading-relaxed mb-8 flex-grow">
                Klik tombol di bawah untuk membuka kamera dan mulai memproses scan QR absen.
              </p>
              <button className="w-full bg-white text-indigo-600 hover:bg-slate-50 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2">
                <i className="fa-solid fa-camera"></i> BUKA KAMERASCAN
              </button>
            </div>
            <i className="fa-solid fa-expand absolute -right-12 -bottom-12 text-[150px] text-white/5 pointer-events-none"></i>
          </div>

          {/* Status Kehadiran Hari Ini */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 flex-grow">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
              <i className="fa-solid fa-circle-info text-blue-500"></i> STATUS KEHADIRAN HARI INI
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TOTAL POPULASI</span>
                <span className="text-lg font-black text-slate-800">{mockSiswa.length}</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div>
                  <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">SUDAH TEREKAM</div>
                  <div className="text-[8px] font-bold text-slate-400">SISWA AKTIF</div>
                </div>
                <span className="text-lg font-black text-emerald-600">{mockLogAktivitas.length}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <div>
                  <div className="text-[10px] font-black text-rose-500 uppercase tracking-widest">BELUM TEREKAM</div>
                  <div className="text-[8px] font-bold text-slate-400">POTENSI ALPA</div>
                </div>
                <span className="text-lg font-black text-rose-500">{mockSiswa.length - mockLogAktivitas.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
