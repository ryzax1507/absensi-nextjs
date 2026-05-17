"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  
  const getPageTitle = () => {
    switch(pathname) {
      case '/': return 'DASHBOARD STATISTIK';
      case '/siswa': return 'DATA SISWA';
      case '/kelas': return 'DATA KELAS & JURUSAN';
      case '/guru': return 'DATA GURU';
      case '/jadwal': return 'PENGATURAN JADWAL SEKOLAH';
      default: return 'DASHBOARD STATISTIK';
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm transition-all">
        <div className="flex items-center gap-4">
            <button id="sidebarToggle" className="w-10 h-10 bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 rounded-xl flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 active:scale-95 shadow-sm border border-slate-100">
                <i className="fa-solid fa-bars-staggered"></i>
            </button>

            <h2 className="text-xl font-black text-slate-800 tracking-tighter uppercase flex items-center gap-3">
                <span className="w-2 h-8 bg-indigo-600 rounded-full"></span>
                {getPageTitle()}
            </h2>
        </div>

        <div className="flex items-center space-x-8">
            <Link href="/scan" target="_blank" className="hidden lg:flex items-center gap-2.5 px-6 py-2.5 bg-indigo-600 hover:bg-slate-900 text-white rounded-2xl shadow-xl shadow-indigo-100 transition-all font-black text-[10px] uppercase tracking-widest active:scale-95">
                <i className="fa-solid fa-camera-retro text-sm"></i> Buka Scanner Digital
            </Link>

            <div className="hidden sm:block h-6 w-px bg-slate-200"></div>

            <div className="flex items-center space-x-4">
                <div className="text-right hidden sm:block">
                    <p className="text-[11px] font-black text-slate-800 uppercase tracking-tighter leading-none mb-1">SUPERADMIN</p>
                    <div className="flex justify-end">
                        <span className="text-[8px] text-indigo-600 font-black uppercase bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 flex items-center gap-1">
                            <i className="fa-solid fa-shield-check text-[10px]"></i>
                            SUPERADMIN
                        </span>
                    </div>
                </div>
                
                <div className="relative group">
                    <img className="h-10 w-10 rounded-2xl border-2 border-white ring-4 ring-slate-50 group-hover:ring-indigo-100 transition-all object-cover shadow-md bg-white cursor-pointer" 
                         src="https://ui-avatars.com/api/?name=SU&background=4f46e5&color=fff&bold=true&rounded=false" alt="Avatar" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                </div>
            </div>
        </div>
    </header>
  );
}
