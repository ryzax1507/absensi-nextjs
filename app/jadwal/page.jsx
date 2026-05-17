"use client";
import React, { useState } from 'react';

export default function Jadwal() {
    const [jadwal, setJadwal] = useState([
        { id: 1, hari: 'SENIN', jam_masuk: '08:00', batas_toleransi: '08:15', jam_pulang: '15:00', status: 'TERSEDIA' },
        { id: 2, hari: 'SELASA', jam_masuk: '08:00', batas_toleransi: '08:15', jam_pulang: '15:00', status: 'TERSEDIA' },
        { id: 3, hari: 'RABU', jam_masuk: '08:00', batas_toleransi: '08:15', jam_pulang: '15:00', status: 'TERSEDIA' },
        { id: 4, hari: 'KAMIS', jam_masuk: '08:00', batas_toleransi: '08:15', jam_pulang: '15:00', status: 'TERSEDIA' },
        { id: 5, hari: 'JUMAT', jam_masuk: '08:00', batas_toleransi: '08:15', jam_pulang: '15:00', status: 'TERSEDIA' },
    ]);

    // Format time to 12-hour AM/PM for display
    const formatTime = (time24) => {
        const [hour, minute] = time24.split(':');
        const h = parseInt(hour, 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const h12 = h % 12 || 12;
        return `${h12.toString().padStart(2, '0')}:${minute} ${ampm}`;
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header Konfigurasi Jadwal */}
            <div className="bg-[#5a4fcf] rounded-[32px] p-10 shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white drop-shadow-md">KONFIGURASI JADWAL</h2>
                        <p className="text-indigo-200 text-[11px] font-black uppercase tracking-[0.2em]">ATUR BATAS TOLERANSI MASUK & JAM OPERASIONAL ABSENSI</p>
                    </div>
                    <div className="w-16 h-16 rounded-[20px] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-inner">
                        <i className="fa-solid fa-clock text-2xl"></i>
                    </div>
                </div>
                {/* Background decorative elements */}
                <i className="fa-solid fa-briefcase absolute -right-10 -bottom-10 text-[180px] text-white/5 rotate-12"></i>
            </div>

            {/* Jadwal Operasional Mingguan Card */}
            <div className="bg-white rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
                    <div>
                        <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest flex items-center mb-1">
                            <i className="fa-solid fa-calendar-check mr-3 text-indigo-500 text-lg"></i> JADWAL OPERASIONAL MINGGUAN
                        </h3>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-7">DATA INI MENJADI ACUAN STATUS "TERLAMBAT" PADA SISTEM SCAN.</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                        <i className="fa-solid fa-bolt"></i>
                    </div>
                </div>

                <div className="p-2 overflow-x-auto">
                    <table className="w-full min-w-[900px] border-separate border-spacing-y-4 px-6 pb-6">
                        <thead>
                            <tr>
                                <th className="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[15%]">HARI OPERASIONAL</th>
                                <th className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[18%]">JAM MASUK</th>
                                <th className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[18%]">BATAS TOLERANSI</th>
                                <th className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[18%]">JAM PULANG</th>
                                <th className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[18%]">STATUS AKTIF</th>
                                <th className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 w-[13%]">UPDATE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jadwal.map((item, index) => (
                                <tr key={item.id} className="group">
                                    {/* Hari */}
                                    <td className="py-2">
                                        <div className="inline-flex items-center px-5 py-3 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 font-black text-[11px] tracking-widest shadow-sm">
                                            <i className="fa-solid fa-calendar-day mr-3 opacity-70"></i>
                                            {item.hari}
                                        </div>
                                    </td>
                                    
                                    {/* Jam Masuk */}
                                    <td className="py-2 px-2 text-center">
                                        <div className="relative inline-block w-full max-w-[130px]">
                                            <input 
                                                type="text" 
                                                defaultValue={formatTime(item.jam_masuk)}
                                                className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3 px-4 text-center text-xs font-mono font-black text-slate-700 focus:border-indigo-500 focus:ring-0 outline-none transition-all shadow-sm hover:border-slate-200"
                                            />
                                            <i className="fa-regular fa-clock absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none"></i>
                                        </div>
                                    </td>

                                    {/* Batas Toleransi */}
                                    <td className="py-2 px-2 text-center">
                                        <div className="relative inline-block w-full max-w-[130px]">
                                            <input 
                                                type="text" 
                                                defaultValue={formatTime(item.batas_toleransi)}
                                                className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3 px-4 text-center text-xs font-mono font-black text-amber-600 focus:border-amber-500 focus:ring-0 outline-none transition-all shadow-sm hover:border-slate-200"
                                            />
                                            <i className="fa-regular fa-clock absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none"></i>
                                        </div>
                                    </td>

                                    {/* Jam Pulang */}
                                    <td className="py-2 px-2 text-center">
                                        <div className="relative inline-block w-full max-w-[130px]">
                                            <input 
                                                type="text" 
                                                defaultValue={formatTime(item.jam_pulang)}
                                                className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3 px-4 text-center text-xs font-mono font-black text-emerald-600 focus:border-emerald-500 focus:ring-0 outline-none transition-all shadow-sm hover:border-slate-200"
                                            />
                                            <i className="fa-regular fa-clock absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none"></i>
                                        </div>
                                    </td>

                                    {/* Status Aktif */}
                                    <td className="py-2 px-2 text-center">
                                        <div className="relative inline-block w-full max-w-[140px]">
                                            <select 
                                                defaultValue={item.status}
                                                className="w-full bg-white border-2 border-slate-100 rounded-2xl py-3 pl-4 pr-8 text-center text-[10px] font-black text-emerald-600 tracking-widest uppercase focus:border-emerald-500 focus:ring-0 outline-none transition-all shadow-sm hover:border-slate-200 appearance-none cursor-pointer"
                                            >
                                                <option value="TERSEDIA" className="text-emerald-600 font-black">TERSEDIA</option>
                                                <option value="TIDAK TERSEDIA" className="text-rose-600 font-black">TIDAK TERSEDIA</option>
                                            </select>
                                            <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 text-[10px] pointer-events-none"></i>
                                        </div>
                                    </td>

                                    {/* Update */}
                                    <td className="py-2 text-center">
                                        <button className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm flex items-center justify-center mx-auto active:scale-90 group-hover:shadow-md">
                                            <i className="fa-solid fa-floppy-disk text-lg"></i>
                                        </button>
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
