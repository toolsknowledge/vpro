import { BookOpen, CheckCircle2, Clock, Trophy } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import ContinueLearningCard from '../components/dashboard/ContinueLearningCard';
import RecentActivity from '../components/dashboard/RecentActivity';
import UpcomingActivities from '../components/dashboard/UpcomingActivities';
import WeeklyChart from '../components/dashboard/WeeklyChart';
import useLMS from '../hooks/useLMS';

export default function Dashboard() {
  const { profile, completedCount, pendingCount, quizStats, activities } = useLMS();
  const firstName = profile.name.split(' ')[0];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl bg-ink-800 px-6 py-7 text-white sm:px-8">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="relative">
          <h1 className="text-2xl font-bold !text-white sm:text-3xl">Welcome back, {firstName}! 👋</h1>
          <p className="mt-1.5 text-sm text-ink-300 sm:text-base">Continue your learning journey with VPro Skills.</p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BookOpen} label="Enrolled Courses" value="1" hint="Full Stack Development" />
        <StatCard icon={CheckCircle2} tone="success" label="Completed Sessions" value={completedCount} hint="Keep the momentum going" />
        <StatCard icon={Clock} tone="dark" label="Pending Sessions" value={pendingCount} hint="Yet to be completed" />
        <StatCard icon={Trophy} tone="info" label="Average Quiz Score" value={`${quizStats.average}%`} hint={`${quizStats.attempted} quizzes attempted`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ContinueLearningCard />
          <WeeklyChart />
        </div>
        <div className="space-y-6">
          <RecentActivity items={activities} />
          <UpcomingActivities />
        </div>
      </div>
    </div>
  );
}
