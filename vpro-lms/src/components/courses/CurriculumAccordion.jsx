import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Circle, Lock, PlayCircle } from 'lucide-react';
import { modules } from '../../data/modulesData';
import { getSessionsByModule } from '../../data/sessionsData';
import useLMS from '../../hooks/useLMS';

/** Expandable module/lesson list. `compact` is used as the video-page sidebar. */
export default function CurriculumAccordion({ currentSessionId, compact = false, defaultOpenId }) {
  const { isCompleted, moduleProgress } = useLMS();
  const [open, setOpen] = useState(() => new Set([defaultOpenId ?? 'm1']));

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  return (
    <div className={compact ? 'divide-y divide-ink-100' : 'space-y-3'}>
      {modules.map((m) => {
        const list = getSessionsByModule(m.id);
        const prog = moduleProgress.find((p) => p.id === m.id);
        const isOpen = open.has(m.id);
        return (
          <div key={m.id} className={compact ? '' : 'card overflow-hidden'}>
            <button className={`flex w-full items-center gap-3 text-left transition-colors hover:bg-ink-50 ${compact ? 'px-4 py-3' : 'px-5 py-4'}`} onClick={() => toggle(m.id)} aria-expanded={isOpen}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-700">{m.number}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-ink-900">Module {m.number}: {m.title}</span>
                <span className="text-xs text-ink-500">{prog.completed}/{prog.total} lessons · {prog.percent}%</span>
              </span>
              <ChevronDown size={18} className={`shrink-0 text-ink-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <ul className={`border-t border-ink-100 ${compact ? 'max-h-[360px] overflow-y-auto scroll-thin bg-ink-50/50' : 'bg-white'}`}>
                {list.map((s) => {
                  const done = isCompleted(s.id);
                  const current = s.id === currentSessionId;
                  const row = (
                    <>
                      {s.locked ? <Lock size={16} className="shrink-0 text-ink-300" /> : done ? <CheckCircle2 size={18} className="shrink-0 text-emerald-500" /> : current ? <PlayCircle size={18} className="shrink-0 text-brand-500" /> : <Circle size={16} className="shrink-0 text-ink-300" />}
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate text-sm ${current ? 'font-semibold text-brand-700' : s.locked ? 'text-ink-400' : 'text-ink-700'}`}>{s.number}. {s.title}</span>
                        {!compact && s.locked && <span className="text-xs text-ink-400">Upcoming – unlocks after Module 5</span>}
                      </span>
                      <span className="shrink-0 text-xs text-ink-400">{s.duration}</span>
                    </>
                  );
                  const cls = `flex items-center gap-3 px-4 py-2.5 ${compact ? '' : 'sm:px-5'} ${current ? 'bg-brand-50' : ''}`;
                  return (
                    <li key={s.id}>
                      {s.locked ? <div className={`${cls} cursor-not-allowed`}>{row}</div> : <Link to={`/sessions/${s.id}`} className={`${cls} hover:bg-brand-50/60`}>{row}</Link>}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
