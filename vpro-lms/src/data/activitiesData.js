const ago = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

export const seedActivities = [
  { id: 'a1', type: 'session', title: 'Completed React Hooks Session', at: ago(3) },
  { id: 'a2', type: 'quiz', title: 'Attempted JavaScript Quiz', at: ago(20) },
  { id: 'a3', type: 'download', title: 'Downloaded React Notes PDF', at: ago(30) },
  { id: 'a4', type: 'watch', title: 'Watched Node.js Recorded Session', at: ago(52) },
  { id: 'a5', type: 'session', title: 'Completed JavaScript Functions Session', at: ago(80) },
  { id: 'a6', type: 'quiz', title: 'Attempted CSS Fundamentals Quiz', at: ago(120) },
];

export const upcomingActivities = [
  { id: 'u1', type: 'session', title: 'Live Doubt Clearing: React Router', when: 'Tomorrow, 07:00 PM' },
  { id: 'u2', type: 'quiz', title: 'NodeJS Quiz – pending', when: 'Due in 3 days', to: '/quizzes' },
  { id: 'u3', type: 'session', title: 'Project Kickoff Webinar', when: '15-Dec-2026, 06:30 PM' },
];

export const notifications = [
  { id: 'n1', title: 'New session available: Authentication with JWT', at: ago(5) },
  { id: 'n2', title: 'NodeJS Quiz is now open for you', at: ago(26) },
  { id: 'n3', title: 'Full Stack Development Roadmap PDF updated', at: ago(70) },
];

// Static weekly learning activity (hours studied) for the dashboard chart.
export const weeklyActivity = [
  { day: 'Mon', hours: 2.5, sessions: 2 },
  { day: 'Tue', hours: 3.2, sessions: 3 },
  { day: 'Wed', hours: 1.8, sessions: 1 },
  { day: 'Thu', hours: 4.1, sessions: 4 },
  { day: 'Fri', hours: 2.9, sessions: 3 },
  { day: 'Sat', hours: 5.0, sessions: 5 },
  { day: 'Sun', hours: 1.5, sessions: 1 },
];
