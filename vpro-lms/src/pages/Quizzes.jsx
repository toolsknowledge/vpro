import { ClipboardCheck, Target, Trophy } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/common/StatCard';
import QuizCard from '../components/quizzes/QuizCard';
import useLMS from '../hooks/useLMS';
import { PASS_PERCENT } from '../utils/constants';

export default function Quizzes() {
  const { quizStats } = useLMS();
  return (
    <div>
      <PageHeader title="Quizzes & Assessments" subtitle={`Test your knowledge module by module. Pass mark is ${PASS_PERCENT}%.`} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Trophy} tone="info" label="Average score" value={`${quizStats.average}%`} />
        <StatCard icon={ClipboardCheck} tone="success" label="Quizzes attempted" value={quizStats.attempted} />
        <StatCard icon={Target} tone="dark" label="Quizzes pending" value={quizStats.pending} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {quizStats.perQuiz.map((s) => <QuizCard key={s.quiz.id} stat={s} />)}
      </div>
    </div>
  );
}
