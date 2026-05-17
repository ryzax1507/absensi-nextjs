"use client";
import React from 'react';
import { mockSiswa } from '@/data/mockDB';

export default function CetakQRMassal() {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">PUSAT GENERATE QR CODE</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">MANAJEMEN MASSAL KODE IDENTITAS SISWA DIGITAL</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-qrcode text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-sync absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl p-12 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center">
         
         <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-inner border border-indigo-100">
            <i className="fa-solid fa-rotate"></i>
         </div>
         
         <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter mb-4">PUSAT GENERATE QR CODE</h3>
         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-md mx-auto mb-12">
            SINKRONISASI ULANG ATAU <span className="text-indigo-600">PEMBUATAN MASSAL</span> SELURUH KARTU QR SISWA SECARA OTOMATIS UNTUK MEMASTIKAN VALIDITAS DATA FISIK.
         </p>

         <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl mb-12">
            <div className="flex-1 bg-slate-50 border border-slate-100 rounded-3xl p-6 text-left relative overflow-hidden">
               <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-6">
                  <i className="fa-solid fa-users"></i> STATUS POPULASI
               </div>
               <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-black text-slate-800 tracking-tighter">{mockSiswa.length}</span>
                  <span className="text-xl font-black text-slate-400 tracking-tighter mb-1">/ {mockSiswa.length}</span>
               </div>
               <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest">QR SISWA TERVERIFIKASI</span>
            </div>
            
            <div className="flex-1 bg-slate-50 border border-slate-100 rounded-3xl p-6 text-left relative overflow-hidden">
               <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest mb-6">
                  <i className="fa-solid fa-file-image"></i> FORMAT SISTEM
               </div>
               <div className="text-4xl font-black text-indigo-600 tracking-tighter mb-2">.JPG</div>
               <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">RFID BASE IMAGE FORMAT</p>
            </div>
         </div>

         <button className="bg-emerald-600 text-white hover:bg-emerald-700 px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-emerald-600/30 active:scale-95 flex items-center justify-center gap-3">
            <i className="fa-solid fa-rotate"></i> REGENERASI SELURUH KODE QR
         </button>
      </div>
    </div>
  );
}
