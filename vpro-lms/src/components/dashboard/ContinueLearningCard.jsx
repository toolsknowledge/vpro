import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, User } from 'lucide-react';
import CourseThumbnail from '../common/CourseThumbnail';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import { courses } from '../../data/coursesData';
import { getNextSession } from '../../utils/progress';
import useLMS from '../../hooks/useLMS';

const course = courses[0];

export default function ContinueLearningCard() {
  const { progress, completedCount, pendingCount, totalSessions, completed } = useLMS();
  const next = getNextSession(completed);

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-ink-100 px-5 py-4 sm:px-6"><h2 className="text-base font-semibold">Continue Learning</h2></div>
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
        <CourseThumbnail className="h-36 w-full shrink-0 rounded-xl sm:h-auto sm:w-48" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold">{course.title}</h3>
            <Badge tone="success">{course.status}</Badge>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500"><User size={14} /> {course.instructor}</p>
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-xs"><span className="font-medium text-ink-600">Course progress</span><span className="font-bold text-brand-600">{progress}%</span></div>
            <ProgressBar value={progress} size="lg" />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[['Total', totalSessions], ['Completed', completedCount], ['Remaining', pendingCount]].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-ink-50 px-2 py-2.5"><dt className="text-xs text-ink-500">{k} sessions</dt><dd className="text-lg font-bold text-ink-900">{v}</dd></div>
            ))}
          </dl>
          {next && <p className="mt-4 truncate text-xs text-ink-500">Up next: <span className="font-semibold text-ink-700">Session {next.number} – {next.title}</span></p>}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link to={next ? `/sessions/${next.id}` : '/sessions'} className="btn-primary"><PlayCircle size={18} /> Continue Learning</Link>
            <Link to={`/courses/${course.id}`} className="btn-secondary">View Course Details <ArrowRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
