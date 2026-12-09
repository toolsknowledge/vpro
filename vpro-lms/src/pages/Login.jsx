import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, PlayCircle, ShieldCheck, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import GithubIcon from '../components/common/GithubIcon';
import Logo from '../components/common/Logo';
import useLMS from '../hooks/useLMS';
import { student } from '../data/studentData';

const highlights = [
  { icon: PlayCircle, text: 'Recorded sessions you can revisit anytime' },
  { icon: Trophy, text: 'Quizzes and assessments to test your skills' },
  { icon: GithubIcon, text: 'Source code & resources in the course repository' },
];

export default function Login() {
  const { setAuthed, profile } = useLMS();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(student.email);
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    setAuthed(true);
    toast.success(`Welcome back, ${profile.name.split(' ')[0]}!`);
    navigate(location.state?.from ?? '/', { replace: true });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink-800 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="relative w-fit rounded-2xl bg-white p-4"><Logo width={170} /></div>
        <div className="relative">
          <h2 className="max-w-md text-4xl font-bold leading-tight !text-white">Build job-ready skills with VPro Skills.</h2>
          <p className="mt-4 max-w-md text-ink-300">Your personal learning space for Full Stack Development – sessions, quizzes, notes and projects in one place.</p>
          <ul className="mt-8 space-y-4">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-ink-200">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-brand-300"><Icon size={18} /></span>{text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-ink-400">© 2026 VPro Skills EduTech</p>
      </div>

      <div className="flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Logo width={150} /></div>
          <h1 className="text-2xl font-bold">Student sign in</h1>
          <p className="muted mt-1">Use the demo credentials below to explore the LMS.</p>
          <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
              <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
              <input id="password" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            </div>
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">{error}</p>}
            <button type="submit" className="btn-primary w-full">Sign in <ArrowRight size={16} /></button>
          </form>
          <p className="mt-6 flex items-start gap-2 rounded-xl bg-ink-50 p-3 text-xs text-ink-500">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-brand-600" />
            Demo mode – no server is involved. Your progress is stored only in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
