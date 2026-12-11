'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { ImageCropModal } from '@/components/admin/ImageCropModal';

export function ProfileForm({ initialProfile }: { initialProfile: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Field Biodata
  const [fullName, setFullName] = useState(initialProfile?.full_name || '');
  const [headline, setHeadline] = useState(initialProfile?.headline || '');
  const [shortBio, setShortBio] = useState(initialProfile?.short_bio || '');
  const [aboutMe, setAboutMe] = useState(initialProfile?.about_me || '');
  const [email, setEmail] = useState(initialProfile?.email || '');
  const [githubUrl, setGithubUrl] = useState(initialProfile?.github_url || '');
  const [linkedinUrl, setLinkedinUrl] = useState(initialProfile?.linkedin_url || '');

  // Field 3 Kartu Fokus / Sorotan
  const [focus1Label, setFocus1Label] = useState(initialProfile?.focus_1_label || 'FOKUS REKAYASA');
  const [focus1Value, setFocus1Value] = useState(initialProfile?.focus_1_value || 'Robotics & IoT');
  const [focus2Label, setFocus2Label] = useState(initialProfile?.focus_2_label || 'DOMAIN RISET');
  const [focus2Value, setFocus2Value] = useState(initialProfile?.focus_2_value || 'Computer Vision (AI)');
  const [focus3Label, setFocus3Label] = useState(initialProfile?.focus_3_label || 'PENGEMBANGAN WEB');
  const [focus3Value, setFocus3Value] = useState(initialProfile?.focus_3_value || 'Full-Stack Next.js');

  // Foto Profil Utama
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatar_url || '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // State Image Cropper
  const [cropImageSrc, setCropImageSrc] = useState<string | null>(null);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  );

  const handleSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setCropImageSrc(reader.result?.toString() || null);
      });
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (croppedFile: File, previewUrl: string) => {
    setAvatarFile(croppedFile);
    setAvatarUrl(previewUrl);
    setCropImageSrc(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalAvatar = avatarUrl;

      if (avatarFile) {
        const fileExt = avatarFile.name.split('.').pop() || 'webp';
        const fileName = `avatar-hero-${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from('portfolio-assets')
          .upload(fileName, avatarFile, { contentType: 'image/webp' });

        if (uploadErr) throw uploadErr;

        const { data: publicData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName);

        finalAvatar = publicData.publicUrl;
      }

      const payload = {
        full_name: fullName,
        headline,
        short_bio: shortBio,
        about_me: aboutMe,
        email,
        github_url: githubUrl,
        linkedin_url: linkedinUrl,
        avatar_url: finalAvatar,
        focus_1_label: focus1Label,
        focus_1_value: focus1Value,
        focus_2_label: focus2Label,
        focus_2_value: focus2Value,
        focus_3_label: focus3Label,
        focus_3_value: focus3Value,
      };

      if (initialProfile?.id) {
        const { error } = await supabase
          .from('profiles')
          .update(payload)
          .eq('id', initialProfile.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('profiles').insert([payload]);
        if (error) throw error;
      }

      alert('Profil dan kartu fokus berhasil diperbarui!');
      router.refresh();
    } catch (err: any) {
      alert(`Gagal menyimpan profil: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {cropImageSrc && (
        <ImageCropModal
          imageSrc={cropImageSrc}
          aspectRatio={4 / 5}
          onCropComplete={handleCropComplete}
          onCancel={() => setCropImageSrc(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Foto Profil Utama */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
            Foto Profil Utama
          </h3>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 max-w-md">
            <span className="text-xs font-semibold text-slate-300 block mb-3">
              Foto Profil (Hero / Samping Nama)
            </span>
            <div className="flex items-center gap-4">
              <div className="w-20 h-24 rounded-lg overflow-hidden bg-slate-900 border border-slate-700 flex-shrink-0">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarUrl} alt="Hero Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-500">
                    No Foto
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSelectFile}
                  className="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
                />
                <p className="text-[10px] text-slate-500">
                  Foto akan langsung diarahkan ke alat pemotong/penyesuai ukuran.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Konten Teks & Biografi */}
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
            Konten Teks & Biografi
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Deskripsi Narasi &quot;Tentang Saya&quot; (2x Enter untuk paragraf baru)
            </label>
            <textarea
              rows={6}
              required
              value={aboutMe}
              onChange={(e) => setAboutMe(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500 leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Headline Singkat</label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Bio Ringkas (Hero)</label>
            <textarea
              rows={2}
              required
              value={shortBio}
              onChange={(e) => setShortBio(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Pengaturan 3 Kartu Fokus / Sorotan */}
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
            Kartu Sorotan / Fokus Rekayasa (Tentang Saya)
          </h3>
          <p className="text-xs text-slate-400">
            Sesuaikan label kategori dan teks isi pada 3 kotak ringkasan di bawah biografi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Kartu 1 */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
              <span className="text-xs font-bold text-slate-200">Kartu 1</span>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Judul Kategori</label>
                <input
                  type="text"
                  required
                  value={focus1Label}
                  onChange={(e) => setFocus1Label(e.target.value)}
                  placeholder="FOKUS REKAYASA"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Teks Isi</label>
                <input
                  type="text"
                  required
                  value={focus1Value}
                  onChange={(e) => setFocus1Value(e.target.value)}
                  placeholder="Robotics & IoT"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Kartu 2 */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
              <span className="text-xs font-bold text-slate-200">Kartu 2</span>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Judul Kategori</label>
                <input
                  type="text"
                  required
                  value={focus2Label}
                  onChange={(e) => setFocus2Label(e.target.value)}
                  placeholder="DOMAIN RISET"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Teks Isi</label>
                <input
                  type="text"
                  required
                  value={focus2Value}
                  onChange={(e) => setFocus2Value(e.target.value)}
                  placeholder="Computer Vision (AI)"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Kartu 3 */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
              <span className="text-xs font-bold text-slate-200">Kartu 3</span>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Judul Kategori</label>
                <input
                  type="text"
                  required
                  value={focus3Label}
                  onChange={(e) => setFocus3Label(e.target.value)}
                  placeholder="PENGEMBANGAN WEB"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Teks Isi</label>
                <input
                  type="text"
                  required
                  value={focus3Value}
                  onChange={(e) => setFocus3Value(e.target.value)}
                  placeholder="Full-Stack Next.js"
                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition shadow-lg shadow-cyan-500/20"
        >
          {loading ? 'Menyimpan Perubahan...' : 'Simpan Profil & Kartu Sorotan'}
        </button>
      </form>
    </>
  );
}