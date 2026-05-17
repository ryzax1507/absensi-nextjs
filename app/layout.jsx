"use client";

import './globals.css';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login';

  return (
    <html lang="id">
      <head>
        <title>Sistem Absensi Next.js</title>
        <meta name="description" content="Aplikasi Absensi Modern menggunakan Next.js" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={isAuthPage ? "" : "bg-slate-50 text-slate-900 antialiased h-screen flex overflow-hidden selection:bg-indigo-500 selection:text-white"}>
        {isAuthPage ? (
          children
        ) : (
          <>
            {/* Mobile Overlay (logic can be implemented later) */}
            <div id="mobile-overlay" className="hidden fixed inset-0 bg-slate-900/50 z-[50] backdrop-blur-sm transition-opacity duration-300"></div>
            
            <Sidebar />
            
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
              <Navbar />
              <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-100/50 p-6">
                {children}
              </main>
            </div>
          </>
        )}
      </body>
    </html>
  );
}
