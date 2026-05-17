"use client";
import React, { useState } from 'react';
import { mockSiswa } from '@/data/mockDB';

export default function IDCardSiswa() {
  const [selectedKelas, setSelectedKelas] = useState("XII TKJ 2");

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">ID CARD SISWA (DIGITAL)</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">KATALOG KODE QR UNTUK AKSES ABSENSI MANDIRI</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-id-badge text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-address-card absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-6 items-end">
        <div className="w-full md:w-1/2">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">PILIH KELAS</label>
          <div className="relative">
            <select 
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all pl-12 appearance-none"
            >
              <option value="XII TKJ 2">XII TKJ 2</option>
              <option value="XI TKJ 1">XI TKJ 1</option>
            </select>
            <i className="fa-solid fa-layer-group absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500"></i>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex gap-4">
          <button className="w-1/2 bg-slate-800 text-white hover:bg-slate-900 px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2">
            <i className="fa-solid fa-print"></i> CETAK GALERI
          </button>
          <button className="w-1/2 bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/30 active:scale-95 flex items-center justify-center gap-2">
            <i className="fa-solid fa-file-zipper"></i> DOWNLOAD ZIP
          </button>
        </div>
      </div>

      {/* Card Previews */}
      <div className="bg-slate-50 rounded-3xl p-12 shadow-inner border border-slate-200 flex flex-col xl:flex-row items-center justify-start gap-12 overflow-x-auto">
         
         {mockSiswa.filter(s => s.nama_kelas === selectedKelas).map((siswa) => (
         <React.Fragment key={siswa.id}>
           {/* KARTU DEPAN */}
           <div className="w-[450px] h-[280px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-200 flex-shrink-0" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'}}>
              {/* Kop Kartu */}
              <div className="bg-[#0f4c81] text-white p-3 text-center flex flex-col items-center justify-center relative z-10 border-b-4 border-amber-500">
                 <img src="/tutwuri.png" alt="Logo" className="absolute left-4 top-2 w-10 h-10 object-contain bg-white/20 p-1 rounded-full" onError={(e) => { e.target.style.display = 'none' }} />
                 <h4 className="text-[7px] font-bold uppercase tracking-widest leading-tight">DINAS PENDIDIKAN PROV. SULAWESI SELATAN</h4>
                 <h2 className="text-sm font-black uppercase tracking-widest my-0.5">SMKN 4 TAKALAR</h2>
                 <p className="text-[5px] uppercase tracking-wider opacity-80 w-3/4 leading-tight">Jl. Pendidikan, No. 6 A, Galesong Utara, Takalar, Bontolebang, Makassar, Kabupaten Takalar, Sulawesi Selatan 92255</p>
              </div>
              
              <div className="flex-grow p-4 relative flex gap-4">
                 {/* Watermark Logo */}
                 <i className="fa-solid fa-school absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-slate-100/50 pointer-events-none"></i>
                 
                 {/* Pas Foto */}
                 <div className="w-[85px] h-[113px] bg-rose-600 border-2 border-white shadow-md relative z-10 flex-shrink-0 flex items-end justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${siswa.nama_siswa}`} alt="Siswa" className="w-full h-full object-cover scale-125 translate-y-2" />
                 </div>
                 
                 {/* Biodata */}
                 <div className="relative z-10 flex-grow">
                    <h3 className="text-center text-[10px] font-black text-indigo-800 uppercase tracking-widest border-b-2 border-indigo-800 pb-1 mb-2 inline-block relative left-1/2 -translate-x-1/2">KARTU PELAJAR</h3>
                    <table className="text-[8px] font-bold text-slate-800 w-full leading-tight">
                       <tbody>
                          <tr><td className="w-16 py-0.5">NIS/NISN</td><td className="w-2">:</td><td>{siswa.nis} / -</td></tr>
                          <tr><td className="py-0.5">Nama</td><td>:</td><td className="font-black uppercase text-[9px]">{siswa.nama_siswa}</td></tr>
                          <tr><td className="py-0.5">Kelas</td><td>:</td><td>{siswa.nama_kelas}</td></tr>
                          <tr><td className="py-0.5">Jenis Kelamin</td><td>:</td><td>Laki-Laki</td></tr>
                          <tr><td className="py-0.5 align-top">Kontak/Alamat</td><td className="align-top">:</td><td className="align-top">08881234567<br/>Takalar</td></tr>
                       </tbody>
                    </table>
                    
                    {/* TTD Kepsek */}
                    <div className="absolute right-0 bottom-0 text-center flex flex-col items-center">
                       <p className="text-[6px] text-slate-600">Takalar, 20 Mar 2026</p>
                       <p className="text-[7px] font-bold text-slate-800">Kepala Sekolah,</p>
                       <img src={`https://api.dicebear.com/7.x/initials/svg?seed=Alauddin&backgroundColor=transparent&textColor=0f4c81&fontFamily=brush-script-mt`} alt="TTD" className="w-16 h-8 object-contain my-1 opacity-80 mix-blend-multiply" />
                       <p className="text-[7px] font-black underline">Alauddin, S.Pd., M.Si.</p>
                       <p className="text-[6px] text-slate-600">NIP. 196908242005021001</p>
                    </div>
                 </div>
              </div>
              
              {/* Footer Kartu */}
              <div className="bg-[#0f4c81] text-white text-center py-1.5 relative z-10">
                 <p className="text-[8px] font-black uppercase tracking-widest">Berlaku Selama Menjadi Siswa</p>
              </div>
           </div>
  
           {/* KARTU BELAKANG */}
           <div className="w-[450px] h-[280px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-200 flex-shrink-0">
              <div className="bg-[#0f4c81] text-white p-3 text-center border-b-4 border-amber-500">
                 <h3 className="text-xs font-black uppercase tracking-widest">KARTU ABSENSI DIGITAL</h3>
              </div>
              <div className="flex-grow flex flex-col items-center justify-center p-6 relative">
                 {/* Watermark Logo */}
                 <i className="fa-solid fa-qrcode absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-slate-50 pointer-events-none"></i>
                 
                 <div className="bg-white p-2 rounded-xl shadow-md border border-slate-200 relative z-10">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${siswa.nis}`} alt="QR Code" className="w-32 h-32" />
                 </div>
                 <div className="mt-4 text-center relative z-10">
                    <h4 className="text-[10px] font-black text-[#0f4c81] uppercase tracking-widest">KODE PENGGUNA</h4>
                    <p className="text-[6px] font-bold text-slate-500 mt-1 uppercase tracking-wider">Harap tempelkan kode QR ini pada mesin scanner saat datang dan pulang</p>
                 </div>
              </div>
           </div>
         </React.Fragment>
         ))}
         {mockSiswa.filter(s => s.nama_kelas === selectedKelas).length === 0 && (
           <div className="text-slate-400 font-bold uppercase tracking-widest p-12 text-center w-full">Tidak ada siswa di kelas ini.</div>
         )}
      </div>
    </div>
  );
}
