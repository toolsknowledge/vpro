import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, CircleHelp, RotateCcw, Trophy, XCircle } from 'lucide-react';
import Badge from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import { getQuiz } from '../data/quizzesData';
import { formatClock, formatDate } from '../utils/format';
import { PASS_PERCENT } from '../utils/constants';
import useLMS from '../hooks/useLMS';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'correct', label: 'Correct' },
  { id: 'wrong', label: 'Wrong' },
  { id: 'skipped', label: 'Unanswered' },
];

export default function QuizResults() {
  const { quizId } = useParams();
  const [params] = useSearchParams();
  const { attempts } = useLMS();
  const [filter, setFilter] = useState('all');
  const quiz = getQuiz(quizId);
  const mine = attempts.filter((a) => a.quizId === quizId).sort((a, b) => b.date.localeCompare(a.date));
  const attempt = mine.find((a) => a.id === params.get('attempt')) ?? mine[0];

  if (!quiz || !attempt) {
    return <EmptyState icon={Trophy} title="No results yet" message="Attempt this quiz to see your results here." action={<Link to={quiz ? `/quizzes/${quiz.id}/attempt` : '/quizzes'} className="btn-primary">{quiz ? 'Start quiz' : 'Browse quizzes'}</Link>} />;
  }

  const stats = [
    ['Total Questions', attempt.total, 'text-ink-900'],
    ['Correct', attempt.correct, 'text-emerald-600'],
    ['Wrong', attempt.wrong, 'text-red-600'],
    ['Unanswered', attempt.unanswered, 'text-ink-500'],
    ['Obtained Marks', `${attempt.marks}/${attempt.total}`, 'text-ink-900'],
    ['Percentage', `${attempt.percentage}%`, 'text-brand-600'],
  ];
  const state = (i) => {
    const a = attempt.answers[i];
    return a === null || a === undefined ? 'skipped' : a === quiz.questions[i].answer ? 'correct' : 'wrong';
  };
  const reviewed = quiz.questions.map((q, i) => ({ q, i, s: state(i) })).filter((x) => filter === 'all' || x.s === filter);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className={`card overflow-hidden`}>
        <div className={`flex flex-col items-center gap-3 px-6 py-8 text-center sm:flex-row sm:text-left ${attempt.passed ? 'bg-emerald-50' : 'bg-red-50'}`}>
          <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-white ${attempt.passed ? 'bg-emerald-500' : 'bg-red-500'}`}>{attempt.passed ? <Trophy size={36} /> : <XCircle size={36} />}</div>
          <div className="flex-1">
            <Badge tone={attempt.passed ? 'success' : 'danger'}>{attempt.passed ? 'PASSED' : 'FAILED'}</Badge>
            <h1 className="mt-1 text-xl font-bold sm:text-2xl">{quiz.title}</h1>
            <p className="muted">{attempt.passed ? 'Great job! You cleared this assessment.' : `You need ${PASS_PERCENT}% to pass. Review the answers below and try again.`}</p>
            <p className="mt-1 text-xs text-ink-500">Attempted {formatDate(attempt.date)} · Time taken {formatClock(attempt.timeTaken)}</p>
          </div>
          <div className="text-center"><p className="text-4xl font-extrabold text-ink-900">{attempt.percentage}%</p></div>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-ink-100 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([k, v, cls]) => (
            <div key={k} className="bg-white px-4 py-4 text-center"><dd className={`text-xl font-bold ${cls}`}>{v}</dd><dt className="text-xs text-ink-500">{k}</dt></div>
          ))}
        </dl>
        <div className="flex flex-col gap-2 p-5 sm:flex-row">
          <Link to={`/quizzes/${quiz.id}/attempt`} className="btn-primary"><RotateCcw size={16} /> Retake Quiz</Link>
          <Link to="/quizzes" className="btn-secondary">All Quizzes</Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">Review your answers</h2>
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button key={f.id} onClick={() => setFilter(f.id)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${filter === f.id ? 'bg-ink-800 text-white' : 'bg-white text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50'}`}>{f.label}</button>
            ))}
          </div>
        </div>
        {reviewed.length === 0 && <EmptyState title="Nothing to show" message="No questions match this filter." />}
        <ol className="space-y-4">
          {reviewed.map(({ q, i, s }) => (
            <li key={i} className="card card-pad">
              <div className="mb-3 flex items-start gap-3">
                {s === 'correct' ? <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={20} /> : s === 'wrong' ? <XCircle className="mt-0.5 shrink-0 text-red-500" size={20} /> : <CircleHelp className="mt-0.5 shrink-0 text-ink-400" size={20} />}
                <h3 className="text-sm font-semibold sm:text-base">Q{i + 1}. {q.question}</h3>
              </div>
              <ul className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isAnswer = oi === q.answer;
                  const isMine = attempt.answers[i] === oi;
                  const cls = isAnswer ? 'border-emerald-300 bg-emerald-50' : isMine ? 'border-red-300 bg-red-50' : 'border-ink-100';
                  return (
                    <li key={oi} className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${cls}`}>
                      <span className="w-5 shrink-0 text-xs font-bold text-ink-500">{String.fromCharCode(65 + oi)}</span>
                      <span className="min-w-0 flex-1 break-words">{opt}</span>
                      {isAnswer && <Badge tone="success">Correct answer</Badge>}
                      {isMine && !isAnswer && <Badge tone="danger">Your answer</Badge>}
                    </li>
                  );
                })}
              </ul>
              {s === 'skipped' && <p className="mt-2 text-xs font-medium text-ink-500">You didn't answer this question.</p>}
              <p className="mt-3 rounded-lg bg-ink-50 p-3 text-sm text-ink-600"><b className="text-ink-800">Explanation: </b>{q.explanation}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
