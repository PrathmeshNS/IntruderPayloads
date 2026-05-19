export const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-10 text-center">
    <h2 className="bg-gradient-to-r from-white via-cyanGlow to-blueGlow bg-clip-text text-4xl font-bold text-transparent">{title}</h2>
    <p className="mt-2 text-slate-300">{subtitle}</p>
  </div>
);
