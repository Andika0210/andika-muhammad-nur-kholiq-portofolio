import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { ExperienceForm } from './ExperienceForm';
import { EditExperienceModal } from './EditExperienceModal';
import { DeleteExperienceButton } from './DeleteExperienceButton';

export const revalidate = 0;

export default async function ManageExperiencesPage() {
  const supabase = await createClient();

  const { data: experiences } = await supabase
    .from('experiences')
    .select('*')
    .order('start_date', { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/manage" className="hover:text-cyan-400 transition">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-cyan-400">Experiences</span>
            </div>
            <h1 className="text-3xl font-bold text-white mt-2">Kelola Pengalaman & Riset</h1>
          </div>

          <Link
            href="/manage"
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-200 transition"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Tambah Pengalaman Baru</h2>
              <ExperienceForm />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Linimasa Pengalaman</h2>
              <div className="space-y-4">
                {experiences && experiences.length > 0 ? (
                  experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-4">
                        {exp.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={exp.image_url}
                            alt={exp.role}
                            className="w-16 h-14 rounded-lg object-cover border border-slate-700 flex-shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-14 rounded-lg border border-slate-800 bg-slate-900 flex items-center justify-center text-[10px] text-slate-600 flex-shrink-0">
                            No Img
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-white">{exp.role}</h3>
                            <span className="text-cyan-400 text-xs font-semibold">@{exp.company}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date || 'N/A'}
                          </p>
                          {exp.description && (
                            <p className="text-xs text-slate-400 mt-1 line-clamp-2">{exp.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <EditExperienceModal exp={exp} />
                        <DeleteExperienceButton id={exp.id} title={exp.role} />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">Belum ada pengalaman terdaftar.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}