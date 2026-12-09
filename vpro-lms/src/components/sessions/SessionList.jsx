import EmptyState from '../common/EmptyState';
import SessionRow from './SessionRow';
import useLMS from '../../hooks/useLMS';

export default function SessionList({ sessions, onClear }) {
  const { isCompleted, setSessionCompleted } = useLMS();
  if (!sessions.length) {
    return <EmptyState title="No sessions found" message="Try a different search term or clear the filters." action={onClear && <button className="btn-primary" onClick={onClear}>Clear filters</button>} />;
  }
  return (
    <div className="space-y-3">
      {sessions.map((s) => <SessionRow key={s.id} session={s} completed={isCompleted(s.id)} onToggle={setSessionCompleted} />)}
    </div>
  );
}
