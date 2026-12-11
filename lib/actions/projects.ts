'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function upsertProject(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get('id') as string | null;

  const rawTech = formData.get('technologies') as string;
  const technologies = rawTech ? rawTech.split(',').map(t => t.trim()) : [];

  const payload = {
    title: formData.get('title') as string,
    slug: (formData.get('title') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: formData.get('category') as string,
    year: parseInt(formData.get('year') as string, 10),
    short_description: formData.get('short_description') as string,
    problem: formData.get('problem') as string,
    solution: formData.get('solution') as string,
    result: formData.get('result') as string,
    technologies,
    image_url: formData.get('image_url') as string,
    github_url: formData.get('github_url') as string,
    demo_url: formData.get('demo_url') as string,
    featured: formData.get('featured') === 'true',
    updated_at: new Date().toISOString(),
  };

  if (id) {
    const { error } = await supabase.from('projects').update(payload).eq('id', id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from('projects').insert([payload]);
    if (error) throw new Error(error.message);
  }

  // Instantly revalidate public caches
  revalidatePath('/');
  revalidatePath('/manage/projects');
  redirect('/manage/projects');
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from('projects').delete().eq('id', id);
  
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/manage/projects');
}