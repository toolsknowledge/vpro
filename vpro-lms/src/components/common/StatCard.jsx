const tones = {
  brand: 'bg-brand-50 text-brand-600',
  dark: 'bg-ink-100 text-ink-700',
  success: 'bg-emerald-50 text-emerald-600',
  info: 'bg-sky-50 text-sky-600',
};

export default function StatCard({ icon: Icon, label, value, hint, tone = 'brand' }) {
  return (
    <div className="card flex items-center gap-4 p-5 transition-shadow hover:shadow-lift">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}><Icon size={22} /></div>
      <div className="min-w-0">
        <p className="text-sm text-ink-500">{label}</p>
        <p className="text-2xl font-bold leading-tight text-ink-900">{value}</p>
        {hint && <p className="truncate text-xs text-ink-400">{hint}</p>}
      </div>
    </div>
  );
}
