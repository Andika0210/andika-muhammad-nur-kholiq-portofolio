interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  return (
    <main className="p-8">
      <h1>Detail Proyek: {params.slug}</h1>
    </main>
  );
}