'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export function ExperienceForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [description, setDescription] = useState('');
  const [bulletPoints, setBulletPoints] = useState('');
  const [technologies, setTechnologies] = useState('');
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
      const cleanPosition = role.trim();
      const cleanOrganization = company.trim();

      if (!cleanPosition) {
        throw new Error('Peran / Jabatan wajib diisi.');
      }

      if (!cleanOrganization) {
        throw new Error('Instansi / Lembaga wajib diisi.');
      }

      let imageUrl: string | null = null;

      if (file) {
        const fileExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        const fileName = `exp-${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from('portfolio-assets')
          .upload(fileName, file);

        if (uploadErr) throw uploadErr;

        const { data: publicData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName);

        imageUrl = publicData.publicUrl;
      }

      const bulletPointsArray = bulletPoints
        ? bulletPoints
            .split('\n')
            .map((item) => item.trim())
            .filter((item) => item.length > 0)
        : [];

      const techArray = technologies
        ? technologies
            .split(',')
            .map((item) => item.trim())
            .filter((item) => item.length > 0)
        : [];

      const { error } = await supabase.from('experiences').insert([
        {
          position: cleanPosition,
          organization: cleanOrganization,
          location: location.trim() || null,
          start_date: startDate || null,
          end_date: isCurrent ? null : endDate || null,
          is_current: isCurrent,
          description: description.trim() || null,
          bullet_points: bulletPointsArray,
          technologies: techArray,
          image_url: imageUrl,
        },
      ]);

      if (error) throw error;

      setRole('');
      setCompany('');
      setLocation('');
      setStartDate('');
      setEndDate('');
      setIsCurrent(false);
      setDescription('');
      setBulletPoints('');
      setTechnologies('');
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
        <label className="block text-xs font-semibold text-slate-300 mb-1">Peran / Jabatan</label>
        <input
          type="text"
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Contoh: Computer Vision Researcher"
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Instansi / Lembaga</label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Contoh: BRIN"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Lokasi</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Bandung, Indonesia"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Tanggal Mulai</label>
          <input
            type="date"
            required
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Tanggal Berakhir</label>
          <input
            type="date"
            disabled={isCurrent}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 disabled:opacity-40"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          type="checkbox"
          id="isCurrent"
          checked={isCurrent}
          onChange={(e) => setIsCurrent(e.target.checked)}
          className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0"
        />
        <label htmlFor="isCurrent" className="text-xs text-slate-300 select-none">
          Masih Berlangsung (Present)
        </label>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">Ringkasan Pengalaman</label>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ringkasan kegiatan riset atau peran..."
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">
          Poin Pencapaian / Tugas (1 baris per poin)
        </label>
        <textarea
          rows={3}
          value={bulletPoints}
          onChange={(e) => setBulletPoints(e.target.value)}
          placeholder="Mendesain arsitektur CNN&#10;Melakukan eksperimen perbaikan kontras citra"
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">
          Teknologi (pisahkan dengan koma)
        </label>
        <input
          type="text"
          value={technologies}
          onChange={(e) => setTechnologies(e.target.value)}
          placeholder="Python, PyTorch, OpenCV"
          className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">Foto / Dokumentasi Riset</label>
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
        {loading ? 'Menyimpan...' : 'Simpan Pengalaman'}
      </button>
    </form>
  );
}