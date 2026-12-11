import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 0;

export default async function ManageDashboardPage() {
  const supabase = await createClient();

  const [
    { count: projectCount },
    { count: certCount },
    { count: expCount },
    { count: skillCount },
    { data: profile },
  ] = await Promise.all([
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('certificates').select('*', { count: 'exact', head: true }),
    supabase.from('experiences').select('*', { count: 'exact', head: true }),
    supabase.from('skills').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*').maybeSingle(),
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Dashboard */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-[11px] font-semibold tracking-wider text-cyan-400 uppercase mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Content Management System
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Admin Dashboard</h1>
            <p className="text-sm text-slate-400 mt-1">
              Kelola entitas portofolio, sertifikat, proyek, linimasa pengalaman, dan profil Anda.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 text-slate-200 transition duration-200"
          >
            Lihat Web Publik ↗
          </Link>
        </header>

        {/* Ringkasan Data */}
        <section>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Proyek</span>
              <div className="text-3xl font-bold text-white mt-2">{projectCount ?? 0}</div>
            </div>

            <div className="p-5 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Sertifikat</span>
              <div className="text-3xl font-bold text-white mt-2">{certCount ?? 0}</div>
            </div>

            <div className="p-5 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pengalaman & Riset</span>
              <div className="text-3xl font-bold text-white mt-2">{expCount ?? 0}</div>
            </div>

            <div className="p-5 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Keahlian (Skills)</span>
              <div className="text-3xl font-bold text-white mt-2">{skillCount ?? 0}</div>
            </div>
          </div>
        </section>

        {/* Navigasi Pengelolaan Modul */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">Navigasi Pengelolaan</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Kelola Profil & Tentang Saya */}
            <Link
              href="/manage/profile"
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
                    Kelola Profil
                  </h3>
                  <span className="text-slate-500 group-hover:text-cyan-400 transition">↗</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Perbarui biodata, teks Tentang Saya, headline, dan foto profil.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-xs text-cyan-400 font-medium truncate">
                  {profile?.full_name || 'Belum diisi'}
                </div>
              </div>
            </Link>

            {/* 2. Kelola Proyek */}
            <Link
              href="/manage/projects"
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
                    Kelola Proyek
                  </h3>
                  <span className="text-slate-500 group-hover:text-cyan-400 transition">↗</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Tambah, edit, dan hapus repositori karya unggulan.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-xs text-cyan-400 font-medium">
                  {projectCount ?? 0} proyek
                </div>
              </div>
            </Link>

            {/* 3. Kelola Pengalaman */}
            <Link
              href="/manage/experiences"
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
                    Kelola Pengalaman
                  </h3>
                  <span className="text-slate-500 group-hover:text-cyan-400 transition">↗</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Perbarui linimasa riset, internship, dan riwayat kegiatan teknis.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-xs text-cyan-400 font-medium">
                  {expCount ?? 0} pengalaman
                </div>
              </div>
            </Link>

            {/* 4. Kelola Sertifikat */}
            <Link
              href="/manage/certificates"
              className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
                    Kelola Sertifikat
                  </h3>
                  <span className="text-slate-500 group-hover:text-cyan-400 transition">↗</span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Unggah berkas lisensi dan kelola sertifikasi terakreditasi.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800/60 text-xs text-cyan-400 font-medium">
                  {certCount ?? 0} sertifikat
                </div>
              </div>
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}