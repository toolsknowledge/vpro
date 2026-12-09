import { CheckCircle2, User } from 'lucide-react';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import { modules } from '../../data/modulesData';
import { instructor } from '../../data/studentData';
import useLMS from '../../hooks/useLMS';

const outcomes = [
  'Build responsive websites with HTML5, CSS3, Flexbox and Grid',
  'Write modern JavaScript (ES6+) and work with async APIs',
  'Create single-page apps with ReactJS, hooks and routing',
  'Develop secure REST APIs with NodeJS and ExpressJS',
  'Model and query data with MongoDB and Mongoose',
  'Plan, build and deploy a complete full stack project',
];

export default function CourseOverview({ course }) {
  const { moduleProgress } = useLMS();
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <section className="card card-pad">
          <h2 className="text-base font-semibold">About this course</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">{course.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">{course.tags.map((t) => <Badge key={t} tone="brand">{t}</Badge>)}</div>
        </section>
        <section className="card card-pad">
          <h2 className="mb-4 text-base font-semibold">What you will learn</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {outcomes.map((o) => <li key={o} className="flex gap-2.5 text-sm text-ink-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />{o}</li>)}
          </ul>
        </section>
      </div>
      <div className="space-y-6">
        <section className="card card-pad">
          <h2 className="mb-4 text-base font-semibold">Your instructor</h2>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-800 text-white"><User size={22} /></span>
            <div><p className="text-sm font-semibold">{instructor.name}</p><p className="text-xs text-ink-500">{instructor.title}</p></div>
          </div>
        </section>
        <section className="card card-pad">
          <h2 className="mb-4 text-base font-semibold">Module progress</h2>
          <ul className="space-y-4">
            {moduleProgress.map((m) => (
              <li key={m.id}>
                <div className="mb-1 flex justify-between text-xs"><span className="font-medium text-ink-700">{m.title}</span><span className="text-ink-500">{m.completed}/{m.total}</span></div>
                <ProgressBar value={m.percent} size="sm" />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-400">{modules.length} modules in total</p>
        </section>
      </div>
    </div>
  );
}
