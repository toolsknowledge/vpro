import { useRef, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { notifications } from '../../data/activitiesData';
import useClickOutside from '../../hooks/useClickOutside';
import useLMS from '../../hooks/useLMS';
import { timeAgo } from '../../utils/format';

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { notificationsRead, setNotificationsRead } = useLMS();
  useClickOutside(ref, () => setOpen(false), open);

  return (
    <div ref={ref} className="relative">
      <button className="btn-ghost relative !px-2.5" onClick={() => setOpen((o) => !o)} aria-label="Notifications" aria-expanded={open}>
        <Bell size={20} />
        {!notificationsRead && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-500" />}
      </button>
      {open && (
        <div className="fade-up fixed inset-x-3 top-[76px] z-40 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-lift sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80">
          <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3">
            <p className="text-sm font-semibold">Notifications</p>
            <button className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline disabled:text-ink-400" disabled={notificationsRead} onClick={() => setNotificationsRead(true)}>
              <CheckCheck size={14} /> Mark all read
            </button>
          </div>
          <ul>
            {notifications.map((n) => (
              <li key={n.id} className="flex gap-3 border-b border-ink-50 px-4 py-3 last:border-0">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${notificationsRead ? 'bg-ink-200' : 'bg-brand-500'}`} />
                <div>
                  <p className="text-sm text-ink-800">{n.title}</p>
                  <p className="text-xs text-ink-400">{timeAgo(n.at)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
