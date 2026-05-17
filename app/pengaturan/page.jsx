"use client";
import React from 'react';

export default function Pengaturan() {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden flex justify-between items-center">
        <div className="relative z-10">
          <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase text-white">PENGATURAN SISTEM</h2>
          <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest">KONFIGURASI IDENTITAS, INTEGRASI & KENDALI SEKOLAH</p>
        </div>
        <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/20 backdrop-blur-sm">
           <i className="fa-solid fa-gears text-3xl text-white"></i>
        </div>
        <i className="fa-solid fa-cogs absolute -right-10 -bottom-10 text-9xl text-white/10"></i>
      </div>

      {/* Identitas & Branding */}
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="flex justify-between items-start mb-8">
            <div>
               <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-3 text-slate-800">
                  <i className="fa-solid fa-building-columns text-indigo-600"></i> IDENTITAS & BRANDING APLIKASI
               </h3>
               <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1 ml-7">PERSONALISASI NAMA & ATRIBUT SEKOLAH</p>
            </div>
            <button className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-100 transition-colors">
               <i className="fa-solid fa-palette"></i>
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           {/* Left Form */}
           <div className="lg:col-span-7 space-y-6">
              <div>
                 <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NAMA SEKOLAH / INSTANSI</label>
                 <div className="relative">
                    <i className="fa-solid fa-school absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500"></i>
                    <input type="text" defaultValue="SMKN 4 TAKALAR" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-xs font-black text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" />
                 </div>
              </div>

              <div>
                 <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">DINAS TERKAIT (KOP SURAT)</label>
                 <div className="relative">
                    <i className="fa-solid fa-building absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500"></i>
                    <input type="text" defaultValue="DINAS PENDIDIKAN PROV. SULAWESI SELATAN" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-xs font-black text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" />
                 </div>
              </div>

              <div>
                 <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">ALAMAT SEKOLAH</label>
                 <div className="relative">
                    <i className="fa-solid fa-location-dot absolute left-4 top-6 text-indigo-500"></i>
                    <textarea rows="3" defaultValue="JL Pendidikan, No. 6 A, Galesong Utara, Takalar, Bontolebang, Makassar, Kabupaten Takalar, Sulawesi Selatan 92255" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-4 text-xs font-black text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner leading-relaxed"></textarea>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                 <div className="flex-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NAMA KEPALA SEKOLAH</label>
                    <input type="text" defaultValue="Alauddin, S.Pd., M.Si." className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 text-xs font-black text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" />
                 </div>
                 <div className="flex-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NIP KEPALA SEKOLAH</label>
                    <input type="text" defaultValue="196908242005021001" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-4 text-xs font-black text-slate-700 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner" />
                 </div>
              </div>
           </div>

           {/* Right Uploads */}
           <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 relative flex flex-col items-center justify-center min-h-[250px]">
                 <i className="fa-solid fa-camera absolute right-4 top-4 text-3xl text-indigo-100"></i>
                 <h4 className="text-[9px] font-black text-indigo-600 uppercase tracking-widest mb-6">LOGO SEKOLAH (PNG/JPG)</h4>
                 
                 <div className="w-40 h-40 border-2 border-dashed border-indigo-200 rounded-3xl bg-white p-4 flex items-center justify-center cursor-pointer hover:border-indigo-500 hover:shadow-lg transition-all group">
                    <img src="/tutwuri.png" alt="Logo" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" onError={(e) => { e.target.onerror = null; e.target.src = "https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg" }} />
                 </div>
                 
                 <div className="text-center mt-6">
                    <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">FORMAT: <span className="text-indigo-600 font-black">PNG TRANSPARAN</span> / 1:1 ASPECT RATIO.<br/>MAKSIMAL: 2MB.</p>
                 </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 relative flex flex-col items-center justify-center">
                 <h4 className="text-[9px] font-black text-indigo-600 uppercase tracking-widest mb-4">TANDA TANGAN KEPSEK</h4>
                 <div className="w-full h-24 border-2 border-dashed border-indigo-200 rounded-2xl bg-white flex items-center justify-center cursor-pointer hover:border-indigo-500 transition-all p-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg" alt="Signature" className="max-h-full opacity-80" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
