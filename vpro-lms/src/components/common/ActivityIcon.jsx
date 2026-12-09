import { CheckCircle2, ClipboardCheck, Download, PlayCircle } from 'lucide-react';

const map = {
  session: { icon: CheckCircle2, cls: 'bg-emerald-50 text-emerald-600' },
  quiz: { icon: ClipboardCheck, cls: 'bg-brand-50 text-brand-600' },
  download: { icon: Download, cls: 'bg-sky-50 text-sky-600' },
  watch: { icon: PlayCircle, cls: 'bg-ink-100 text-ink-600' },
};

export default function ActivityIcon({ type, size = 36 }) {
  const { icon: Icon, cls } = map[type] ?? map.watch;
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-xl ${cls}`} style={{ width: size, height: size }}>
      <Icon size={size * 0.5} />
    </span>
  );
}
