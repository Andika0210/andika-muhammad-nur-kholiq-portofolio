'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export function CertificateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = '';

      // Upload file ke bucket portfolio-assets jika ada file dipilih
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `cert-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('portfolio-assets')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName);

        imageUrl = publicUrlData.publicUrl;
      }

      // Simpan data sertifikat ke tabel
      const { error: insertError } = await supabase.from('certificates').insert([
        {
          title,
          issuer,
          issue_date: issueDate,
          credential_url: credentialUrl || null,
          certificate_image: imageUrl || null,
        },
      ]);

      if (insertError) throw insertError;

      // Reset form dan refresh halaman
      setTitle('');
      setIssuer('');
      setIssueDate('');
      setCredentialUrl('');
      setFile(null);
      router.refresh();
    } catch (err: any) {
      alert(`Gagal menyimpan: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">Judul Sertifikat</label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Certified Embedded System"
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">Penerbit / Lembaga</label>
        <input
          type="text"
          required
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          placeholder="Contoh: BNSP / Cisco Academy"
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">Tanggal Terbit</label>
        <input
          type="date"
          required
          value={issueDate}
          onChange={(e) => setIssueDate(e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">Tautan Kredensial (Opsional)</label>
        <input
          type="url"
          value={credentialUrl}
          onChange={(e) => setCredentialUrl(e.target.value)}
          placeholder="https://..."
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-300 mb-1">File Gambar Sertifikat</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 px-4 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition shadow-lg shadow-cyan-500/20"
      >
        {loading ? 'Menyimpan...' : 'Simpan Sertifikat'}
      </button>
    </form>
  );
}