import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { ProjectForm } from './ProjectForm';
import { DeleteProjectButton } from './DeleteProjectButton';
import { EditProjectModal } from './EditProjectModal';

export const revalidate = 0;

export default async function ManageProjectsPage() {
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/manage" className="hover:text-cyan-400 transition">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-cyan-400">Projects</span>
            </div>
            <h1 className="text-3xl font-bold text-white mt-2">Kelola Proyek Unggulan</h1>
          </div>

          <Link
            href="/manage"
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-200 transition"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Tambah Proyek */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Tambah Proyek Baru</h2>
              <ProjectForm />
            </div>
          </div>

          {/* Daftar Proyek */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Daftar Proyek Terdaftar</h2>
              <div className="space-y-4">
                {projects && projects.length > 0 ? (
                  projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-slate-950/60 border border-slate-800 gap-4"
                    >
                      <div className="flex items-center gap-4">
                        {proj.image_url && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={proj.image_url}
                            alt={proj.title}
                            className="w-16 h-12 rounded object-cover border border-slate-700"
                          />
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-semibold text-white">{proj.title}</h3>
                            <span className="text-[10px] bg-slate-800 text-cyan-400 px-2 py-0.5 rounded">
                              {proj.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                            {proj.short_description}
                          </p>
                          <span className="text-[11px] text-slate-500">Tahun: {proj.year}</span>
                        </div>
                      </div>

                      {/* Tombol Aksi: Edit & Hapus */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <EditProjectModal project={proj} />
                        <DeleteProjectButton
                          id={proj.id}
                          title={proj.title}
                          imageUrl={proj.image_url}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">Belum ada proyek yang ditambahkan.</p>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}