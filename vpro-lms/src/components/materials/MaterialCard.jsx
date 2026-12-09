import { CalendarDays, Download, Eye, FileText, HardDrive } from 'lucide-react';
import Badge from '../common/Badge';
import { getModule } from '../../data/modulesData';
import { formatDate, formatKB } from '../../utils/format';

export default function MaterialCard({ material, onDownload, onPreview, compact = false }) {
  const moduleName = getModule(material.moduleId)?.title ?? 'General';
  return (
    <article className="card flex flex-col gap-4 p-4 transition-shadow hover:shadow-lift sm:flex-row sm:items-center">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500"><FileText size={24} /></div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-ink-900 sm:text-base">{material.title}</h3>
        {!compact && <p className="mt-0.5 line-clamp-1 text-xs text-ink-500">{material.description}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-500">
          <Badge tone="brand">{moduleName}</Badge>
          <span className="flex items-center gap-1"><FileText size={12} /> {material.type} · {material.pages} {material.pages === 1 ? 'page' : 'pages'}</span>
          <span className="flex items-center gap-1"><HardDrive size={12} /> {formatKB(material.sizeKB)}</span>
          <span className="flex items-center gap-1"><CalendarDays size={12} /> {formatDate(material.uploaded)}</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="btn-secondary btn-sm flex-1 sm:flex-none" onClick={() => onPreview(material)}><Eye size={14} /> Preview</button>
        <button className="btn-primary btn-sm flex-1 sm:flex-none" onClick={() => onDownload(material)}><Download size={14} /> Download</button>
      </div>
    </article>
  );
}
