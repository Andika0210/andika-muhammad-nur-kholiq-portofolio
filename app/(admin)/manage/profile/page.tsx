import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { ProfileForm } from './ProfileForm';
import { AboutGalleryManager } from './AboutGalleryManager';

export const revalidate = 0;

export default async function ManageProfilePage() {
  const supabase = await createClient();

  const [{ data: profile }, { data: galleryItems }] = await Promise.all([
    supabase.from('profiles').select('*').maybeSingle(),
    supabase.from('about_gallery').select('*').order('sort_order', { ascending: true }),
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 selection:bg-cyan-500/30">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/manage" className="hover:text-cyan-400 transition">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-cyan-400">Profile & About</span>
            </div>
            <h1 className="text-3xl font-bold text-white mt-2">Kelola Profil & Galeri Tentang Saya</h1>
          </div>

          <Link
            href="/manage"
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-200 transition"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>

        {/* Kontainer Form Profil & Manajer Galeri */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 space-y-10">
          <ProfileForm initialProfile={profile} />
          <AboutGalleryManager initialItems={galleryItems || []} />
        </div>
      </div>
    </div>
  );
}