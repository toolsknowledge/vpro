import GithubIcon from '../components/common/GithubIcon';
import { BarChart3, BookOpen, ClipboardCheck, FileText, LayoutDashboard, PlayCircle, UserCircle } from 'lucide-react';

export const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/courses', label: 'My Courses', icon: BookOpen },
  { to: '/sessions', label: 'Recorded Sessions', icon: PlayCircle },
  { to: '/quizzes', label: 'Quizzes & Assessments', icon: ClipboardCheck },
  { to: '/materials', label: 'Learning Materials', icon: FileText },
  { to: '/repository', label: 'GitHub Repository', icon: GithubIcon },
  { to: '/progress', label: 'My Progress', icon: BarChart3 },
  { to: '/profile', label: 'My Profile', icon: UserCircle },
];
