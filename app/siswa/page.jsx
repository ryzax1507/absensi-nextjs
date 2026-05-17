"use client";
import Link from 'next/link';
import { useState } from 'react';
import { mockSiswa as siswa, mockKelas as kelas_list } from '@/data/mockDB';

export default function Siswa() {
    const [siswaList, setSiswaList] = useState(siswa);
    const [selectedSiswa, setSelectedSiswa] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    const [filterKelas, setFilterKelas] = useState("");
    const [filterKelamin, setFilterKelamin] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const filteredSiswa = siswaList.filter(s => {
        const matchKelas = filterKelas === "" || s.nama_kelas === filterKelas;
        const matchKelamin = filterKelamin === "" || String(s.jk) === filterKelamin;
        let matchStatus = filterStatus === "" || s.status === filterStatus;
        if (filterStatus === "skorsing") matchStatus = s.skorsing_until != null;
        else if (s.skorsing_until != null) matchStatus = false;
        return matchKelas && matchKelamin && matchStatus;
    });

    const handleSelectAll = (e) => {
        const isChecked = e.target.checked;
        setSelectAll(isChecked);
        if (isChecked) {
            setSelectedSiswa(filteredSiswa.map(s => s.id));
        } else {
            setSelectedSiswa([]);
        }
    };

    const handleSelect = (id) => {
        const updatedSelection = selectedSiswa.includes(id)
            ? selectedSiswa.filter(item => item !== id)
            : [...selectedSiswa, id];
        
        setSelectedSiswa(updatedSelection);
        setSelectAll(updatedSelection.length === filteredSiswa.length && filteredSiswa.length > 0);
    };

    const confirmBulkDelete = () => {
        if(confirm('Apakah Anda yakin ingin menghapus massal data yang dipilih?')) {
            setSiswaList(siswaList.filter(s => !selectedSiswa.includes(s.id)));
            alert('Fungsi hapus massal ' + selectedSiswa.length + ' data berhasil disimulasikan.');
            setSelectedSiswa([]);
            setSelectAll(false);
        }
    };

    const handleDelete = (id, nama) => {
        if(confirm(`Apakah Anda yakin ingin menghapus data siswa ${nama}?`)) {
            setSiswaList(siswaList.filter(s => s.id !== id));
            alert(`Data siswa ${nama} berhasil dihapus.`);
        }
    };

    const handleAction = (action, nama) => {
        alert(`Fitur [${action}] untuk siswa ${nama} sedang dalam pengembangan simulasi.`);
    };

    return (
        <div className="space-y-6">
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden no-print">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">DATA SISWA</h2>
                        <p className="text-indigo-100 text-sm font-medium opacity-80 uppercase tracking-widest text-white">Manajemen Data & Registrasi Siswa Aktif</p>
                    </div>
                    
                    <div className="flex gap-3">
                        <Link href="/siswa/import" className="bg-white text-indigo-600 hover:bg-slate-100 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2">
                            <i className="fa-solid fa-file-import text-sm"></i> Import Excel/CSV
                        </Link>
                        <Link href="/siswa/create" className="bg-white text-indigo-600 hover:bg-slate-100 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center gap-2">
                            <i className="fa-solid fa-user-plus text-sm"></i> Tambah Siswa Baru
                        </Link>
                    </div>
                </div>
                <i className="fa-solid fa-user-group absolute -right-4 -bottom-4 text-9xl text-white/10"></i>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 no-print">
                <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Filter Kelas</label>
                        <select value={filterKelas} onChange={e => setFilterKelas(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all">
                            <option value="">SEMUA KELAS</option>
                            {kelas_list.map(k => (
                                <option key={k.id} value={k.nama_kelas}>{k.nama_kelas.toUpperCase()}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Filter Kelamin</label>
                        <select value={filterKelamin} onChange={e => setFilterKelamin(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all">
                            <option value="">SEMUA JENIS KELAMIN</option>
                            <option value="1">LAKI-LAKI</option>
                            <option value="2">PEREMPUAN</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Filter Status</label>
                        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all">
                            <option value="">SEMUA STATUS</option>
                            <option value="aktif">AKTIF</option>
                            <option value="tidak aktif">TIDAK AKTIF</option>
                            <option value="skorsing">SKORSING</option>
                        </select>
                    </div>
                    <div>
                        <button type="button" onClick={() => { setFilterKelas(""); setFilterKelamin(""); setFilterStatus(""); }} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-500 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                            <i className="fa-solid fa-rotate-left"></i> Reset Filter
                        </button>
                    </div>
                </form>
            </div>

            {selectedSiswa.length > 0 && (
                <div id="bulkActionBar" className="bg-rose-50 border border-rose-100 rounded-3xl p-4 mb-4 no-print transition-all">
                    <div className="flex items-center justify-between px-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-200">
                                <i className="fa-solid fa-trash-can text-white"></i>
                            </div>
                            <div>
                                <span id="selectedCount" className="text-xs font-black text-rose-600 block leading-tight">{selectedSiswa.length} Data Terpilih</span>
                                <p className="text-[9px] text-rose-400 font-bold uppercase tracking-widest leading-tight">Tindakan massal akan diterapkan pada semua yang dipilih</p>
                            </div>
                        </div>
                        <button type="button" onClick={confirmBulkDelete} className="bg-rose-600 hover:bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95">
                            Hapus Permanen Terpilih
                        </button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mt-6">
                <div className="overflow-x-auto p-4">
                    <table className="min-w-full border-separate border-spacing-0">
                        <thead>
                            <tr className="text-left">
                                <th className="px-6 py-5 bg-slate-50/50 rounded-tl-2xl w-10">
                                    <div className="flex items-center justify-center">
                                        <input type="checkbox" checked={selectAll} onChange={handleSelectAll} className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer" />
                                    </div>
                                </th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Siswa</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">NIS</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Kelas</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Kelamin</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50">Status & QR</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 text-right rounded-tr-2xl">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredSiswa.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="py-20 text-center text-slate-300">
                                        <i className="fa-solid fa-box-open text-6xl mb-4 opacity-20 block"></i>
                                        <p className="font-black text-xs uppercase tracking-widest">Data Tidak Ditemukan</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredSiswa.map(row => (
                                    <tr key={row.id} className="hover:bg-indigo-50/30 transition-all group">
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex items-center justify-center">
                                                <input type="checkbox" checked={selectedSiswa.includes(row.id)} onChange={() => handleSelect(row.id)} className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <div className="flex items-center space-x-4">
                                                <div className="relative">
                                                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(row.nama_siswa)}&background=4f46e5&color=fff&bold=true`}
                                                         className="h-12 w-12 rounded-2xl border-2 border-white shadow-md object-cover bg-white" alt="Profile" />
                                                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${row.status === 'aktif' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                                </div>
                                                <div>
                                                    <div className="text-xs font-black text-slate-800 uppercase tracking-tighter">{row.nama_siswa}</div>
                                                    <div className="text-[10px] text-slate-400 font-bold uppercase">{row.no_wa_ortu || '-'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{row.nis}</span>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <span className="inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm">
                                                {row.nama_kelas || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${row.jk === '1' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                                                <i className={`fa-solid ${row.jk === '1' ? 'fa-mars' : 'fa-venus'} mr-1.5 opacity-70`}></i> {row.jk === '1' ? 'LAKI-LAKI' : 'PEREMPUAN'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap">
                                            {row.skorsing_until && new Date(row.skorsing_until) >= new Date() ? (
                                                <span className="inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-100" title="Diskorsing">
                                                    <i className="fa-solid fa-gavel mr-1.5 opacity-70"></i> SKORSING
                                                </span>
                                            ) : (
                                                <span className={`inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${row.status === 'aktif' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                                                    <i className={`fa-solid ${row.status === 'aktif' ? 'fa-circle-check' : 'fa-circle-xmark'} mr-1.5 opacity-70`}></i> {row.status.toUpperCase()}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 whitespace-nowrap text-right text-xs font-medium">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => handleAction('Cetak ID Card', row.nama_siswa)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm" title="Cetak ID Card"><i className="fa-solid fa-id-card"></i></button>
                                                <button onClick={() => handleAction('Edit Data', row.nama_siswa)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm" title="Edit Data"><i className="fa-solid fa-pen"></i></button>
                                                <button onClick={() => handleAction('Download QR Code', row.nama_siswa)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white transition-all shadow-sm" title="Download QR"><i className="fa-solid fa-qrcode"></i></button>
                                                <button onClick={() => handleDelete(row.id, row.nama_siswa)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm" title="Hapus"><i className="fa-solid fa-trash-can"></i></button>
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
