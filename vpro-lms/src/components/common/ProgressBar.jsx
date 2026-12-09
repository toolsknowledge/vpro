import { clamp } from '../../utils/format';

const sizes = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-3' };

export default function ProgressBar({ value = 0, size = 'md', tone = 'brand', showLabel = false, className = '' }) {
  const v = clamp(value);
  const color = tone === 'success' ? 'bg-emerald-500' : 'bg-gradient-to-r from-brand-400 to-brand-600';
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`w-full overflow-hidden rounded-full bg-ink-100 ${sizes[size]}`} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${v}%` }} />
      </div>
      {showLabel && <span className="w-10 shrink-0 text-right text-xs font-semibold text-ink-700">{v}%</span>}
    </div>
  );
}
