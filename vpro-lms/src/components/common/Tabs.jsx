export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="scroll-thin -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex min-w-max gap-1 border-b border-ink-200" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => onChange(t.id)}
            className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              active === t.id ? 'border-brand-500 text-brand-600' : 'border-transparent text-ink-500 hover:text-ink-800'
            }`}
          >
            {t.icon && <t.icon size={16} />}
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
