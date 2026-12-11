'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface Certificate {
  id: string | number;
  title?: string;
  name?: string;
  issuer?: string;
  organization?: string;
  issue_date?: string;
  date?: string;
  year?: string | number;
  image_url?: string;
  file_url?: string;
  cert_image?: string;
  gambar?: string;
  img_url?: string;
  certificate_url?: string;
  credential_url?: string;
  url?: string;
  credential_id?: string;
  description?: string;
  [key: string]: any;
}

export function SertificateGrid({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedCert) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  if (!certificates || certificates.length === 0) {
    return (
      <div className="p-12 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/20 text-slate-500 text-sm">
        Belum ada sertifikat yang dipublikasikan.
      </div>
    );
  }

  const getTitle = (cert: Certificate) => cert.title || cert.name || 'Sertifikat';
  const getIssuer = (cert: Certificate) =>
    cert.issuer || cert.organization || 'Penerbit Resmi';
  const getDate = (cert: Certificate) =>
    cert.issue_date || cert.date || (cert.year ? String(cert.year) : '');
  const getCredentialLink = (cert: Certificate) =>
    cert.credential_url || cert.certificate_url || cert.url || '';

  // Deteksi otomatis kolom URL gambar sertifikat
  const getImageUrl = (cert: Certificate): string => {
    const direct =
      cert.image_url ||
      cert.file_url ||
      cert.cert_image ||
      cert.gambar ||
      cert.img_url ||
      '';

    if (direct && typeof direct === 'string') return direct;

    const foundKey = Object.entries(cert).find(
      ([key, val]) =>
        typeof val === 'string' &&
        (val.startsWith('http') || val.startsWith('/')) &&
        (key.toLowerCase().includes('image') ||
          key.toLowerCase().includes('img') ||
          key.toLowerCase().includes('file') ||
          key.toLowerCase().includes('cert') ||
          key.toLowerCase().includes('gambar') ||
          key.toLowerCase().includes('url'))
    );

    return foundKey ? (foundKey[1] as string) : '';
  };

  return (
    <>
      {/* Grid Kartu Sertifikat */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => {
          const title = getTitle(cert);
          const issuer = getIssuer(cert);
          const issued = getDate(cert);
          const credUrl = getCredentialLink(cert);
          const imgSrc = getImageUrl(cert);

          return (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm overflow-hidden flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
            >
              <div>
                {/* Preview Gambar Sertifikat */}
                <div className="relative w-full aspect-[16/10] bg-slate-950 overflow-hidden">
                  {imgSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imgSrc}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                      Preview Sertifikat Tidak Tersedia
                    </div>
                  )}
                </div>

                {/* Informasi Singkat Kartu */}
                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                    {issuer}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-cyan-400 transition-colors">
                    {title}
                  </h3>
                  {issued && (
                    <p className="text-xs text-slate-400">
                      Published: <span className="font-mono text-slate-300">{issued}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Aksi Bawah Kartu */}
              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-semibold">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCert(cert);
                  }}
                  className="text-cyan-400 hover:text-cyan-300 transition flex items-center gap-1 cursor-pointer"
                >
                  See Full ↗
                </button>
                {credUrl && (
                  <a
                    href={credUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-400 hover:text-white transition"
                  >
                    Verification
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pop-up Modal Sertifikat Satu Layar Penuh via React Portal */}
      {mounted &&
        selectedCert &&
        createPortal(
          <div
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden shadow-2xl shadow-cyan-950/30 flex flex-col"
            >
              {/* Header Modal */}
              <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-4 flex-shrink-0">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 block truncate">
                    {getIssuer(selectedCert)}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white truncate">
                    {getTitle(selectedCert)}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="h-9 w-9 rounded-full bg-slate-900 border border-slate-700 text-white flex items-center justify-center hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 transition text-sm font-bold flex-shrink-0 cursor-pointer"
                  aria-label="Tutup"
                >
                  ✕
                </button>
              </div>

              {/* Konten Utama: Gambar Sertifikat & Detail */}
              <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">
                <div className="w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 flex items-center justify-center">
                  {getImageUrl(selectedCert) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getImageUrl(selectedCert)}
                      alt={getTitle(selectedCert)}
                      className="w-full max-h-[58vh] object-contain"
                    />
                  ) : (
                    <div className="py-20 text-sm text-slate-500">
                      Gambar sertifikat tidak tersedia.
                    </div>
                  )}
                </div>

                {/* Metadata & Deskripsi */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm bg-slate-950/50 border border-slate-800/70 rounded-xl p-4">
                  <div>
                    <span className="text-slate-400 block text-xs">Publisher</span>
                    <span className="font-semibold text-white">{getIssuer(selectedCert)}</span>
                  </div>
                  {getDate(selectedCert) && (
                    <div>
                      <span className="text-slate-400 block text-xs">Date of Issue</span>
                      <span className="font-mono font-semibold text-cyan-400">
                        {getDate(selectedCert)}
                      </span>
                    </div>
                  )}
                  {selectedCert.credential_id && (
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 block text-xs">ID Kredensial</span>
                      <span className="font-mono text-slate-200">{selectedCert.credential_id}</span>
                    </div>
                  )}
                  {selectedCert.description && (
                    <div className="sm:col-span-2 pt-2 border-t border-slate-800/70">
                      <span className="text-slate-400 block text-xs mb-1">Keterangan</span>
                      <p className="text-slate-200 leading-relaxed whitespace-pre-line">
                        {selectedCert.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Modal */}
              <div className="px-6 py-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-3 flex-shrink-0">
                <div>
                  {getCredentialLink(selectedCert) && (
                    <a
                      href={getCredentialLink(selectedCert)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition"
                    >
                      Open Link Credential ↗
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}