import { modules } from '../data/modulesData';
import { sessions } from '../data/sessionsData';
import { quizzes } from '../data/quizzesData';
import { pct } from './format';

export function getModuleProgress(completedIds) {
  const done = new Set(completedIds);
  return modules.map((m) => {
    const list = sessions.filter((s) => s.moduleId === m.id);
    const completed = list.filter((s) => done.has(s.id)).length;
    return { ...m, total: list.length, completed, percent: pct(completed, list.length) };
  });
}

export function getQuizStats(attempts) {
  const average = attempts.length ? Math.round(attempts.reduce((n, a) => n + a.percentage, 0) / attempts.length) : 0;
  const attemptedIds = new Set(attempts.map((a) => a.quizId));
  const perQuiz = quizzes.map((quiz) => {
    const mine = attempts.filter((a) => a.quizId === quiz.id).sort((a, b) => b.date.localeCompare(a.date));
    return {
      quiz,
      attempts: mine,
      latest: mine[0] ?? null,
      best: mine.length ? Math.max(...mine.map((a) => a.percentage)) : null,
    };
  });
  return { average, attempted: attemptedIds.size, pending: quizzes.length - attemptedIds.size, perQuiz };
}

/** The session a student should continue with: first unlocked session that is not completed. */
export function getNextSession(completedIds) {
  const done = new Set(completedIds);
  return sessions.find((s) => !s.locked && !done.has(s.id)) ?? null;
}
