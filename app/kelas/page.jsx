"use client";
import Link from 'next/link';
import { useState } from 'react';
import { mockJurusan as jurusan, mockKelas as kelas, mockWaliKelas as walikelas } from '@/data/mockDB';

export default function Kelas() {

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden no-print">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">DATA KELAS & JURUSAN</h2>
                        <p className="text-indigo-100 text-sm font-medium opacity-80 uppercase tracking-widest text-white">Manajemen Struktur Kelas dan Kompetensi Keahlian</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/30 shadow-lg">
                            <i className="fa-solid fa-chalkboard-user text-xl"></i>
                        </div>
                    </div>
                </div>
                <i className="fa-solid fa-school absolute -right-4 -bottom-4 text-9xl text-white/10"></i>
            </div>

            {/* SECTION 1: JURUSAN */}
            <div className="space-y-4">
                <div className="flex items-center gap-3 ml-2">
                    <div className="w-2 h-8 bg-amber-500 rounded-full"></div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Manajemen Jurusan / Kompetensi Keahlian</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Form Jurusan */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden sticky top-24">
                            <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                                    <i className="fa-solid fa-plus-circle mr-2 text-indigo-600"></i> Tambah Jurusan Baru
                                </h4>
                            </div>
                            <div className="p-6">
                                <form onSubmit={(e) => { e.preventDefault(); alert('Simpan Jurusan ditekan'); }}>
                                    <div className="mb-5 space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nama Jurusan</label>
                                        <input type="text" placeholder="Misal: Teknik Komputer Jaringan" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-bold focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm" required />
                                    </div>
                                    <div className="mb-8 space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Singkatan (Penting)</label>
                                        <input type="text" placeholder="TKJ" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-black uppercase tracking-widest focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm" required />
                                        <p className="text-[9px] text-slate-400 font-bold uppercase leading-relaxed ml-1 italic">Digunakan untuk format otomatis kode kelas.</p>
                                    </div>
                                    <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-slate-900 text-white rounded-2xl shadow-xl shadow-indigo-100 transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95">
                                        <i className="fa-solid fa-save text-sm text-white"></i> <span className="text-white">Simpan Jurusan</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Table Jurusan */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                            <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                                    <i className="fa-solid fa-list mr-2 text-indigo-600"></i> Daftar Kompetensi Keahlian
                                </h4>
                            </div>
                            
                            <div className="overflow-x-auto p-4">
                                <table className="min-w-full border-separate border-spacing-0">
                                    <thead>
                                        <tr className="text-left">
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-tl-2xl">No</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Nama Jurusan</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Singkatan</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-right rounded-tr-2xl">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {jurusan.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="py-12 text-center text-slate-300">
                                                    <i className="fa-solid fa-bookmark text-4xl mb-4 opacity-20 block"></i>
                                                    <p className="font-black text-xs uppercase tracking-widest leading-loose">Harap buat data jurusan terlebih dahulu</p>
                                                </td>
                                            </tr>
                                        ) : (
                                            jurusan.map((row, index) => (
                                                <tr key={row.id} className="hover:bg-indigo-50/30 transition-all group">
                                                    <td className="px-6 py-5 whitespace-nowrap text-xs font-mono font-bold text-slate-400">{(index + 1).toString().padStart(2, '0')}</td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        <div className="text-xs font-black text-slate-800 uppercase tracking-tighter">{row.nama_jurusan}</div>
                                                    </td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        <span className="inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm transition-all group-hover:bg-indigo-600 group-hover:text-white">
                                                            {row.singkatan}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-5 whitespace-nowrap text-right">
                                                        <button onClick={() => confirm('Menghapus jurusan akan berbahaya jika terdapat kelas yang menggunakannya. Lanjutkan?')} className="w-8 h-8 inline-flex items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm">
                                                            <i className="fa-solid fa-trash-can text-sm"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2: KELAS */}
            <div className="space-y-4 pb-12">
                <div className="flex items-center gap-3 ml-2 mt-8">
                    <div className="w-2 h-8 bg-emerald-500 rounded-full"></div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Manajemen Ruang Kelas Aktif</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Form Kelas */}
                    <div className="md:col-span-1">
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden sticky top-24">
                            <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                                    <i className="fa-solid fa-plus-circle text-indigo-600 mr-2"></i> Buat Kelas Baru
                                </h4>
                            </div>
                            <div className="p-6">
                                {jurusan.length === 0 ? (
                                    <div className="bg-amber-50 border border-amber-200 rounded-[32px] p-8 text-center">
                                        <i className="fa-solid fa-triangle-exclamation text-amber-500 text-4xl mb-4"></i>
                                        <p className="text-amber-800 text-[10px] font-black uppercase leading-relaxed tracking-widest italic">Tambahkan Jurusan Terlebih Dahulu sebelum membuat Kelas.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={(e) => { e.preventDefault(); alert('Simpan Kelas ditekan'); }}>
                                        <div className="mb-5 space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tingkat Kelas</label>
                                            <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-black focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm appearance-none" required>
                                                <option value="">-- Tingkatan --</option>
                                                <option value="X">KELAS X</option>
                                                <option value="XI">KELAS XI</option>
                                                <option value="XII">KELAS XII</option>
                                            </select>
                                        </div>

                                        <div className="mb-5 space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pilih Jurusan</label>
                                            <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-bold focus:outline-none focus:border-indigo-500 transition-all text-sm appearance-none" required>
                                                <option value="">-- Daftar Jurusan --</option>
                                                {jurusan.map(j => (
                                                    <option key={j.id} value={j.singkatan}>{j.nama_jurusan} ({j.singkatan})</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="mb-5 space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nomor Urut Kelas</label>
                                            <input type="number" placeholder="Contoh: 1, 2..." min="1" max="20" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-black focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm" required />
                                            <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 flex items-start gap-3 mt-3">
                                                <i className="fa-solid fa-wand-magic-sparkles text-indigo-500 text-sm mt-1"></i>
                                                <p className="text-[9px] text-indigo-400 font-bold uppercase leading-relaxed tracking-widest">Auto-nama: <span className="bg-indigo-600 text-white px-1.5 py-0.5 rounded ml-1 tracking-normal font-mono">Tingkat + Jurusan + Nomor</span></p>
                                            </div>
                                        </div>

                                        <div className="mb-8 space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Penunjukan Wali Kelas</label>
                                            <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-700 font-bold focus:outline-none focus:border-indigo-500 transition-all text-sm appearance-none">
                                                <option value="">-- Tanpa Wali Kelas --</option>
                                                {walikelas.map(wk => (
                                                    <option key={wk.id} value={wk.id}>{wk.nama_guru}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-slate-900 text-white rounded-2xl shadow-xl shadow-slate-100 transition-all text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95">
                                            <i className="fa-solid fa-check-double text-sm text-white"></i> <span className="text-white">Konfirmasi Pembuatan Kelas</span>
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Table Kelas */}
                    <div className="md:col-span-2">
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                            <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                                    <i className="fa-solid fa-list mr-2 text-indigo-600"></i> Daftar Seluruh Kelas
                                </h4>
                            </div>
                            
                            <div className="overflow-x-auto p-4">
                                <table className="min-w-full border-separate border-spacing-0">
                                    <thead>
                                        <tr className="text-left">
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-tl-2xl">No</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Nama Kelas</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Wali Kelas</th>
                                            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-center rounded-tr-2xl">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {kelas.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="py-20 text-center text-slate-200">
                                                    <i className="fa-solid fa-school-flag text-7xl mb-6 opacity-20 block"></i>
                                                    <p className="font-black text-[10px] uppercase tracking-widest">Belum ada ruang kelas yang terbentuk</p>
                                                </td>
                                            </tr>
                                        ) : (
                                            kelas.map((row, index) => (
                                                <tr key={row.id} className="hover:bg-emerald-50/30 transition-all group">
                                                    <td className="px-6 py-5 whitespace-nowrap text-xs font-mono font-bold text-slate-400">{(index + 1).toString().padStart(2, '0')}</td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        <span className="inline-flex items-center px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-sm transition-all group-hover:bg-emerald-600 group-hover:text-white">
                                                            <i className="fa-solid fa-users-rectangle mr-2 opacity-70"></i>
                                                            {row.nama_kelas}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        {row.wali_kelas ? (
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                                                                    <i className="fa-solid fa-chalkboard-user text-xs"></i>
                                                                </div>
                                                                <span className="text-[10px] font-black text-slate-700 uppercase tracking-tighter">{row.wali_kelas}</span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest italic ml-1">Belum diatur</span>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        <div className="flex justify-center gap-3">
                                                            <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 hover:bg-slate-900 hover:text-white transition-all shadow-sm" title="Edit Kelas"><i className="fa-solid fa-pen text-xs"></i></button>
                                                            <button onClick={() => confirm('Yakin ingin menghapus kelas ini? Data murid terkait bisa terpengaruh dan hilang!')} className="w-9 h-9 flex items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Hapus Kelas"><i className="fa-solid fa-trash-can text-xs"></i></button>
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
                </div>
            </div>
        </div>
    );
}
