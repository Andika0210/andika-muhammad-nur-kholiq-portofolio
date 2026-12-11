'use client';

import { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { getCroppedImg, Area } from '@/lib/cropImage';

interface ImageCropModalProps {
  imageSrc: string;
  aspectRatio?: number; // Contoh: 1 untuk 1:1, 4/3, 16/9, 3/4
  onCropComplete: (croppedFile: File, previewUrl: string) => void;
  onCancel: () => void;
}

export function ImageCropModal({
  imageSrc,
  aspectRatio = 1,
  onCropComplete,
  onCancel,
}: ImageCropModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [processing, setProcessing] = useState(false);

  const onCropChange = (crop: { x: number; y: number }) => {
    setCrop(crop);
  };

  const onZoomChange = (zoom: number) => {
    setZoom(zoom);
  };

  const handleCropCompleteInternal = useCallback((_: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleConfirm = async () => {
    if (!croppedAreaPixels) return;
    setProcessing(true);
    try {
      const croppedFile = await getCroppedImg(
        imageSrc,
        croppedAreaPixels,
        `crop-${Date.now()}.webp`
      );
      const previewUrl = URL.createObjectURL(croppedFile);
      onCropComplete(croppedFile, previewUrl);
    } catch (e: any) {
      alert(`Gagal memotong foto: ${e.message}`);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden flex flex-col shadow-2xl">
        {/* Header Modal */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-white">Sesuaikan & Potong Foto</h4>
            <p className="text-[11px] text-slate-400">Geser atau gunakan slider zoom untuk menyesuaikan posisi</p>
          </div>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
          >
            ✕
          </button>
        </div>

        {/* Viewport Cropper */}
        <div className="relative w-full h-80 bg-slate-950">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspectRatio}
            onCropChange={onCropChange}
            onZoomChange={onZoomChange}
            onCropComplete={handleCropCompleteInternal}
          />
        </div>

        {/* Slider Zoom & Tombol Aksi */}
        <div className="p-4 space-y-4 bg-slate-900/90 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium">Zoom:</span>
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <span className="text-xs text-slate-300 font-mono w-10 text-right">
              {zoom.toFixed(1)}x
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={processing}
              onClick={handleConfirm}
              className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold rounded-lg transition shadow-md shadow-cyan-500/20"
            >
              {processing ? 'Memproses...' : 'Gunakan Foto Ini'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}