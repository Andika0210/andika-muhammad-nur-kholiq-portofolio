import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = await createClient();

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-20 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white">{project.title}</h1>
      {project.description && (
        <p className="mt-4 text-slate-300 leading-relaxed">{project.description}</p>
      )}
    </main>
  );
}