"use client";

import Script from 'next/script';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;
    
    if (username === 'admin' && password === 'admin') {
      router.push('/');
    } else {
      alert('Username atau kata sandi salah! Gunakan: admin / admin');
    }
  };

  return (
    <>
      <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <Script id="tailwind-config" strategy="afterInteractive">
        {`
          tailwind.config = {
            theme: {
              extend: {
                animation: {
                  blob: "blob 7s infinite",
                },
                keyframes: {
                  blob: {
                    "0%": { transform: "translate(0px, 0px) scale(1)" },
                    "33%": { transform: "translate(30px, -50px) scale(1.1)" },
                    "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
                    "100%": { transform: "translate(0px, 0px) scale(1)" },
                  }
                }
              }
            }
          }
        `}
      </Script>

      <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4 selection:bg-indigo-500 selection:text-white relative overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '2000ms' }}></div>

        <div className="bg-white/80 backdrop-blur-2xl rounded-[40px] shadow-2xl shadow-indigo-900/10 overflow-hidden max-w-[1000px] w-full border border-white/50 relative z-10 flex flex-col md:flex-row">
            
            {/* Left Side Branding */}
            <div className="w-full md:w-5/12 bg-indigo-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
                
                <div className="relative z-10">
                    <div className="w-20 h-20 bg-white shadow-xl shadow-indigo-900/20 rounded-2xl flex items-center justify-center p-2 mb-8 transform -rotate-3 hover:rotate-0 transition-transform">
                        <div className="text-4xl text-indigo-600 font-bold">🏫</div>
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-black mb-4 tracking-tighter leading-tight uppercase drop-shadow-md">
                        SMKN 4 TAKALAR
                        <br/><span className="text-indigo-200">E-ABSENSI PINTAR</span>
                    </h1>
                    <p className="text-indigo-100 text-sm leading-relaxed font-medium">Platform manajemen kehadiran digital yang cerdas, cepat, dan terintegrasi penuh untuk produktivitas pendidikan.</p>
                </div>
                
                <div className="relative z-10 mt-12 md:mt-0">
                    <div className="flex items-center gap-4">
                        <div className="text-2xl"><i className="fa-brands fa-cloudscale opacity-50"></i></div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
                            Secure Access &bull; v2.0
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side Form */}
            <div className="w-full md:w-7/12 p-8 md:p-14 relative flex flex-col justify-center">
                <div className="mb-10 text-center md:text-left">
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Selamat Datang Kembali</h2>
                    <p className="text-slate-500 text-sm mt-1 font-medium">Silakan otentikasi identitas Anda untuk melanjutkan.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1" htmlFor="username">Username Identitas</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                <i className="fa-solid fa-user-shield"></i>
                            </div>
                            <input className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm" 
                                   id="username" name="username" type="text" defaultValue="admin" placeholder="Masukkan ID pengguna" required autoComplete="off" />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1" htmlFor="password">Kata Sandi (Password)</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
                                <i className="fa-solid fa-lock"></i>
                            </div>
                            <input className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-2xl pl-12 pr-12 py-4 text-sm font-bold focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm font-mono tracking-widest" 
                                   id="password" name="password" type="password" defaultValue="admin" placeholder="••••••••" required />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-black py-4 px-6 rounded-2xl text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/30 hover:shadow-slate-900/30 transition-all duration-300 ease-in-out transform active:scale-95 flex items-center justify-center gap-3 group" type="submit">
                            <span>Otentikasi Sistem</span>
                            <i className="fa-solid fa-arrow-right-to-bracket group-hover:translate-x-1 transition-transform"></i>
                        </button>
                    </div>
                </form>
                
                <div className="mt-10 text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">&copy; {new Date().getFullYear()} SMKN 4 TAKALAR. All rights reserved.</p>
                </div>
            </div>
        </div>
      </div>
    </>
  );
}
