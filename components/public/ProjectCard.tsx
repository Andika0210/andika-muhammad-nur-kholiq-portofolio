'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export function ProjectCard({ project }: { project: Record<string, any> }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Pastikan portal hanya dirender di sisi client (browser)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Kunci scroll halaman belakang & dukung tombol ESC saat pop-up terbuka
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Ambil teks deskripsi
  const projectText: string =
    project.short_description ||
    project.description ||
    project.summary ||
    project.content ||
    '';

  // Normalisasi Tech Stack
  const rawTech =
    project.tech_stack ||
    project.tech ||
    project.technologies ||
    project.skills ||
    [];

  const tags: string[] = Array.isArray(rawTech)
    ? rawTech
    : typeof rawTech === 'string'
    ? rawTech.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <>
      {/* 1. Kartu Proyek Depan */}
      <div className="group relative w-full rounded-2xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-sm overflow-hidden flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300">
        <div>
          {/* Gambar Proyek & Badge Kategori */}
          <div className="relative w-full h-48 overflow-hidden bg-slate-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                project.image_url ||
                project.image ||
                project.thumbnail ||
                'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
              }
              alt={project.title || 'Thumbnail Proyek'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {(project.category || project.kategori) && (
              <span className="absolute top-3 right-3 px-2.5 py-1 text-[11px] font-semibold tracking-wide rounded-full bg-slate-950/80 border border-cyan-500/40 text-cyan-400 backdrop-blur-md shadow-sm">
                {project.category || project.kategori}
              </span>
            )}
          </div>

          {/* Judul & Ringkasan Deskripsi */}
          <div className="p-5">
            {(project.year || project.tahun) && (
              <span className="text-[11px] font-mono font-medium text-slate-500 block mb-1">
                {project.year || project.tahun}
              </span>
            )}
            <h3 className="text-base font-bold text-white tracking-tight leading-snug group-hover:text-cyan-400 transition-colors">
              {project.title || project.name || 'Untitled Project'}
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed mt-2.5 line-clamp-3">
              {projectText || 'Tidak ada deskripsi singkat.'}
            </p>
          </div>
        </div>

        {/* Tech Stack & Footer Action */}
        <div className="p-5 pt-0 mt-auto space-y-4">
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 4).map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60"
                >
                  {tech}
                </span>
              ))}
              {tags.length > 4 && (
                <span className="px-1.5 py-0.5 text-[10px] text-slate-400">
                  +{tags.length - 4}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800/60 text-xs font-semibold">
            <div className="flex items-center gap-3">
              {(project.demo_url || project.demo) && (
                <a
                  href={project.demo_url || project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 transition flex items-center gap-1"
                >
                  See More... ↗
                </a>
              )}
              {(project.github_url || project.github) && (
                <a
                  href={project.github_url || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition flex items-center gap-1"
                >
                  Repository ↗
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-cyan-400 hover:text-cyan-300 transition ml-auto font-medium cursor-pointer"
            >
              Detail Project →
            </button>
          </div>
        </div>
      </div>

      {/* 2. Pop-up Modal Satu Layar Penuh via React Portal */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md"
          >
            {/* Kontainer Modal Lebar & Nyaman Dibaca */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl shadow-cyan-950/30 flex flex-col"
            >
              {/* Header Banner */}
              <div className="relative w-full h-52 sm:h-64 bg-slate-950 flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    project.image_url ||
                    project.image ||
                    project.thumbnail ||
                    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
                  }
                  alt={project.title || 'Project banner'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-slate-950/85 border border-slate-700 text-white flex items-center justify-center hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 transition text-sm font-bold cursor-pointer"
                  aria-label="Tutup"
                >
                  ✕
                </button>

                {(project.category || project.kategori) && (
                  <span className="absolute bottom-4 left-6 sm:left-8 px-3 py-1 text-xs font-semibold rounded-full bg-slate-950/90 border border-cyan-500/40 text-cyan-400 backdrop-blur-md">
                    {project.category || project.kategori}
                  </span>
                )}
              </div>

              {/* Area Isi yang Dapat Di-scroll dengan Nyaman */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
                <div>
                  {(project.year || project.tahun) && (
                    <span className="text-xs font-mono text-cyan-400 font-semibold block mb-1.5">
                      Years of Development: {project.year || project.tahun}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                    {project.title || project.name}
                  </h2>
                </div>

                {/* Rincian Paragraf Utuh */}
                <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed border-t border-b border-slate-800/80 py-5">
                  {projectText ? (
                    projectText.split('\n\n').map((para, i) => (
                      <p key={i} className="text-slate-200 leading-relaxed whitespace-pre-line">
                        {para}
                      </p>
                    ))
                  ) : (
                    <p className="text-slate-500 italic">Tidak ada rincian deskripsi untuk proyek ini.</p>
                  )}
                </div>

                {/* Teknologi & Perangkat */}
                {tags.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Technology & Devices
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800/90 text-cyan-300 border border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Modal Tetap di Bawah */}
              <div className="px-6 sm:px-8 py-4 bg-slate-950/70 border-t border-slate-800 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  {(project.demo_url || project.demo) && (
                    <a
                      href={project.demo_url || project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition"
                    >
                      See Documentation ↗
                    </a>
                  )}
                  {(project.github_url || project.github) && (
                    <a
                      href={project.github_url || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
                    >
                      Repository ↗
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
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