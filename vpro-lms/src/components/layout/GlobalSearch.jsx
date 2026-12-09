import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardCheck, FileText, PlayCircle, Search, X } from 'lucide-react';
import { sessions } from '../../data/sessionsData';
import { materials } from '../../data/materialsData';
import { quizzes } from '../../data/quizzesData';
import useClickOutside from '../../hooks/useClickOutside';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  useClickOutside(ref, () => { setOpen(false); setMobileOpen(false); }, open || mobileOpen);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return [
      ...sessions.filter((s) => s.title.toLowerCase().includes(q)).slice(0, 4).map((s) => ({ key: s.id, label: s.title, kind: 'Session', to: `/sessions/${s.id}`, icon: PlayCircle })),
      ...quizzes.filter((x) => x.title.toLowerCase().includes(q)).map((x) => ({ key: x.id, label: x.title, kind: 'Quiz', to: '/quizzes', icon: ClipboardCheck })),
      ...materials.filter((x) => x.title.toLowerCase().includes(q)).map((x) => ({ key: x.id, label: x.title, kind: 'Material', to: '/materials', icon: FileText })),
    ].slice(0, 8);
  }, [query]);

  const go = (to) => {
    navigate(to);
    setQuery('');
    setOpen(false);
    setMobileOpen(false);
  };
  const submit = (e) => {
    e.preventDefault();
    if (results[0]) go(results[0].to);
    else if (query.trim()) go(`/sessions?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div ref={ref} className="relative">
      <button className="btn-ghost !px-2.5 md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Search">
        {mobileOpen ? <X size={20} /> : <Search size={20} />}
      </button>
      <form
        onSubmit={submit}
        className={`${mobileOpen ? 'fixed inset-x-0 top-[72px] border-b border-ink-100 bg-white p-3 shadow-lift' : 'hidden'} md:static md:block md:w-64 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:w-80`}
      >
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            className="input !rounded-full !bg-ink-50 !pl-10"
            placeholder="Search sessions, quizzes, PDFs…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            aria-label="Search"
          />
        </div>
        {open && query.trim().length >= 2 && (
          <div className="absolute left-3 right-3 top-full mt-2 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-lift md:left-0 md:right-0 md:top-[calc(100%+4px)]">
            {results.length === 0 ? (
              <p className="px-4 py-5 text-center text-sm text-ink-500">No results for “{query}”</p>
            ) : (
              <ul className="max-h-80 overflow-y-auto py-1">
                {results.map((r) => (
                  <li key={r.key}>
                    <button type="button" onClick={() => go(r.to)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-brand-50">
                      <r.icon size={16} className="shrink-0 text-brand-600" />
                      <span className="min-w-0 flex-1 truncate text-sm text-ink-800">{r.label}</span>
                      <span className="text-xs text-ink-400">{r.kind}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
