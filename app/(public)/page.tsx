import { createClient } from '@/lib/supabase/server';
import { Hero } from '@/components/public/Hero';
import { AboutSection } from '@/components/public/AboutSection';
import { ProjectCard } from '@/components/public/ProjectCard';
import { ExperienceTimeline } from '@/components/public/ExperienceTimeline';
import { SkillGroup } from '@/components/public/SkillsGroup';
import { SertificateGrid } from '@/components/public/SertificateGrid';
import ShapeGrid from '@/components/ui/ShapeGrid';
import PillNav from '@/components/ui/PillNav';
import { AnimatedHeading, StaggerContainer } from '@/components/ui/ScrollReveal';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();

  const [
    { data: profile },
    { data: galleryItems },
    { data: rawProjects },
    { data: rawExperiences },
    { data: rawCertificates },
    { data: skills },
  ] = await Promise.all([
    supabase.from('profiles').select('*').maybeSingle(),
    supabase.from('about_gallery').select('*').order('sort_order', { ascending: true }),
    // Urutkan projects dari tahun terbaru ke terlama
    supabase
      .from('projects')
      .select('*')
      .order('year', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false }),
    // Urutkan experiences dari tanggal mulai terbaru ke terlama
    supabase
      .from('experiences')
      .select('*')
      .order('start_date', { ascending: false, nullsFirst: false }),
    // Urutkan certificates dari tanggal terbit terbaru ke terlama
    supabase
      .from('certificates')
      .select('*')
      .order('issue_date', { ascending: false, nullsFirst: false }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
  ]);

  // Pengurutan sekunder di sisi server untuk memastikan akurasi tahun/tanggal
  const projects = (rawProjects || []).sort((a, b) => {
    const yearA = Number(a.year || a.tahun || 0);
    const yearB = Number(b.year || b.tahun || 0);
    return yearB - yearA;
  });

  const experiences = (rawExperiences || []).sort((a, b) => {
    const dateA = new Date(a.start_date || a.year || 0).getTime();
    const dateB = new Date(b.start_date || b.year || 0).getTime();
    return dateB - dateA;
  });

  const certificates = (rawCertificates || []).sort((a, b) => {
    const dateA = new Date(a.issue_date || a.year || 0).getTime();
    const dateB = new Date(b.issue_date || b.year || 0).getTime();
    return dateB - dateA;
  });

  const navItems: { label: string; href: string }[] = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experiences', href: '#experience' },
    { label: 'Certification', href: '#certificates' },
    { label: 'Skills', href: '#skills' },
    ...(profile?.email ? [{ label: 'Contact', href: `mailto:${profile.email}` }] : []),
  ];

  return (
    <div id="top" className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background ShapeGrid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <ShapeGrid
          speed={0.4}
          squareSize={48}
          direction="diagonal"
          shape="hexagon"
          borderColor="rgba(148, 163, 184, 0.15)"
          hoverFillColor="rgba(6, 182, 212, 0.2)"
          hoverTrailAmount={4}
        />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[45rem] h-[25rem] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
      </div>

      {/* Floating Header dengan PillNav */}
      <header className="sticky top-5 z-50 max-w-5xl mx-auto px-4 flex justify-center">
        <PillNav
          items={navItems}
          baseColor="#06b6d4"
          pillColor="#0f172a"
          pillTextColor="#ffffff"
          hoveredPillTextColor="#020617"
          ease="power3.easeOut"
          initialLoadAnimation={true}
        />
      </header>

      {/* Konten Utama */}
      <main className="relative z-10">
        <Hero profile={profile} />

        <AboutSection profile={profile} gallery={galleryItems || []} />

        {/* Seksi Proyek (Terbaru -> Terlama) */}
        <section id="projects" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-4 border-b border-slate-900">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Projects
              </div>
              <AnimatedHeading
                text="Featured Projects"
                className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
              />
            </div>
            <p className="text-slate-400 text-sm max-w-md">
              Integrated control systems, artificial intelligence processing, and cloud-based application architecture.
            </p>
          </div>

          {projects.length > 0 ? (
            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              staggerDelay={0.12}
            >
              {projects.map((project) => (
                <div key={project.id} className="stagger-item flex">
                  <ProjectCard project={project} />
                </div>
              ))}
            </StaggerContainer>
          ) : (
            <div className="p-12 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/20 text-slate-500 text-sm">
              Belum ada proyek yang dipublikasikan.
            </div>
          )}
        </section>

        {/* Seksi Pengalaman (Terbaru -> Terlama) */}
        <section id="experience" className="py-24 px-6 max-w-5xl mx-auto border-t border-slate-900/80">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Career Timeline
            </div>
            <AnimatedHeading
              text="Experience & Research"
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            />
            <p className="text-slate-400 text-sm mt-2">
              Work experience, projects worked on, organization
            </p>
          </div>

          <StaggerContainer staggerDelay={0.14}>
            <div className="stagger-item">
              <ExperienceTimeline experiences={experiences} />
            </div>
          </StaggerContainer>
        </section>

        {/* Seksi Sertifikat (Terbaru -> Terlama) */}
        <section id="certificates" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900/80">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Validation Competition
            </div>
            <AnimatedHeading
              text="Certifications & Honors"
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            />
            <p className="text-slate-400 text-sm mt-2">
              Technical certifications and verified academic credentials.
            </p>
          </div>

          <StaggerContainer staggerDelay={0.12}>
            <div className="stagger-item">
              <SertificateGrid certificates={certificates} />
            </div>
          </StaggerContainer>
        </section>

        {/* Seksi Keahlian */}
        <section id="skills" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900/80">
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              Tech Stack
            </div>
            <AnimatedHeading
              text="Technical Skills"
              className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
            />
            <p className="text-slate-400 text-sm mt-2">
              Proficiency in programming languages, hardware, and engineering ecosystems.
            </p>
          </div>

          <StaggerContainer staggerDelay={0.1}>
            <div className="stagger-item">
              <SkillGroup skills={skills || []} />
            </div>
          </StaggerContainer>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-900 bg-slate-950/80 py-12 px-6 text-center">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {profile?.full_name ?? 'Portfolio'}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-cyan-400 transition">Kembali ke Atas ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}