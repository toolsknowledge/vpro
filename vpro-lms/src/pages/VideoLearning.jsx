import { useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock, Lock, RotateCcw, Target, Video } from 'lucide-react';
import VideoPlayer from '../components/sessions/VideoPlayer';
import CurriculumAccordion from '../components/courses/CurriculumAccordion';
import MaterialList from '../components/materials/MaterialList';
import EmptyState from '../components/common/EmptyState';
import Badge from '../components/common/Badge';
import { getSession, sessions } from '../data/sessionsData';
import { getModule } from '../data/modulesData';
import { getMaterialsForModule } from '../data/materialsData';
import { formatDate } from '../utils/format';
import useLMS from '../hooks/useLMS';

export default function VideoLearning() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { isCompleted, setSessionCompleted, markWatched, logActivity } = useLMS();
  const session = getSession(sessionId);
  const lastLogged = useRef(null);

  useEffect(() => {
    if (!session || session.locked) return;
    markWatched(session.id);
    if (lastLogged.current !== session.id) {
      lastLogged.current = session.id;
      logActivity('watch', `Watched ${session.title} Session`);
    }
  }, [session, markWatched, logActivity]);

  if (!session) {
    return <EmptyState icon={Video} title="Session not found" message="This recording doesn't exist." action={<Link to="/sessions" className="btn-primary">Browse sessions</Link>} />;
  }
  if (session.locked) {
    return <EmptyState icon={Lock} title="This session is locked" message={`Session ${session.number} is scheduled for ${formatDate(session.date)} and unlocks after you complete the previous modules.`} action={<Link to="/sessions" className="btn-primary">Back to sessions</Link>} />;
  }

  const index = sessions.findIndex((s) => s.id === session.id);
  const prev = sessions[index - 1];
  const next = sessions[index + 1];
  const nextAvailable = next && !next.locked;
  const done = isCompleted(session.id);
  const module = getModule(session.moduleId);

  const toggleDone = () => {
    setSessionCompleted(session.id, !done);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="order-2 lg:order-1">
        <div className="card overflow-hidden lg:sticky lg:top-24">
          <div className="border-b border-ink-100 px-4 py-3.5"><h2 className="text-sm font-semibold">Course Curriculum</h2></div>
          <div className="lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto scroll-thin">
            <CurriculumAccordion compact currentSessionId={session.id} defaultOpenId={session.moduleId} key={session.moduleId} />
          </div>
        </div>
      </aside>

      <div className="order-1 min-w-0 space-y-6 lg:order-2">
        <VideoPlayer videoId={session.videoId} title={session.title} />

        <section className="card card-pad">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="neutral">{module?.title}</Badge>
            {done ? <Badge tone="success" icon={CheckCircle2}>Completed</Badge> : <Badge tone="brand">In progress</Badge>}
          </div>
          <h1 className="mt-2 text-xl font-bold sm:text-2xl">Session {session.number}: {session.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">{session.description}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <button className="btn-secondary" disabled={!prev} onClick={() => navigate(`/sessions/${prev.id}`)}><ChevronLeft size={16} /> Previous</button>
            <button className="btn-secondary" disabled={!nextAvailable} onClick={() => navigate(`/sessions/${next.id}`)}>Next <ChevronRight size={16} /></button>
            <button className={`${done ? 'btn-secondary' : 'btn-primary'} col-span-2 sm:ml-auto sm:col-span-1`} onClick={toggleDone}>
              {done ? <><RotateCcw size={16} /> Mark as Pending</> : <><CheckCircle2 size={16} /> Mark as Completed</>}
            </button>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="card card-pad">
            <h2 className="mb-4 text-base font-semibold">Session information</h2>
            <dl className="space-y-3 text-sm">
              {[
                [Video, 'Module', `Module ${module?.number}: ${module?.title}`],
                [Clock, 'Duration', `${session.duration} min`],
                [CalendarDays, 'Recorded on', formatDate(session.date)],
              ].map(([Icon, k, v]) => (
                <div key={k} className="flex items-center gap-3"><Icon size={16} className="text-brand-600" /><dt className="w-24 text-ink-500">{k}</dt><dd className="font-medium text-ink-800">{v}</dd></div>
              ))}
            </dl>
          </section>
          <section className="card card-pad">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold"><Target size={18} className="text-brand-600" /> Learning objectives</h2>
            <ul className="space-y-2.5">
              {session.objectives.map((o) => <li key={o} className="flex gap-2.5 text-sm text-ink-700"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />{o}</li>)}
            </ul>
          </section>
        </div>

        <section>
          <h2 className="mb-3 text-base font-semibold">Related PDF resources</h2>
          <MaterialList materials={getMaterialsForModule(session.moduleId)} compact />
        </section>
      </div>
    </div>
  );
}
