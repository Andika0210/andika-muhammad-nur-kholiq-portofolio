'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { ImageCropModal } from '@/components/admin/ImageCropModal';

export function AboutGalleryManager({ initialItems }: { initialItems: any[] }) {
  const router = useRouter();
  const [items, setItems] = useState<any[]>(initialItems || []);
  const [uploading, setUploading] = useState(false);

  // State Form Tambah Foto
  const [newTitle, setNewTitle] = useState('');
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newPreview, setNewPreview] = useState<string | null>(null);

  // State Modal Edit Item
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editPreview, setEditPreview] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // State Aktif Cropper (membedakan form tambah atau edit)
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [cropTarget, setCropTarget] = useState<'new' | 'edit'>('new');

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, target: 'new' | 'edit') => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setCropSrc(reader.result?.toString() || null);
        setCropTarget(target);
      });
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (croppedFile: File, previewUrl: string) => {
    if (cropTarget === 'new') {
      setNewFile(croppedFile);
      setNewPreview(previewUrl);
    } else {
      setEditFile(croppedFile);
      setEditPreview(previewUrl);
    }
    setCropSrc(null);
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFile || !newTitle.trim()) {
      alert('Harap pilih & sesuaikan foto serta isi judul foto.');
      return;
    }

    setUploading(true);
    try {
      const fileName = `about-gallery-${Date.now()}.webp`;
      const { error: uploadErr } = await supabase.storage
        .from('portfolio-assets')
        .upload(fileName, newFile, { contentType: 'image/webp' });

      if (uploadErr) throw uploadErr;

      const { data: publicData } = supabase.storage
        .from('portfolio-assets')
        .getPublicUrl(fileName);

      const nextOrder = items.length;
      const { data: inserted, error: insertErr } = await supabase
        .from('about_gallery')
        .insert([
          {
            title: newTitle.trim(),
            image_url: publicData.publicUrl,
            sort_order: nextOrder,
          },
        ])
        .select()
        .single();

      if (insertErr) throw insertErr;

      setItems((prev) => [...prev, inserted]);
      setNewTitle('');
      setNewFile(null);
      setNewPreview(null);
      router.refresh();
    } catch (err: any) {
      alert(`Gagal mengunggah foto: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!window.confirm('Yakin ingin menghapus foto ini dari galeri?')) return;

    try {
      if (imageUrl && imageUrl.includes('/portfolio-assets/')) {
        const oldFile = imageUrl.split('/portfolio-assets/').pop();
        if (oldFile) {
          await supabase.storage.from('portfolio-assets').remove([oldFile]);
        }
      }

      const { error } = await supabase.from('about_gallery').delete().eq('id', id);
      if (error) throw error;

      setItems((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    } catch (err: any) {
      alert(`Gagal menghapus: ${err.message}`);
    }
  };

  const handleUpdateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setIsUpdating(true);
    try {
      let finalUrl = editingItem.image_url;

      if (editFile) {
        const fileName = `about-gallery-${Date.now()}.webp`;
        const { error: uploadErr } = await supabase.storage
          .from('portfolio-assets')
          .upload(fileName, editFile, { contentType: 'image/webp' });

        if (uploadErr) throw uploadErr;

        const { data: publicData } = supabase.storage
          .from('portfolio-assets')
          .getPublicUrl(fileName);

        finalUrl = publicData.publicUrl;
      }

      const { error } = await supabase
        .from('about_gallery')
        .update({
          title: editTitle.trim(),
          image_url: finalUrl,
        })
        .eq('id', editingItem.id);

      if (error) throw error;

      setItems((prev) =>
        prev.map((it) =>
          it.id === editingItem.id ? { ...it, title: editTitle, image_url: finalUrl } : it
        )
      );

      setEditingItem(null);
      setEditFile(null);
      setEditPreview(null);
      router.refresh();
    } catch (err: any) {
      alert(`Gagal memperbarui item: ${err.message}`);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      {cropSrc && (
        <ImageCropModal
          imageSrc={cropSrc}
          aspectRatio={3 / 4} // Rasio panel accordion kartu galeri
          onCropComplete={handleCropComplete}
          onCancel={() => setCropSrc(null)}
        />
      )}

      <div className="space-y-6 pt-4 border-t border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Kelola Galeri Foto &quot;Tentang Saya&quot; (Accordion)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Foto yang dipilih dapat digeser dan di-zoom agar pas dengan rasio panel accordion.
          </p>
        </div>

        {/* Form Tambah Foto */}
        <form
          onSubmit={handleAddPhoto}
          className="p-5 rounded-xl border border-slate-800 bg-slate-950/70 space-y-4"
        >
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            + Tambah Foto Galeri Baru
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Judul Foto (Caption)
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Contoh: Hardware Testing & IoT Lab"
                className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Berkas Foto
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'new')}
                className="w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700"
              />
            </div>
          </div>

          {newPreview && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/60 border border-cyan-500/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={newPreview} alt="Preview potong" className="w-12 h-16 rounded object-cover border border-cyan-400/50" />
              <div className="text-xs text-cyan-300">Foto sudah disesuaikan dan siap diunggah.</div>
            </div>
          )}

          <button
            type="submit"
            disabled={uploading || !newFile}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition"
          >
            {uploading ? 'Mengunggah Foto...' : 'Tambah ke Galeri'}
          </button>
        </form>

        {/* Daftar Foto */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-slate-400">
            Daftar Foto Galeri ({items.length} Foto)
          </h4>

          {items.length === 0 ? (
            <p className="text-xs text-slate-500 italic p-4 rounded-lg bg-slate-950/40 border border-slate-800">
              Belum ada foto galeri.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-16 h-20 rounded-lg object-cover border border-slate-700 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-white truncate">{item.title}</h5>
                      <span className="text-[10px] text-cyan-400">Caption Galeri</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(item);
                        setEditTitle(item.title);
                        setEditPreview(null);
                        setEditFile(null);
                      }}
                      className="px-2.5 py-1 text-xs font-medium rounded-md border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.image_url)}
                      className="px-2.5 py-1 text-xs font-medium rounded-md border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Edit */}
        {editingItem && (
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-sm font-bold text-white">Edit Foto Galeri</h4>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="text-slate-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleUpdateItem} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Judul Foto (Caption)
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Ganti Foto (Opsional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, 'edit')}
                    className="w-full text-xs text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-cyan-400"
                  />
                </div>

                {editPreview && (
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-950 border border-cyan-500/30">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={editPreview} alt="Preview baru" className="w-10 h-14 rounded object-cover" />
                    <span className="text-[11px] text-cyan-400">Foto baru siap diperbarui.</span>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="px-3 py-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition"
                  >
                    {isUpdating ? 'Menyimpan...' : 'Perbarui'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}