'use client';

import WarpText from '@/components/ui/WarpText';

interface Profile {
  full_name?: string;
  headline?: string;
  short_bio?: string;
  email?: string;
  github_url?: string;
  linkedin_url?: string;
  avatar_url?: string;
}

export function Hero({ profile }: { profile: Profile | null }) {
  // Nama diubah menjadi huruf kapital tanpa line break agar tetap 1 baris
  const displayName = (profile?.full_name ?? 'Andika Muhammad Nur Kholiq').toUpperCase();

  return (
    <section className="relative overflow-hidden py-24 px-6 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 min-h-[75vh]">
      {/* Background Glow Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Bagian Teks & Biodata */}
      <div className="flex-1 w-full text-center md:text-left z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-xs font-semibold tracking-wide text-cyan-400 uppercase mb-4">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          Electrical Engineer
        </div>

        {/* Render Nama 1 Baris Huruf Kapital dengan Efek WarpText */}
        <div className="w-full max-w-2xl h-16 sm:h-20 md:h-24 -ml-1">
          <WarpText
            text={displayName}
            color="#ffffff"
            warpStrength={0.06}
            warpScale={1.5}
            speed={0.5}
            pointerInfluence={0.4}
            pointerStrength={0.35}
            refraction={0.015}
            ripple={true}
            fontSize="clamp(1.5rem, 3.2vw, 2.75rem)"
            fontWeight={900}
            letterSpacing="-0.02em"
            lineHeight={1}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        <p className="mt-4 text-lg sm:text-xl text-slate-300 font-medium">
          {profile?.headline ?? 'Electrical Engineering Student & Machine Learning / Robotics Enthusiast'}
        </p>
        <p className="mt-4 text-slate-400 leading-relaxed max-w-xl text-sm sm:text-base">
          {profile?.short_bio ?? 'Fokus pada perancangan sistem kendali otomasi, visi komputer (AI), serta pengembangan aplikasi full-stack modern terintegrasi CMS.'}
        </p>

        <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="px-5 py-2.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-sm hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20"
            >
              Contact Me
            </a>
          )}
          {profile?.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-medium text-sm transition"
            >
              GitHub
            </a>
          )}
          {profile?.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 font-medium text-sm transition"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>

      {/* Bingkai Foto Profil dengan Border Cahaya Berputar */}
      <div className="relative z-10 flex-shrink-0">
        <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-3xl p-[3px] overflow-hidden flex items-center justify-center shadow-2xl shadow-cyan-950/40">
          <div 
            className="absolute -inset-[100%] animate-[spin_4s_linear_infinite]"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0 340deg, #06b6d4 360deg)',
            }}
          />

          <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-slate-950 p-[2px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600'}
              alt={profile?.full_name ?? 'Profile'}
              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        <div className="absolute -inset-4 bg-cyan-500/15 rounded-3xl blur-2xl -z-10 pointer-events-none" />
      </div>
    </section>
  );
}