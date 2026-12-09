import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Layers, User } from 'lucide-react';
import CourseThumbnail from '../common/CourseThumbnail';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import useLMS from '../../hooks/useLMS';
import { formatDate } from '../../utils/format';

export default function CourseCard({ course }) {
  const { progress, completedCount, pendingCount, totalSessions } = useLMS();
  return (
    <Link to={`/courses/${course.id}`} className="card group block overflow-hidden transition-shadow hover:shadow-lift">
      <div className="flex flex-col md:flex-row">
        <CourseThumbnail className="h-44 w-full shrink-0 md:h-auto md:w-72" />
        <div className="flex-1 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="success">{course.status}</Badge>
            <Badge tone="neutral">{course.level}</Badge>
          </div>
          <h2 className="mt-3 text-xl font-bold group-hover:text-brand-700">{course.title}</h2>
          <p className="muted mt-1.5 line-clamp-2">{course.description}</p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink-600 lg:grid-cols-4">
            <span className="flex items-center gap-1.5"><User size={14} className="text-ink-400" /> {course.instructor}</span>
            <span className="flex items-center gap-1.5"><CalendarDays size={14} className="text-ink-400" /> {course.durationDays} Days</span>
            <span className="flex items-center gap-1.5"><Layers size={14} className="text-ink-400" /> {totalSessions} Sessions</span>
            <span className="text-ink-500">Enrolled {formatDate(course.enrollmentDate)}</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <span><b className="text-ink-900">{completedCount}</b> <span className="text-ink-500">completed</span></span>
            <span><b className="text-ink-900">{pendingCount}</b> <span className="text-ink-500">pending</span></span>
          </div>
          <div className="mt-3 flex items-center gap-4">
            <ProgressBar value={progress} showLabel className="flex-1" />
            <span className="btn-primary btn-sm hidden sm:inline-flex">Open course <ArrowRight size={14} /></span>
          </div>
        </div>
      </div>
    </Link>
  );
}
