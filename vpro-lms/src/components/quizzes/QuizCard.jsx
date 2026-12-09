import { Link } from 'react-router-dom';
import { Clock, FileQuestion, Trophy } from 'lucide-react';
import Badge from '../common/Badge';
import { getModule } from '../../data/modulesData';

export default function QuizCard({ stat }) {
  const { quiz, latest, best, attempts } = stat;
  const attempted = attempts.length > 0;
  return (
    <article className="card flex flex-col p-5 transition-shadow hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><FileQuestion size={22} /></div>
        {attempted ? <Badge tone={latest.passed ? 'success' : 'danger'}>{latest.passed ? 'Passed' : 'Failed'} · {latest.percentage}%</Badge> : <Badge tone="neutral">Not attempted</Badge>}
      </div>
      <h3 className="mt-4 text-base font-semibold">{quiz.title}</h3>
      <p className="muted mt-1 flex-1">{quiz.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500">
        <span className="flex items-center gap-1"><FileQuestion size={13} /> {quiz.questions.length} questions</span>
        <span className="flex items-center gap-1"><Clock size={13} /> {quiz.durationMinutes} min</span>
        <span>{getModule(quiz.moduleId)?.title}</span>
      </div>
      {attempted && <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600"><Trophy size={14} className="text-brand-600" /> Best score {best}% · {attempts.length} {attempts.length === 1 ? 'attempt' : 'attempts'}</p>}
      <div className="mt-4 flex gap-2">
        <Link to={`/quizzes/${quiz.id}/attempt`} className="btn-primary flex-1">{attempted ? 'Retake Quiz' : 'Start Quiz'}</Link>
        {attempted && <Link to={`/quizzes/${quiz.id}/results`} className="btn-secondary flex-1">Results</Link>}
      </div>
    </article>
  );
}
