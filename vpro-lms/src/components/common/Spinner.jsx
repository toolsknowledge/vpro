export default function Spinner({ full = false, label = 'Loading…' }) {
  return (
    <div className={`flex items-center justify-center gap-3 text-ink-500 ${full ? 'min-h-screen' : 'py-16'}`} role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-brand-200 border-t-brand-500" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
