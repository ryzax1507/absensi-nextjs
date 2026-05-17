import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  
  // Note: Since this is layout code, handling exact root path vs nested paths
  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <aside className="bg-white border-r border-slate-200 w-64 flex-shrink-0 flex flex-col transition-all duration-300 shadow-sm z-[60] fixed md:relative h-full -translate-x-full md:translate-x-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-100 bg-slate-50/80 backdrop-blur-sm sticky top-0 z-10">
            <div className="h-10 w-10 mr-3 shadow-sm rounded-lg bg-white p-1 flex items-center justify-center text-indigo-600 text-xl font-bold border border-slate-100">
              <img src="https://ui-avatars.com/api/?name=SMKN&background=fff&color=4f46e5&bold=true" className="w-full h-full object-contain" alt="Logo" />
            </div>
            <span className="font-black text-sm text-slate-800 tracking-tighter leading-none uppercase">
                <span className="text-indigo-600 block text-[10px] font-bold tracking-[0.2em]">SISTEM</span>
                SMKN 4 TAKALAR
            </span>
        </div>

        <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
            <nav className="space-y-1.5 px-4">
                
                <div className="pb-2">
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Utama</p>
                    <Link href="/" data-tooltip="Dashboard" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-house-chimney w-6 text-center ${isActive('/') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Dashboard</span>
                    </Link>
                </div>

                <div className="pt-4 pb-2">
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Data Master</p>
                    
                    <Link href="/siswa" data-tooltip="Data Siswa" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/siswa') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-user-group w-6 text-center ${isActive('/siswa') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Data Siswa</span>
                    </Link>

                    <Link href="/kelas" data-tooltip="Kelas" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/kelas') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-graduation-cap w-6 text-center ${isActive('/kelas') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Kelas</span>
                    </Link>

                    <Link href="/guru" data-tooltip="Data Guru" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/guru') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-chalkboard-user w-6 text-center ${isActive('/guru') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Data Guru</span>
                    </Link>

                    <Link href="/petugas" data-tooltip="Admin / Petugas" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/petugas') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-user-shield w-6 text-center ${isActive('/petugas') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Admin / Petugas</span>
                    </Link>
                </div>

                <div className="pt-4 pb-2">
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Absensi</p>

                    <Link href="/riwayat" data-tooltip="Riwayat" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/riwayat') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-clock-rotate-left w-6 text-center ${isActive('/riwayat') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Riwayat</span>
                    </Link>

                    <Link href="/absen-siswa" data-tooltip="Input Manual" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/absen-siswa') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-clipboard-check w-6 text-center ${isActive('/absen-siswa') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Input Manual</span>
                    </Link>

                    <Link href="/kehadiran" data-tooltip="Manajemen" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/kehadiran') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-file-invoice w-6 text-center ${isActive('/kehadiran') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Manajemen</span>
                    </Link>

                    <Link href="/rekapitulasi" data-tooltip="Rekapitulasi" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/rekapitulasi') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-chart-column w-6 text-center ${isActive('/rekapitulasi') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Rekapitulasi</span>
                    </Link>
                    
                    <Link href="/laporan" data-tooltip="Generate Laporan" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/laporan') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-file-pdf w-6 text-center ${isActive('/laporan') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Generate Laporan</span>
                    </Link>
                </div>

                <div className="pt-4 pb-2">
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Alat</p>

                    <Link href="/generate" data-tooltip="Cetak QR Massal" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/generate') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-qrcode w-6 text-center ${isActive('/generate') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Cetak QR Massal</span>
                    </Link>

                    <Link href="/qr-siswa" data-tooltip="ID Card Siswa" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/qr-siswa') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-id-card w-6 text-center ${isActive('/qr-siswa') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">ID Card Siswa</span>
                    </Link>
                </div>

                <div className="pt-4 pb-2">
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Sistem</p>
                    <Link href="/pengaturan" data-tooltip="Pengaturan" className={`flex items-center px-4 py-3 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl transition-all group ${isActive('/pengaturan') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold active-link' : 'text-slate-600'}`}>
                        <i className={`fa-solid fa-gears w-6 text-center ${isActive('/pengaturan') ? 'text-white' : 'text-indigo-500/70 group-hover:text-indigo-600'}`}></i>
                        <span className="text-xs uppercase tracking-widest font-black">Pengaturan</span>
                    </Link>
                </div>
            </nav>
        </div>
        
        <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <Link href="/login" data-tooltip="Logout" className="flex w-full items-center justify-center gap-3 px-4 py-3 text-white bg-rose-500 hover:bg-rose-600 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest shadow-lg shadow-rose-200">
                <i className="fa-solid fa-power-off"></i> Logout Sesi
            </Link>
        </div>
    </aside>
  );
}
