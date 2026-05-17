"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Scanner() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#00b4db] overflow-y-auto p-4 md:p-8">
      {/* Toast Notification */}
      <div className="fixed top-8 right-8 bg-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-fade-in z-[110]">
         <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-500 flex items-center justify-center text-lg border-2 border-emerald-500">
            <i className="fa-solid fa-check"></i>
         </div>
         <span className="text-sm font-bold text-slate-700">Berhasil Absen Pulang!</span>
      </div>

      <div className="bg-white rounded-3xl w-full max-w-5xl mx-auto mt-4 md:mt-12 mb-12 shadow-2xl overflow-hidden flex flex-col relative border border-slate-100">
         {/* Scanner Header */}
         <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            
            <div className="flex items-center gap-4">
               <img src="/tutwuri.png" alt="Logo" className="w-14 h-14 object-contain bg-slate-50 p-2 rounded-full border border-slate-200" onError={(e) => { e.target.onerror = null; e.target.src = "https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg" }} />
               <div>
                  <h1 className="text-lg font-black text-slate-800 uppercase tracking-tighter leading-none">SMKN 4 TAKALAR</h1>
                  <p className="text-sm font-bold text-blue-500">E-Absensi Digital</p>
               </div>
            </div>

            <div className="text-center">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">SISTEM ABSENSI DIGITAL</p>
               <h2 className="text-5xl font-black text-blue-500 tracking-tighter leading-none mb-2 font-mono">{formatTime(currentTime)}</h2>
               <p className="text-sm font-bold text-slate-500">{formatDate(currentTime)}</p>
            </div>

            <div className="flex flex-col gap-3 items-end">
               <div className="flex gap-2">
                  <Link href="/" className="bg-slate-500 text-white hover:bg-slate-600 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-slate-500/30 flex items-center gap-2">
                     <i className="fa-solid fa-gauge"></i> Dashboard
                  </Link>
                  <button className="bg-rose-500 text-white hover:bg-rose-600 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-rose-500/30 flex items-center gap-2">
                     <i className="fa-solid fa-power-off"></i>
                  </button>
               </div>
               <div className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-inner">
                  <i className="fa-solid fa-robot"></i> Mode: Cerdas (Otomatis)
               </div>
            </div>
         </div>

         {/* Scanner Body */}
         <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Col: Camera & RFID */}
            <div className="lg:col-span-7 flex flex-col gap-6">
               <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-6 bg-blue-500 rounded-full flex items-center p-1 cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full translate-x-4"></div>
                     </div>
                     <span className="text-sm font-bold text-slate-700">Kamera Aktif</span>
                  </div>
                  <select className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs font-bold text-slate-600 focus:outline-none">
                     <option>Cari Kamera...</option>
                  </select>
               </div>

               <div className="w-full aspect-video bg-black rounded-2xl flex items-center justify-center relative overflow-hidden shadow-inner border-4 border-slate-800">
                  <button className="bg-blue-500 text-white px-6 py-2 rounded-lg text-xs font-bold hover:bg-blue-600 transition-colors">
                     Request Camera Permissions
                  </button>
               </div>

               <div className="flex flex-col items-center gap-4 mt-2">
                  <div className="bg-emerald-500 text-white px-6 py-2 rounded-full text-xs font-black tracking-widest flex items-center gap-2 shadow-lg shadow-emerald-500/30">
                     <i className="fa-solid fa-usb"></i> RFID Reader: Siap
                  </div>
                  <div className="relative w-full max-w-md">
                     <i className="fa-regular fa-keyboard absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg"></i>
                     <input type="text" placeholder="Tempel kartu RFID di sini..." className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-center placeholder:text-slate-400 shadow-inner" autoFocus />
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold">Pastikan list di atas berwarna <span className="text-emerald-500 font-black">Hijau</span> saat memindai kartu.</p>
               </div>
            </div>

            {/* Right Col: Info & Result */}
            <div className="lg:col-span-5 flex flex-col gap-6">
               
               <div className="bg-emerald-500 rounded-2xl p-6 text-white shadow-xl shadow-emerald-500/20 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4 text-[11px] font-black uppercase tracking-widest">
                     <i className="fa-regular fa-clock"></i> Masuk Sekolah: Senin s/d Jum'at
                  </div>
                  <div className="flex justify-center divide-x divide-emerald-400/50">
                     <div className="px-6 flex flex-col items-center">
                        <i className="fa-solid fa-arrow-right-to-bracket text-2xl mb-1"></i>
                        <span className="text-[10px] font-black uppercase tracking-widest mb-1">Masuk</span>
                        <span className="text-2xl font-black">08:00</span>
                     </div>
                     <div className="px-6 flex flex-col items-center">
                        <i className="fa-solid fa-person-walking-arrow-right text-2xl mb-1"></i>
                        <span className="text-[10px] font-black uppercase tracking-widest mb-1">Keluar</span>
                        <span className="text-2xl font-black">15:30</span>
                     </div>
                  </div>
               </div>

               <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                  <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                     <i className="fa-solid fa-circle-info"></i> Petunjuk
                  </h4>
                  <ul className="text-[11px] font-bold text-blue-800/70 space-y-2 list-disc list-inside">
                     <li>Arahkan QR Code ke kamera (jarak 10-20cm).</li>
                     <li>Atau tempelkan kartu pada alat RFID Reader.</li>
                     <li>Data otomatis muncul di hasil absensi.</li>
                  </ul>
               </div>

               <div>
                  <h4 className="text-sm font-black text-slate-800 mb-4">Hasil Pindai Absensi</h4>
                  <div className="border border-slate-200 rounded-2xl p-6 flex flex-col items-center relative overflow-hidden shadow-lg shadow-slate-200/50">
                     <div className="absolute top-0 inset-x-0 h-1 bg-indigo-600"></div>
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">ABSENSI DIPROSES</p>
                     
                     <div className="w-20 h-20 bg-rose-600 rounded-full border-4 border-white shadow-md overflow-hidden mb-4">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Fahrisal" alt="Siswa" className="w-full h-full object-cover scale-125 translate-y-2" />
                     </div>
                     
                     <h3 className="text-xl font-black text-slate-800 tracking-tighter mb-6">Fahrisal Basri</h3>
                     
                     <div className="w-full flex justify-between px-4 mb-6 border-b border-slate-100 pb-6">
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">JAM MASUK</p>
                           <p className="text-lg font-black text-slate-700">19:17:21</p>
                        </div>
                        <div className="text-center">
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">JAM PULANG</p>
                           <p className="text-lg font-black text-slate-700">19:20:05</p>
                        </div>
                     </div>
                     
                     <div className="w-full flex justify-between items-center px-4">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">STATUS</p>
                        <span className="bg-emerald-100 text-emerald-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Tepat Waktu</span>
                     </div>
                  </div>
               </div>
               
            </div>
         </div>
      </div>
    </div>
  );
}
