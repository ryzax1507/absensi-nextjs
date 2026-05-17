"use client";
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { mockLogAktivitas, mockDashboardStats as dashboardStats } from '@/data/mockDB';

export default function Dashboard() {
  const chartRef = useRef(null);

  useEffect(() => {
    // Only load chart if we have the canvas
    if (chartRef.current) {
        import('chart.js/auto').then(({ default: Chart }) => {
            Chart.defaults.color = '#94a3b8'; // slate-400
            Chart.defaults.font.family = "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif";

            const commonOptions = {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b', // slate-800
                        titleColor: '#f8fafc', // slate-50
                        bodyColor: '#e2e8f0', // slate-200
                        borderColor: '#334155', // slate-700
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        titleFont: { size: 13, weight: 'bold' },
                        bodyFont: { size: 14 },
                        callbacks: {
                            label: function(context) { return context.parsed.y + ' Trk. Kehadiran'; }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { color: '#64748b' } // slate-500
                    },
                    y: {
                        grid: {
                            color: '#334155',
                            drawBorder: false,
                            borderDash: [5, 5]
                        },
                        ticks: { color: '#64748b' },
                        beginAtZero: true
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                }
            };

            const labels = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
            const dataKehadiranSiswa = [10, 20, 15, 25, 30, 20, 5];

            const ctxSiswa = chartRef.current.getContext('2d');
            const myChart = new Chart(ctxSiswa, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Absensi Siswa',
                        data: dataKehadiranSiswa,
                        borderColor: '#6366f1', // indigo-500
                        backgroundColor: '#6366f1',
                        borderWidth: 3,
                        tension: 0.4,
                        pointBackgroundColor: '#1e293b', // slate-800
                        pointBorderColor: '#6366f1',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        fill: false
                    }]
                },
                options: {
                    ...commonOptions,
                    scales: {
                        ...commonOptions.scales,
                        y: {
                            ...commonOptions.scales.y,
                            suggestedMax: 40,
                        }
                    }
                }
            });

            return () => {
                myChart.destroy();
            }
        });
    }
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 no-print">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-3xl p-6 shadow-xl shadow-indigo-200 border border-white/20 hover:shadow-indigo-300 transition-all group">
              <div className="flex items-center justify-between">
                  <div>
                      <p className="text-[10px] font-black text-white-force uppercase tracking-widest mb-1 opacity-80 text-white">Total Siswa Aktif</p>
                      <h3 className="text-3xl font-black text-white-force text-white">{dashboardStats.totalSiswaAktif}</h3>
                  </div>
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white-force group-hover:bg-white group-hover:text-indigo-600 transition-all duration-300 border border-white/30 text-white">
                      <i className="fa-solid fa-user-graduate text-xl"></i>
                  </div>
              </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-6 shadow-xl shadow-emerald-200 border border-white/20 hover:shadow-emerald-300 transition-all group">
              <div className="flex items-center justify-between">
                  <div>
                      <p className="text-[10px] font-black text-white-force uppercase tracking-widest mb-1 opacity-80 text-white">Hadir Hari Ini</p>
                      <h3 className="text-3xl font-black text-white-force text-white">{dashboardStats.hadirHariIni}</h3>
                  </div>
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white-force group-hover:bg-white group-hover:text-emerald-600 transition-all duration-300 border border-white/30 text-white">
                      <i className="fa-solid fa-calendar-check text-xl text-white-force"></i>
                  </div>
              </div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-3xl p-6 shadow-xl shadow-amber-200 border border-white/20 hover:shadow-amber-300 transition-all group">
              <div className="flex items-center justify-between">
                  <div>
                      <p className="text-[10px] font-black text-white-force uppercase tracking-widest mb-1 opacity-80 text-white">Terlambat</p>
                      <h3 className="text-3xl font-black text-white-force text-white">{dashboardStats.terlambat}</h3>
                  </div>
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white-force group-hover:bg-white group-hover:text-amber-600 transition-all duration-300 border border-white/30 text-white">
                      <i className="fa-solid fa-clock text-xl text-white-force"></i>
                  </div>
              </div>
          </div>

          <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-3xl p-6 shadow-xl shadow-sky-200 border border-white/20 hover:shadow-sky-300 transition-all group">
              <div className="flex items-center justify-between">
                  <div>
                      <p className="text-[10px] font-black text-white-force uppercase tracking-widest mb-1 opacity-80 text-white">Total Kelas</p>
                      <h3 className="text-3xl font-black text-white-force text-white">{dashboardStats.totalKelas}</h3>
                  </div>
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white-force group-hover:bg-white group-hover:text-sky-600 transition-all duration-300 border border-white/30 text-white">
                      <i className="fa-solid fa-school-flag text-xl"></i>
                  </div>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center">
                      <i className="fa-solid fa-bolt-lightning mr-2 text-indigo-600"></i> Log Aktivitas Terbaru
                  </h3>
                  <Link href="/riwayat" className="text-[10px] uppercase font-black text-indigo-600 hover:text-indigo-800 tracking-widest">Detail &rarr;</Link>
              </div>
              <div className="flex-1 overflow-y-auto max-h-[400px]">
                  <ul className="divide-y divide-slate-50">
                      {mockLogAktivitas.map((log) => (
                          <li key={log.id} className="p-5 hover:bg-slate-50 transition-all flex items-center justify-between group">
                              <div className="flex items-center space-x-4">
                                  <div className="relative">
                                      <img className="w-11 h-11 rounded-2xl border-2 border-white shadow-md bg-white p-0.5 object-cover" src={`https://ui-avatars.com/api/?name=${encodeURIComponent(log.nama_siswa)}&background=4f46e5&color=fff&bold=true`} alt="Avatar" />
                                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${log.bgStatus}`}></div>
                                  </div>
                                  <div>
                                      <p className="text-xs font-black text-slate-800 uppercase tracking-tighter">{log.nama_siswa}</p>
                                      <p className="text-[9px] text-slate-400 font-bold uppercase">{log.kelas}</p>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <span className={`inline-flex px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${log.bgBadge} ${log.textBadge} border ${log.borderBadge}`}>
                                      {log.status}
                                  </span>
                                  <p className="text-[10px] text-slate-400 font-mono mt-1 font-bold italic">{log.waktu}</p>
                              </div>
                          </li>
                      ))}
                  </ul>
              </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl border border-white/10 shadow-lg p-8 flex flex-col justify-between relative overflow-hidden group">
              <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-8 shadow-inner border border-white/20 group-hover:rotate-12 transition-transform duration-500">
                      <i className="fa-solid fa-calendar-check text-2xl text-white-force text-white"></i>
                  </div>
                  <h4 className="text-white-force font-black text-2xl mb-2 tracking-tighter uppercase text-white">20 MARCH 2026</h4>
                  <p className="text-white-force opacity-70 text-sm font-medium text-white">Sistem absensi berjalan sesuai jadwal yang telah dikonfigurasi.</p>
              </div>
              
              <div className="mt-8 relative z-10">
                  <Link href="/jadwal" className="w-full block text-center bg-white text-indigo-900 hover:bg-indigo-50 font-black py-4 px-6 rounded-2xl transition-all shadow-xl shadow-indigo-950/20 uppercase text-xs tracking-widest active:scale-95">
                      <i className="fa-solid fa-sliders mr-2"></i> Pengaturan Jadwal
                  </Link>
              </div>
              
              <i className="fa-solid fa-clock absolute -right-8 -bottom-8 text-white/5 text-[140px] rotate-12"></i>
          </div>
      </div>

      <div className="mt-8 no-print">
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-50">
                  <h2 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em] flex items-center">
                      <i className="fa-solid fa-chart-line mr-2 text-indigo-600"></i> Statistik Kehadiran (7 Hari)
                  </h2>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black tracking-widest uppercase rounded-full border border-emerald-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span> Live System
                  </span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-white rounded-3xl p-6 text-center shadow-xl shadow-slate-200/50 border border-slate-50 group hover:scale-[1.02] transition-all duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm">
                          <i className="fa-solid fa-user-check text-xl"></i>
                      </div>
                      <h4 className="text-slate-800 font-black text-3xl mb-1 tracking-tighter">{dashboardStats.hadirHariIni}</h4>
                      <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">SISWA HADIR</p>
                  </div>
                  
                  <div className="bg-white rounded-3xl p-6 text-center shadow-xl shadow-slate-200/50 border border-slate-50 group hover:scale-[1.02] transition-all duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3 group-hover:bg-rose-600 group-hover:text-white transition-all shadow-sm">
                          <i className="fa-solid fa-notes-medical text-xl"></i>
                      </div>
                      <h4 className="text-slate-800 font-black text-3xl mb-1 tracking-tighter">{dashboardStats.siswaSakit}</h4>
                      <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">SISWA SAKIT</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 text-center shadow-xl shadow-slate-200/50 border border-slate-50 group hover:scale-[1.02] transition-all duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto mb-3 group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm">
                          <i className="fa-solid fa-envelope-open text-xl"></i>
                      </div>
                      <h4 className="text-slate-800 font-black text-3xl mb-1 tracking-tighter">{dashboardStats.siswaIzin}</h4>
                      <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">SISWA IZIN</p>
                  </div>

                  <div className="bg-white rounded-3xl p-6 text-center shadow-xl shadow-slate-200/50 border border-slate-50 group hover:scale-[1.02] transition-all duration-300">
                      <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3 group-hover:bg-red-600 group-hover:text-white transition-all shadow-sm">
                          <i className="fa-solid fa-user-slash text-xl"></i>
                      </div>
                      <h4 className="text-slate-800 font-black text-3xl mb-1 tracking-tighter">{dashboardStats.tanpaKet}</h4>
                      <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">TANPA KET. (ALPA)</p>
                  </div>
              </div>

              <div className="relative flex-1 w-full min-h-[300px]">
                  <canvas ref={chartRef}></canvas>
              </div>
          </div>
      </div>
    </>
  );
}
