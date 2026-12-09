import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, CheckCircle2, Clock, Trophy } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import StatCard from '../components/common/StatCard';
import ProgressBar from '../components/common/ProgressBar';
import RecentActivity from '../components/dashboard/RecentActivity';
import useLMS from '../hooks/useLMS';
import { quizzes } from '../data/quizzesData';
import { formatDate } from '../utils/format';

const tip = { borderRadius: 12, border: '1px solid #efeff1', fontSize: 13 };
const axis = { fill: '#8b8d97', fontSize: 12 };

export default function MyProgress() {
  const { progress, completedCount, pendingCount, moduleProgress, quizStats, attempts, activities } = useLMS();
  const [shown, setShown] = useState(8);

  const attemptSeries = [...attempts]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((a, i) => ({ n: i + 1, score: a.percentage, name: quizzes.find((q) => q.id === a.quizId)?.title.replace(' Quiz', '') ?? 'Quiz', date: formatDate(a.date) }));

  return (
    <div className="space-y-6">
      <PageHeader title="My Progress" subtitle="Track your learning across sessions, modules and quizzes." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={CheckCircle2} tone="success" label="Completed sessions" value={completedCount} />
        <StatCard icon={Clock} tone="dark" label="Pending sessions" value={pendingCount} />
        <StatCard icon={Trophy} tone="info" label="Average quiz score" value={`${quizStats.average}%`} hint={`${attempts.length} attempts`} />
        <StatCard icon={Activity} label="Learning activities" value={activities.length} hint="Sessions, quizzes & downloads" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card card-pad">
          <h2 className="text-base font-semibold">Overall course progress</h2>
          <div className="relative mx-auto mt-2 h-56 w-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="78%" outerRadius="100%" data={[{ v: progress }]} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="v" cornerRadius={20} fill="#f97316" background={{ fill: '#efeff1' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-ink-900">{progress}%</span>
              <span className="text-xs text-ink-500">{completedCount} sessions done</span>
            </div>
          </div>
        </section>

        <section className="card card-pad lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold">Module-wise progress</h2>
          <ul className="space-y-4">
            {moduleProgress.map((m) => (
              <li key={m.id}>
                <div className="mb-1.5 flex items-center justify-between text-sm"><span className="font-medium text-ink-800">{m.title}</span><span className="text-xs text-ink-500">{m.completed}/{m.total} sessions · <b className="text-ink-800">{m.percent}%</b></span></div>
                <ProgressBar value={m.percent} tone={m.percent === 100 ? 'success' : 'brand'} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card card-pad">
          <h2 className="text-base font-semibold">Quiz performance</h2>
          <p className="muted mb-3">Score of every attempt, in order</p>
          {attemptSeries.length === 0 ? <p className="muted py-10 text-center">No quiz attempts yet.</p> : (
            <div className="h-60" role="img" aria-label="Line chart of quiz scores">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attemptSeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#efeff1" />
                  <XAxis dataKey="n" tickLine={false} axisLine={false} tick={axis} />
                  <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={axis} unit="%" />
                  <Tooltip contentStyle={tip} formatter={(v) => [`${v}%`, 'Score']} labelFormatter={(n) => `Attempt ${n} – ${attemptSeries[n - 1]?.name}`} />
                  <Line type="monotone" dataKey="score" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: '#f97316', strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="card card-pad">
          <h2 className="text-base font-semibold">Sessions by module</h2>
          <p className="muted mb-3">Completed vs. total sessions</p>
          <div className="h-60" role="img" aria-label="Bar chart of completed sessions per module">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleProgress.map((m) => ({ name: m.title.split(' ')[0], completed: m.completed, remaining: m.total - m.completed }))} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#efeff1" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axis} />
                <YAxis tickLine={false} axisLine={false} tick={axis} allowDecimals={false} />
                <Tooltip contentStyle={tip} cursor={{ fill: '#fff6ed' }} />
                <Bar dataKey="completed" stackId="a" fill="#f97316" name="Completed" maxBarSize={34} />
                <Bar dataKey="remaining" stackId="a" fill="#dcdce0" name="Remaining" radius={[6, 6, 0, 0]} maxBarSize={34}>
                  {moduleProgress.map((m) => <Cell key={m.id} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="card card-pad">
        <h2 className="mb-4 text-base font-semibold">Quiz results</h2>
        <div className="overflow-hidden rounded-xl border border-ink-100">
          <ul className="divide-y divide-ink-100">
            {quizStats.perQuiz.map(({ quiz, best, attempts: a }) => (
              <li key={quiz.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-sm">
                <span className="min-w-0 flex-1 basis-48 truncate font-medium text-ink-800">{quiz.title}</span>
                <span className="text-xs text-ink-500">{a.length} {a.length === 1 ? 'attempt' : 'attempts'}</span>
                <span className="w-20 text-right font-bold text-ink-900">{best === null ? '—' : `${best}%`}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div>
        <RecentActivity title="Learning activity history" items={activities} limit={shown} />
        {shown < activities.length && <div className="mt-3 text-center"><button className="btn-secondary" onClick={() => setShown((s) => s + 8)}>Show more</button></div>}
      </div>
    </div>
  );
}
