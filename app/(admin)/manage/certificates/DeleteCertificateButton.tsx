'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export function DeleteCertificateButton({ 
  id, 
  title, 
  imageUrl 
}: { 
  id: string; 
  title: string; 
  imageUrl?: string | null;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  );

  const handleDelete = async () => {
    const confirmed = window.confirm(`Apakah Anda yakin ingin menghapus sertifikat "${title}"?`);
    if (!confirmed) return;

    setLoading(true);

    try {
      // 1. Hapus file gambar dari Storage jika berasal dari bucket portfolio-assets
      if (imageUrl && imageUrl.includes('/portfolio-assets/')) {
        const fileName = imageUrl.split('/portfolio-assets/').pop();
        if (fileName) {
          await supabase.storage.from('portfolio-assets').remove([fileName]);
        }
      }

      // 2. Hapus baris data dari database
      const { error } = await supabase
        .from('certificates')
        .delete()
        .eq('id', id);

      if (error) throw error;

      router.refresh();
    } catch (err: any) {
      alert(`Gagal menghapus: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="px-3 py-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-medium transition disabled:opacity-50"
    >
      {loading ? 'Menghapus...' : 'Hapus'}
    </button>
  );
}