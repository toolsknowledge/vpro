import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { weeklyActivity } from '../../data/activitiesData';

export default function WeeklyChart() {
  const total = weeklyActivity.reduce((n, d) => n + d.hours, 0).toFixed(1);
  return (
    <section className="card card-pad">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Learning Progress</h2>
          <p className="muted">Hours studied this week</p>
        </div>
        <div className="text-right"><p className="text-xl font-bold text-ink-900">{total}h</p><p className="text-xs text-ink-400">this week</p></div>
      </div>
      <div className="h-60 w-full" role="img" aria-label="Bar chart of hours studied each day this week">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyActivity} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#efeff1" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#8b8d97', fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: '#8b8d97', fontSize: 12 }} unit="h" />
            <Tooltip cursor={{ fill: '#fff6ed' }} contentStyle={{ borderRadius: 12, border: '1px solid #efeff1', fontSize: 13 }} formatter={(v, n) => [n === 'hours' ? `${v} hours` : v, n === 'hours' ? 'Studied' : n]} />
            <Bar dataKey="hours" fill="#f97316" radius={[8, 8, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
