import { Link } from 'react-router-dom';
import { CalendarClock, ClipboardList, Video } from 'lucide-react';
import { upcomingActivities } from '../../data/activitiesData';

export default function UpcomingActivities() {
  return (
    <section className="card card-pad">
      <h2 className="mb-4 text-base font-semibold">Upcoming Learning Activities</h2>
      <ul className="space-y-3">
        {upcomingActivities.map((u) => {
          const Icon = u.type === 'quiz' ? ClipboardList : Video;
          const body = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon size={18} /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink-800">{u.title}</span>
                <span className="flex items-center gap-1 text-xs text-ink-400"><CalendarClock size={12} /> {u.when}</span>
              </span>
            </>
          );
          return (
            <li key={u.id}>
              {u.to ? (
                <Link to={u.to} className="flex items-center gap-3 rounded-xl border border-ink-100 p-3 transition-colors hover:border-brand-200 hover:bg-brand-50/40">{body}</Link>
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-ink-100 p-3">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
