'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';

export function EditExperienceModal({ exp }: { exp: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [role, setRole] = useState(exp.role || '');
  const [company, setCompany] = useState(exp.company || '');
  const [location, setLocation] = useState(exp.location || '');
  const [startDate, setStartDate] = useState(exp.start_date || '');
  const [endDate, setEndDate] = useState(exp.end_date || '');
  const [isCurrent, setIsCurrent] = useState(Boolean(exp.is_current));
  const [description, setDescription] = useState(exp.description || '');
  const [bulletPoints, setBulletPoints] = useState(
    Array.isArray(exp.bullet_points) ? exp.bullet_points.join('\n') : ''
  );
  const [technologies, setTechnologies] = useState(
    Array.isArray(exp.technologies) ? exp.technologies.join(', ') : ''
  );
  const [file, setFile] = useState<File | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  );

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalImageUrl = exp.image_url;

      if (file) {
        if (finalImageUrl && finalImageUrl.includes('/portfolio-assets/')) {
          const oldFile = finalImageUrl.split('/portfolio-assets/').pop();
          if (oldFile) {
            await supabase.storage.from('portfolio-assets').remove([oldFile]);
          }
        }

        const fileExt = file.name.split('.').pop();
        const fileName = `exp-${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from('portfolio-assets')
          .upload(fileName, file);

        if (uploadErr) throw uploadErr;

        const { data: publicData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName);

        finalImageUrl = publicData.publicUrl;
      }

      const bulletPointsArray = bulletPoints
        ? bulletPoints
            .split('\n')
            .map((item: string) => item.trim())
            .filter((item: string) => item.length > 0)
        : [];

      const techArray = technologies
        ? technologies
            .split(',')
            .map((item: string) => item.trim())
            .filter((item: string) => item.length > 0)
        : [];

      const { error } = await supabase
        .from('experiences')
        .update({
          role,
          company,
          location: location || null,
          start_date: startDate,
          end_date: isCurrent ? null : endDate || null,
          is_current: isCurrent,
          description: description || null,
          bullet_points: bulletPointsArray,
          technologies: techArray,
          image_url: finalImageUrl,
        })
        .eq('id', exp.id);

      if (error) throw error;

      setIsOpen(false);
      router.refresh();
    } catch (err: any) {
      alert(`Gagal memperbarui: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-3 py-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-medium transition"
      >
        Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Edit Pengalaman</h3>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white text-sm">
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Peran / Jabatan</label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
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
                    className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Lokasi</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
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
                  id={`edit-current-${exp.id}`}
                  checked={isCurrent}
                  onChange={(e) => setIsCurrent(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0"
                />
                <label htmlFor={`edit-current-${exp.id}`} className="text-xs text-slate-300 select-none">
                  Masih Berlangsung (Present)
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Ringkasan Pengalaman</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Ganti Foto / Dokumentasi (Opsional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition"
                >
                  {loading ? 'Menyimpan...' : 'Perbarui Pengalaman'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}