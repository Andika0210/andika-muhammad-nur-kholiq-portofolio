interface Skill {
  id: string;
  name: string;
  category: string;
  level?: string;
}

export function SkillGroup({ skills }: { skills: Skill[] }) {
  if (!skills || skills.length === 0) {
    return <p className="text-slate-400 text-sm">Belum ada data keahlian.</p>;
  }

  const grouped = skills.reduce((acc, skill) => {
    acc[skill.category] = acc[skill.category] || [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="rounded-lg border border-slate-900 bg-slate-900/30 p-5">
          <h3 className="text-sm font-semibold tracking-wider text-slate-300 uppercase mb-4">
            {category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <span
                key={skill.id}
                className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 border border-slate-700"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}