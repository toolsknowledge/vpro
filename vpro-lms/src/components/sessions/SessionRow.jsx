import { Link } from 'react-router-dom';
import { CalendarDays, CheckCircle2, Clock, Lock, Play, RotateCcw } from 'lucide-react';
import Badge from '../common/Badge';
import { getModule } from '../../data/modulesData';
import { formatDate } from '../../utils/format';

export default function SessionRow({ session, completed, onToggle }) {
  const module = getModule(session.moduleId);
  const locked = session.locked;
  return (
    <article className="card flex flex-col gap-4 p-4 transition-shadow hover:shadow-lift sm:flex-row sm:items-center">
      <Link
        to={locked ? '#' : `/sessions/${session.id}`}
        onClick={(e) => locked && e.preventDefault()}
        className={`relative flex h-20 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-ink-800 to-ink-700 sm:w-36 ${locked ? 'cursor-not-allowed opacity-70' : ''}`}
        aria-label={`Open ${session.title}`}
        tabIndex={locked ? -1 : 0}
      >
        <span className="absolute left-2 top-2 rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold text-white">#{session.number}</span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg">{locked ? <Lock size={18} /> : <Play size={18} className="ml-0.5" fill="currentColor" />}</span>
        <span className="absolute bottom-1.5 right-2 rounded bg-black/60 px-1.5 text-[10px] font-medium text-white">{session.duration}</span>
      </Link>

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <Badge tone="neutral">{module?.title}</Badge>
          {locked ? <Badge tone="neutral" icon={Lock}>Locked</Badge> : completed ? <Badge tone="success" icon={CheckCircle2}>Completed</Badge> : <Badge tone="brand">Pending</Badge>}
        </div>
        <h3 className="truncate text-sm font-semibold text-ink-900 sm:text-base">Session {session.number}: {session.title}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500">
          <span className="flex items-center gap-1"><Clock size={13} /> {session.duration} min</span>
          <span className="flex items-center gap-1"><CalendarDays size={13} /> {locked ? 'Scheduled ' : ''}{formatDate(session.date)}</span>
        </p>
      </div>

      <div className="flex shrink-0 gap-2">
        {locked ? (
          <button className="btn-secondary btn-sm w-full sm:w-auto" disabled><Lock size={14} /> Locked</button>
        ) : (
          <>
            <Link to={`/sessions/${session.id}`} className="btn-primary btn-sm flex-1 sm:flex-none"><Play size={14} fill="currentColor" /> {completed ? 'Rewatch' : 'Watch'}</Link>
            <button className="btn-secondary btn-sm flex-1 sm:flex-none" onClick={() => onToggle(session.id, !completed)}>
              {completed ? <><RotateCcw size={14} /> Undo</> : <><CheckCircle2 size={14} /> Complete</>}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
