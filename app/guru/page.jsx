"use client";
import React, { useState } from 'react';

export default function Guru() {
  const [guruData, setGuruData] = useState([
    { nip: "198001012005011001", nama: "Drs. Budiarjo, M.Pd", mapel: "Matematika", no_telp: "081234567890" },
    { nip: "198205022008012002", nama: "Dra. Siti Nurbaya", mapel: "Bahasa Indonesia", no_telp: "081298765432" },
    { nip: "197508152002121003", nama: "Agus Setiawan, S.Pd", mapel: "Fisika", no_telp: "085612345678" },
    { nip: "198811202014042004", nama: "Linda Purnamasari, S.Pd", mapel: "Biologi", no_telp: "089512345678" },
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGuru = guruData.filter(g => g.nama.toLowerCase().includes(searchQuery.toLowerCase()) || g.nip.includes(searchQuery));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">DATA GURU</h2>
            <p className="text-indigo-100 text-sm font-medium opacity-80 uppercase tracking-widest text-white">Manajemen Direktori Staf Pengajar</p>
          </div>
          <button className="bg-white text-indigo-600 hover:bg-slate-50 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2">
            <i className="fa-solid fa-plus text-sm"></i> Tambah Guru Baru
          </button>
        </div>
        <i className="fa-solid fa-chalkboard-user absolute -right-4 -bottom-4 text-9xl text-white/10"></i>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mt-6">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Cari NIP atau Nama Guru..." 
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
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Profil Guru</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">NIP</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Mata Pelajaran</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Kontak</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-right rounded-tr-2xl">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredGuru.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-slate-300">
                    <i className="fa-solid fa-folder-open text-6xl mb-4 opacity-20 block"></i>
                    <p className="font-black text-xs uppercase tracking-widest">Data Guru Tidak Ditemukan</p>
                  </td>
                </tr>
              ) : (
                filteredGuru.map((guru, index) => (
                  <tr key={guru.nip} className="hover:bg-indigo-50/30 transition-all group">
                    <td className="px-6 py-5 whitespace-nowrap text-xs font-mono font-bold text-slate-400">{(index + 1).toString().padStart(2, '0')}</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-black text-xs shadow-inner">
                          {guru.nama.split(' ')[1] ? guru.nama.split(' ')[1].charAt(0) : guru.nama.charAt(0)}
                        </div>
                        <div className="text-xs font-black text-slate-800 uppercase tracking-tighter">{guru.nama}</div>
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{guru.nip}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-sm">
                        <i className="fa-solid fa-book-open mr-1.5 opacity-70"></i> {guru.mapel}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-xs font-mono font-bold text-slate-600"><i className="fa-brands fa-whatsapp text-emerald-500 mr-2 text-sm"></i>{guru.no_telp}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-2">
                        <button className="w-8 h-8 flex items-center justify-center rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white transition-all shadow-sm" title="Edit"><i className="fa-solid fa-pen text-[10px]"></i></button>
                        <button onClick={() => {if(confirm('Hapus guru '+guru.nama+'?')) setGuruData(guruData.filter(g => g.nip !== guru.nip))}} className="w-8 h-8 flex items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Hapus"><i className="fa-solid fa-trash-can text-[10px]"></i></button>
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
