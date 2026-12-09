import ActivityIcon from '../common/ActivityIcon';
import { timeAgo } from '../../utils/format';

export default function RecentActivity({ items, limit = 5, title = 'Recent Activity' }) {
  const list = items.slice(0, limit);
  return (
    <section className="card card-pad">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      {list.length === 0 ? (
        <p className="muted py-6 text-center">No activity yet. Start a session to see it here.</p>
      ) : (
        <ul className="space-y-4">
          {list.map((a) => (
            <li key={a.id} className="flex items-center gap-3">
              <ActivityIcon type={a.type} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-800">{a.title}</p>
                <p className="text-xs text-ink-400">{timeAgo(a.at)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
