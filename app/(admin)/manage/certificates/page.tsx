import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { CertificateForm } from './certificateForm';
import { DeleteCertificateButton } from './DeleteCertificateButton';
import { EditCertificateModal } from './EditCertificateModal';

export const revalidate = 0;

export default async function ManageCertificatesPage() {
  const supabase = await createClient();

  const { data: certificates } = await supabase
    .from('certificates')
    .select('*')
    .order('issue_date', { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/manage" className="hover:text-cyan-400 transition">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-cyan-400">Certificates</span>
            </div>
            <h1 className="text-3xl font-bold text-white mt-2">Kelola Sertifikat</h1>
          </div>

          <Link
            href="/manage"
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-200 transition"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Tambah Sertifikat */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Tambah Sertifikat Baru</h2>
              <CertificateForm />
            </div>
          </div>

          {/* Daftar Sertifikat */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Daftar Sertifikat Terdaftar</h2>
              <div className="space-y-4">
                {certificates && certificates.length > 0 ? (
                  certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-slate-950/60 border border-slate-800 gap-4"
                    >
                      <div className="flex items-center gap-4">
                        {(cert.certificate_image || cert.image_url) && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={cert.certificate_image || cert.image_url}
                            alt={cert.title}
                            className="w-16 h-12 rounded object-cover border border-slate-700"
                          />
                        )}
                        <div>
                          <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                          <p className="text-xs text-cyan-400">{cert.issuer}</p>
                          <span className="text-[11px] text-slate-400">{cert.issue_date}</span>
                        </div>
                      </div>

                      {/* Aksi: Edit & Hapus */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <EditCertificateModal certificate={cert} />
                        <DeleteCertificateButton
                          id={cert.id}
                          title={cert.title}
                          imageUrl={cert.certificate_image || cert.image_url}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500">Belum ada sertifikat terdaftar.</p>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}