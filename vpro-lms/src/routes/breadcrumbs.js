import { getCourse } from '../data/coursesData';
import { getSession } from '../data/sessionsData';
import { getQuiz } from '../data/quizzesData';

const titles = {
  '': 'Dashboard', courses: 'My Courses', sessions: 'Recorded Sessions', quizzes: 'Quizzes & Assessments',
  materials: 'Learning Materials', repository: 'GitHub Repository', progress: 'My Progress', profile: 'My Profile',
};

/** Returns { title, crumbs: [{label, to}] } for a pathname. */
export function getPageMeta(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const root = parts[0] ?? '';
  const crumbs = [{ label: 'Home', to: '/' }];
  if (!parts.length) return { title: titles[''], crumbs: [{ label: 'Home', to: '/' }, { label: 'Dashboard' }] };
  crumbs.push({ label: titles[root] ?? 'Page', to: `/${root}` });
  let title = titles[root] ?? 'Page not found';
  if (parts[1]) {
    let label = parts[1];
    if (root === 'courses') label = getCourse(parts[1])?.title ?? label;
    if (root === 'sessions') label = getSession(parts[1])?.title ?? label;
    if (root === 'quizzes') label = getQuiz(parts[1])?.title ?? label;
    title = label;
    crumbs.push({ label: parts[2] ? label : label, to: parts[2] ? `/${root}/${parts[1]}` : undefined });
    if (parts[2]) { const l = parts[2][0].toUpperCase() + parts[2].slice(1); crumbs.push({ label: l }); }
  } else {
    crumbs[crumbs.length - 1] = { label: crumbs[crumbs.length - 1].label };
  }
  return { title, crumbs };
}
