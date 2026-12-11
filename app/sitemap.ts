import { MetadataRoute } from 'next';
import { createClient } from '@/lib/supabase/server';

type ProjectSitemapRow = {
  slug: string;
  updated_at?: string | null;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from('projects')
    .select('slug, updated_at');

  const projectUrls: MetadataRoute.Sitemap = ((projects || []) as ProjectSitemapRow[]).map(
    (p) => ({
      url: `https://domain-anda.com/projects/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })
  );

  return [
    {
      url: 'https://domain-anda.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...projectUrls,
  ];
}