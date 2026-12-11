'use client';

import AccordionGallery from '@/components/ui/AccordionGallery';
import { AnimatedHeading, StaggerContainer } from '@/components/ui/ScrollReveal';

interface Profile {
  full_name?: string;
  headline?: string;
  about_me?: string;
  short_bio?: string;
  avatar_url?: string;
  focus_1_label?: string;
  focus_1_value?: string;
  focus_2_label?: string;
  focus_2_value?: string;
  focus_3_label?: string;
  focus_3_value?: string;
}

interface GalleryItem {
  id: string;
  image_url: string;
  title: string;
}

export function AboutSection({
  profile,
  gallery,
}: {
  profile: Profile | null;
  gallery?: GalleryItem[];
}) {
  const items =
    gallery && gallery.length > 0
      ? gallery.map((item) => ({
          image: item.image_url,
          label: item.title,
          alt: item.title,
          link: '#',
        }))
      : [
          {
            image:
              profile?.avatar_url ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800',
            label: 'Portrait & Profile',
            alt: 'Foto Profil',
            link: '#',
          },
        ];

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto border-t border-slate-900/80">
      <StaggerContainer className="space-y-12" staggerDelay={0.15}>
        {/* 1. Galeri Accordion */}
        <div className="stagger-item relative w-full">
          <div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-3xl -z-10 pointer-events-none" />

          <AccordionGallery
            items={items}
            defaultIndex={0}
            expandRatio={0.45}
            parallax={0}
            tilt={4}
            trigger="hover"
            height={440}
            gap={12}
            radius={20}
            accentColor="#06b6d4"
            overlayColor="#020617"
            grayscale={false}
          />
        </div>

        {/* 2. Judul & Header Biografi */}
        <div className="space-y-6">
          <div>
            <div className="stagger-item inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Brief Biography
            </div>

            <AnimatedHeading
              text="About Me"
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            />

            <p className="stagger-item text-cyan-400 font-semibold text-sm sm:text-base mt-1.5 tracking-wide">
              {profile?.headline ?? 'Electrical Engineer | AI & Computer Vision Researcher | Ex-BRIN | Org Leader |'}
            </p>
          </div>

          {/* 3. Kotak Latar Belakang Gelap dengan Teks Putih Terang */}
          <div className="stagger-item relative rounded-2xl border border-slate-800 bg-slate-900/85 backdrop-blur-md p-6 sm:p-8 shadow-2xl shadow-black/40 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

            <div className="text-white text-sm sm:text-base leading-relaxed space-y-4 font-normal tracking-wide">
              {profile?.about_me ? (
                profile.about_me.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-white whitespace-pre-line leading-relaxed">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="text-white">Belum ada deskripsi profil.</p>
              )}
            </div>
          </div>

          {/* 4. Kartu Sorotan / Fokus Dinamis Masuk Satu per Satu */}
          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80"
            staggerDelay={0.12}
          >
            <div className="stagger-item p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm">
              <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">
                {profile?.focus_1_label || 'Fokus Rekayasa'}
              </span>
              <span className="text-sm font-bold text-white mt-1 block">
                {profile?.focus_1_value || 'Robotics & IoT'}
              </span>
            </div>

            <div className="stagger-item p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm">
              <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">
                {profile?.focus_2_label || 'Domain Riset'}
              </span>
              <span className="text-sm font-bold text-white mt-1 block">
                {profile?.focus_2_value || 'Computer Vision (AI)'}
              </span>
            </div>

            <div className="stagger-item p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm">
              <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">
                {profile?.focus_3_label || 'Pengembangan Web'}
              </span>
              <span className="text-sm font-bold text-white mt-1 block">
                {profile?.focus_3_value || 'Full-Stack Next.js'}
              </span>
            </div>
          </StaggerContainer>
        </div>
      </StaggerContainer>
    </section>
  );
}