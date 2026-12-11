'use client';

import { useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import Image from 'next/image';

interface Props {
  defaultValue?: string;
  onUploaded: (url: string) => void;
}

export function ImageUploader({ defaultValue, onUploaded }: Props) {
  const [preview, setPreview] = useState<string | null>(defaultValue || null);
  const [uploading, setUploading] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. Validation: MIME type & size (< 2MB)
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Hanya format JPG, PNG, dan WEBP yang diperbolehkan.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran file maksimal 2MB.');
      return;
    }

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('portfolio-assets')
      .upload(filePath, file);

    if (uploadError) {
      alert(`Upload gagal: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('portfolio-assets')
      .getPublicUrl(filePath);

    setPreview(publicUrl);
    onUploaded(publicUrl);
    setUploading(false);
  };

  return (
    <div className="space-y-4">
      {preview && (
        <div className="relative w-48 h-32 rounded-lg overflow-hidden border border-slate-700">
          <Image src={preview} alt="Upload preview" fill className="object-cover" />
        </div>
      )}
      <input
        type="file"
        accept="image/png, image/jpeg, image/webp"
        onChange={handleUpload}
        disabled={uploading}
        className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700 cursor-pointer"
      />
      {uploading && <p className="text-xs text-cyan-400 animate-pulse">Mengunggah aset...</p>}
    </div>
  );
}