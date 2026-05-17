"use client";
import React, { useState } from 'react';

export default function Petugas() {
  const [petugasData, setPetugasData] = useState([
    { id: 1, nama: "Ahmad Admin", username: "admin", level: "Administrator", status: "Aktif" },
    { id: 2, nama: "Budi Tata Usaha", username: "tu_budi", level: "Staff TU", status: "Aktif" },
    { id: 3, nama: "Citra Piket", username: "piket_citra", level: "Guru Piket", status: "Aktif" },
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPetugas = petugasData.filter(p => p.nama.toLowerCase().includes(searchQuery.toLowerCase()) || p.username.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-slate-800 rounded-3xl p-8 text-white shadow-xl shadow-slate-900/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">DATA PETUGAS</h2>
            <p className="text-slate-300 text-sm font-medium opacity-80 uppercase tracking-widest">Manajemen Akses & Admin Sistem</p>
          </div>
          <button className="bg-indigo-500 text-white hover:bg-indigo-400 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-500/30 active:scale-95 flex items-center gap-2 border border-indigo-400">
            <i className="fa-solid fa-user-shield text-sm"></i> Tambah Petugas
          </button>
        </div>
        <i className="fa-solid fa-users-gear absolute -right-4 -bottom-4 text-9xl text-white/5"></i>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mt-6">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Cari Username atau Nama..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm"
            />
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"></i>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto p-4">
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-tl-2xl w-16">No</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Nama Lengkap</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Username</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Level Akses</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Status</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-right rounded-tr-2xl">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredPetugas.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-slate-300">
                    <i className="fa-solid fa-user-xmark text-6xl mb-4 opacity-20 block"></i>
                    <p className="font-black text-xs uppercase tracking-widest">Petugas Tidak Ditemukan</p>
                  </td>
                </tr>
              ) : (
                filteredPetugas.map((petugas, index) => (
                  <tr key={petugas.id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-6 py-5 whitespace-nowrap text-xs font-mono font-bold text-slate-400">{(index + 1).toString().padStart(2, '0')}</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-black text-xs">
                          <i className="fa-solid fa-user"></i>
                        </div>
                        <span className="text-xs font-black text-slate-800 uppercase tracking-tighter">{petugas.nama}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">@{petugas.username}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                        petugas.level === 'Administrator' ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        <i className={`fa-solid ${petugas.level === 'Administrator' ? 'fa-crown' : 'fa-user-tie'} mr-1.5 opacity-70`}></i> {petugas.level}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <i className="fa-solid fa-circle-check mr-1.5 opacity-70"></i> {petugas.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-2">
                        <button className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-800 hover:text-white transition-all shadow-sm" title="Edit"><i className="fa-solid fa-pen text-[10px]"></i></button>
                        <button onClick={() => {if(confirm('Hapus petugas '+petugas.nama+'?')) setPetugasData(petugasData.filter(p => p.id !== petugas.id))}} className="w-8 h-8 flex items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Hapus"><i className="fa-solid fa-trash-can text-[10px]"></i></button>
                      </div>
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
