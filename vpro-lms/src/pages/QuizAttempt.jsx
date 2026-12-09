import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, FileQuestion, Play, Send, Timer } from 'lucide-react';
import toast from 'react-hot-toast';
import QuestionPalette from '../components/quizzes/QuestionPalette';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import ProgressBar from '../components/common/ProgressBar';
import { getQuiz, gradeQuiz } from '../data/quizzesData';
import { formatClock } from '../utils/format';
import { PASS_PERCENT } from '../utils/constants';
import useLMS from '../hooks/useLMS';

export default function QuizAttempt() {
  const { quizId } = useParams();
  const quiz = getQuiz(quizId);
  if (!quiz) return <EmptyState title="Quiz not found" message="This quiz doesn't exist." action={<Link to="/quizzes" className="btn-primary">Back to quizzes</Link>} />;
  return <QuizRunner key={quiz.id} quiz={quiz} />;
}

function QuizRunner({ quiz }) {
  const navigate = useNavigate();
  const { saveAttempt } = useLMS();
  const total = quiz.questions.length;
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(total).fill(null));
  const [secondsLeft, setSecondsLeft] = useState(quiz.durationMinutes * 60);
  const [confirming, setConfirming] = useState(false);
  const endAt = useRef(0);
  const submitted = useRef(false);

  const answeredCount = useMemo(() => answers.filter((a) => a !== null).length, [answers]);

  const submit = useCallback(
    (auto = false) => {
      if (submitted.current) return;
      submitted.current = true;
      const result = gradeQuiz(quiz, answers);
      const attempt = {
        id: `att-${Date.now()}`,
        quizId: quiz.id,
        answers,
        ...result,
        timeTaken: Math.min(quiz.durationMinutes * 60, quiz.durationMinutes * 60 - secondsLeft),
        date: new Date().toISOString(),
      };
      saveAttempt(attempt, quiz.title);
      toast[result.passed ? 'success' : 'error'](auto ? "Time's up! Quiz submitted automatically." : `Quiz submitted – you scored ${result.percentage}%`);
      navigate(`/quizzes/${quiz.id}/results?attempt=${attempt.id}`, { replace: true });
    },
    [quiz, answers, secondsLeft, saveAttempt, navigate],
  );

  // Countdown based on a fixed end time so tab throttling does not drift the timer.
  const submitRef = useRef(submit);
  useEffect(() => { submitRef.current = submit; });
  useEffect(() => {
    if (!started) return undefined;
    endAt.current = Date.now() + quiz.durationMinutes * 60 * 1000;
    const id = setInterval(() => {
      const left = Math.round((endAt.current - Date.now()) / 1000);
      setSecondsLeft(Math.max(0, left));
      if (left <= 0) { clearInterval(id); submitRef.current(true); }
    }, 500);
    return () => clearInterval(id);
  }, [started, quiz.durationMinutes]);

  if (!started) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="card card-pad text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><FileQuestion size={30} /></div>
          <h1 className="mt-4 text-2xl font-bold">{quiz.title}</h1>
          <p className="muted mt-1">{quiz.description}</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-lg font-bold">{total}</p><p className="text-xs text-ink-500">Questions</p></div>
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-lg font-bold">{quiz.durationMinutes} min</p><p className="text-xs text-ink-500">Time limit</p></div>
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-lg font-bold">{PASS_PERCENT}%</p><p className="text-xs text-ink-500">To pass</p></div>
          </div>
          <ul className="mx-auto mt-6 max-w-md space-y-1.5 text-left text-sm text-ink-600">
            <li>• One question is shown at a time with four options.</li>
            <li>• You can move between questions and change answers.</li>
            <li>• The quiz submits automatically when the timer ends.</li>
          </ul>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link to="/quizzes" className="btn-secondary">Back</Link>
            <button className="btn-primary" onClick={() => setStarted(true)}><Play size={16} fill="currentColor" /> Start Quiz</button>
          </div>
        </div>
      </div>
    );
  }

  const question = quiz.questions[current];
  const low = secondsLeft <= 60;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="space-y-4">
        <div className="card card-pad">
          <div className="mb-3 flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-ink-700">Question {current + 1} of {total}</span>
            <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${low ? 'bg-red-50 text-red-600' : 'bg-ink-100 text-ink-700'}`}><Timer size={14} /> {formatClock(secondsLeft)}</span>
          </div>
          <ProgressBar value={(answeredCount / total) * 100} size="sm" />
          <p className="mt-1.5 text-xs text-ink-400">{answeredCount} answered · {total - answeredCount} unanswered</p>
        </div>

        <div className="card card-pad">
          <h2 className="text-lg font-semibold leading-snug sm:text-xl">{question.question}</h2>
          <div className="mt-5 space-y-3" role="radiogroup" aria-label="Answer options">
            {question.options.map((opt, i) => {
              const selected = answers[current] === i;
              return (
                <button
                  key={i}
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAnswers((prev) => prev.map((a, idx) => (idx === current ? i : a)))}
                  className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-colors sm:text-base ${selected ? 'border-brand-500 bg-brand-50 text-ink-900' : 'border-ink-100 bg-white text-ink-700 hover:border-ink-300'}`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${selected ? 'bg-brand-500 text-white' : 'bg-ink-100 text-ink-600'}`}>{String.fromCharCode(65 + i)}</span>
                  <span className="min-w-0 break-words">{opt}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between gap-2">
            <button className="btn-secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}><ArrowLeft size={16} /> Previous</button>
            {answers[current] !== null && (
              <button className="btn-ghost btn-sm hidden sm:inline-flex" onClick={() => setAnswers((prev) => prev.map((a, idx) => (idx === current ? null : a)))}>Clear answer</button>
            )}
            {current < total - 1 ? (
              <button className="btn-primary" onClick={() => setCurrent((c) => c + 1)}>Next <ArrowRight size={16} /></button>
            ) : (
              <button className="btn-dark" onClick={() => setConfirming(true)}><Send size={16} /> Submit</button>
            )}
          </div>
        </div>
      </div>

      <aside className="card card-pad h-fit lg:sticky lg:top-24">
        <h3 className="mb-3 text-sm font-semibold">Question navigator</h3>
        <QuestionPalette answers={answers} current={current} onSelect={setCurrent} />
        <div className="mt-4 flex gap-4 text-xs text-ink-500">
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-brand-500" /> Answered</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-ink-200" /> Unanswered</span>
        </div>
        <button className="btn-dark mt-5 w-full" onClick={() => setConfirming(true)}><Send size={16} /> Submit Quiz</button>
      </aside>

      <ConfirmDialog
        open={confirming}
        title="Submit quiz?"
        message={
          <div className="space-y-2">
            <p>You have answered <b>{answeredCount}</b> of <b>{total}</b> questions.</p>
            {answeredCount < total && <p className="rounded-lg bg-brand-50 p-3 text-brand-800"><Clock size={14} className="mr-1 inline" /> {total - answeredCount} unanswered question(s) will be marked incorrect.</p>}
            <p>You can't change your answers after submitting.</p>
          </div>
        }
        confirmLabel="Submit now"
        cancelLabel="Keep reviewing"
        onCancel={() => setConfirming(false)}
        onConfirm={() => { setConfirming(false); submit(false); }}
      />
    </div>
  );
}
