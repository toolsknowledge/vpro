import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import ProgressBar from '../components/common/ProgressBar';
import SessionList from '../components/sessions/SessionList';
import { sessions } from '../data/sessionsData';
import { modules } from '../data/modulesData';
import useLMS from '../hooks/useLMS';

const PAGE_SIZE = 10;
const moduleOptions = [{ value: 'all', label: 'All modules' }, ...modules.map((m) => ({ value: m.id, label: `Module ${m.number}: ${m.title}` }))];
const statusOptions = [
  { value: 'all', label: 'All sessions' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
];

export default function RecordedSessions() {
  const [params, setParams] = useSearchParams();
  const { completed, completedCount, totalSessions, progress } = useLMS();
  const [moduleId, setModuleId] = useState('all');
  const [status, setStatus] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const query = params.get('q') ?? '';

  const setQuery = (q) => { setParams(q ? { q } : {}, { replace: true }); setVisible(PAGE_SIZE); };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const done = new Set(completed);
    return sessions.filter(
      (s) =>
        (!q || s.title.toLowerCase().includes(q) || String(s.number) === q) &&
        (moduleId === 'all' || s.moduleId === moduleId) &&
        (status === 'all' || (status === 'completed' ? done.has(s.id) : !done.has(s.id))),
    );
  }, [query, moduleId, status, completed]);

  const clear = () => { setParams({}, { replace: true }); setModuleId('all'); setStatus('all'); setVisible(PAGE_SIZE); };
  const filtersActive = query || moduleId !== 'all' || status !== 'all';

  return (
    <div>
      <PageHeader title="Recorded Sessions" subtitle="Watch every class recording inside the LMS and track what you have completed." />
      <div className="card card-pad mb-5">
        <div className="mb-4 flex items-center justify-between text-sm"><span className="font-medium text-ink-700">{completedCount} of {totalSessions} sessions completed</span><span className="font-bold text-brand-600">{progress}%</span></div>
        <ProgressBar value={progress} />
        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px_180px]">
          <SearchInput value={query} onChange={setQuery} placeholder="Search sessions by title…" />
          <Select label="Filter by module" value={moduleId} onChange={(v) => { setModuleId(v); setVisible(PAGE_SIZE); }} options={moduleOptions} />
          <Select label="Filter by status" value={status} onChange={(v) => { setStatus(v); setVisible(PAGE_SIZE); }} options={statusOptions} />
        </div>
      </div>
      <p className="muted mb-3">Showing {Math.min(visible, filtered.length)} of {filtered.length} sessions</p>
      <SessionList sessions={filtered.slice(0, visible)} onClear={filtersActive ? clear : undefined} />
      {visible < filtered.length && (
        <div className="mt-5 text-center"><button className="btn-secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more sessions</button></div>
      )}
    </div>
  );
}
