interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string | null;
  start_date: string;
  end_date?: string | null;
  is_current?: boolean | null;
  description?: string | null;
  bullet_points?: string[] | null;
  technologies?: string[] | null;
  image_url?: string | null;
}

export function ExperienceTimeline({ experiences }: { experiences: ExperienceItem[] }) {
  if (!experiences || experiences.length === 0) {
    return (
      <div className="p-10 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/20 text-slate-500 text-sm">
        Belum ada linimasa pengalaman atau riset yang dipublikasikan.
      </div>
    );
  }

  return (
    <div className="relative border-l border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-12">
      {experiences.map((exp) => (
        <div key={exp.id} className="relative group">
          {/* Titik Indikator Linimasa */}
          <div className="absolute -left-[31px] md:-left-[47px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-slate-950 group-hover:bg-cyan-400 group-hover:scale-125 transition duration-300 shadow-md shadow-cyan-500/30" />

          {/* Kartu Linimasa: Menggunakan Layout Dua Kolom Responsif */}
          <div className="p-6 md:p-7 rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm hover:border-cyan-500/40 transition duration-300 flex flex-col md:flex-row items-start gap-6">
            
            {/* Foto di Sebelah Kiri */}
            {exp.image_url ? (
              <div className="w-full md:w-52 h-44 md:h-40 flex-shrink-0 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={exp.image_url}
                  alt={exp.role}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
            ) : (
              <div className="w-full md:w-44 h-32 md:h-36 flex-shrink-0 rounded-xl border border-slate-800/80 bg-slate-950/60 flex items-center justify-center text-slate-600 text-xs font-mono">
                No Preview
              </div>
            )}

            {/* Informasi Detail Pengalaman di Sebelah Kanan */}
            <div className="flex-1 space-y-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-cyan-400 transition">
                    {exp.role}
                  </h3>
                  <span className="text-cyan-400 font-semibold text-sm">
                    @{exp.company}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1 font-mono">
                  {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date || 'N/A'}
                  {exp.location ? ` • ${exp.location}` : ''}
                </div>
              </div>

              {exp.description && (
                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>
              )}

              {Array.isArray(exp.bullet_points) && exp.bullet_points.length > 0 && (
                <ul className="space-y-1.5 pt-1 text-xs text-slate-400 list-disc list-inside leading-relaxed">
                  {exp.bullet_points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}

              {Array.isArray(exp.technologies) && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/60">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-slate-950 border border-slate-800 text-slate-400 group-hover:border-slate-700 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}