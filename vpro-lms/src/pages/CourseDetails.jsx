import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, ClipboardCheck, FileText, LayoutList, PlayCircle, ListTree } from 'lucide-react';
import GithubIcon from '../components/common/GithubIcon';
import CourseThumbnail from '../components/common/CourseThumbnail';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Tabs from '../components/common/Tabs';
import EmptyState from '../components/common/EmptyState';
import CourseOverview from '../components/courses/CourseOverview';
import CurriculumAccordion from '../components/courses/CurriculumAccordion';
import RepositoryCard from '../components/courses/RepositoryCard';
import SessionList from '../components/sessions/SessionList';
import QuizCard from '../components/quizzes/QuizCard';
import MaterialList from '../components/materials/MaterialList';
import { getCourse } from '../data/coursesData';
import { sessions } from '../data/sessionsData';
import { materials } from '../data/materialsData';
import useLMS from '../hooks/useLMS';

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutList },
  { id: 'curriculum', label: 'Curriculum', icon: ListTree },
  { id: 'sessions', label: 'Recorded Sessions', icon: PlayCircle },
  { id: 'quizzes', label: 'Quizzes', icon: ClipboardCheck },
  { id: 'materials', label: 'Materials', icon: FileText },
  { id: 'repository', label: 'Repository', icon: GithubIcon },
];

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const [params, setParams] = useSearchParams();
  const { progress, completedCount, totalSessions, quizStats } = useLMS();
  const active = tabs.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'overview';
  const visibleSessions = useMemo(() => sessions.filter((s) => !s.locked), []);

  if (!course) {
    return <EmptyState icon={BookOpen} title="Course not found" message="This course doesn't exist or you are not enrolled in it." action={<Link to="/courses" className="btn-primary">Back to My Courses</Link>} />;
  }

  return (
    <div className="space-y-6">
      <section className="card overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <CourseThumbnail className="h-40 w-full shrink-0 md:h-auto md:w-60" />
          <div className="flex-1 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2"><Badge tone="success">{course.status}</Badge><Badge tone="neutral">{course.durationDays} Days</Badge></div>
            <h1 className="mt-2 text-xl font-bold sm:text-2xl">{course.title}</h1>
            <p className="muted mt-1">Instructor: {course.instructor} · {completedCount} of {totalSessions} sessions completed</p>
            <ProgressBar value={progress} size="lg" showLabel className="mt-4 max-w-xl" />
          </div>
        </div>
      </section>

      <Tabs tabs={tabs} active={active} onChange={(id) => setParams(id === 'overview' ? {} : { tab: id }, { replace: true })} />

      <div role="tabpanel">
        {active === 'overview' && <CourseOverview course={course} />}
        {active === 'curriculum' && <CurriculumAccordion defaultOpenId="m3" />}
        {active === 'sessions' && (
          <>
            <p className="muted mb-4">{visibleSessions.length} sessions available. Open the full <Link to="/sessions" className="font-semibold text-brand-600 hover:underline">Recorded Sessions</Link> page to search and filter.</p>
            <SessionList sessions={visibleSessions.slice(0, 12)} />
            <div className="mt-4 text-center"><Link to="/sessions" className="btn-secondary">View all sessions</Link></div>
          </>
        )}
        {active === 'quizzes' && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{quizStats.perQuiz.map((s) => <QuizCard key={s.quiz.id} stat={s} />)}</div>}
        {active === 'materials' && <MaterialList materials={materials} compact />}
        {active === 'repository' && <RepositoryCard />}
      </div>
    </div>
  );
}
