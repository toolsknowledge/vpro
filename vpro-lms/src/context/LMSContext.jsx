import { createContext, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import useLocalStorage from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';
import { student } from '../data/studentData';
import { sessions, initialCompletedIds, getSession } from '../data/sessionsData';
import { seedActivities } from '../data/activitiesData';
import { seedAttempts } from '../data/quizzesData';
import { getModuleProgress, getQuizStats } from '../utils/progress';
import { pct } from '../utils/format';

export const LMSContext = createContext(null);

const seedRecent = () => [
  { sessionId: 's42', at: new Date(Date.now() - 3 * 3600000).toISOString() },
  { sessionId: 's41', at: new Date(Date.now() - 26 * 3600000).toISOString() },
];

const initialRecent = seedRecent();

export function LMSProvider({ children }) {
  const [authed, setAuthed] = useLocalStorage(STORAGE_KEYS.auth, false);
  const [profile, setProfile] = useLocalStorage(STORAGE_KEYS.profile, student);
  const [completed, setCompleted] = useLocalStorage(STORAGE_KEYS.completed, initialCompletedIds);
  const [recent, setRecent] = useLocalStorage(STORAGE_KEYS.recent, initialRecent);
  const [attempts, setAttempts] = useLocalStorage(STORAGE_KEYS.attempts, seedAttempts);
  const [activities, setActivities] = useLocalStorage(STORAGE_KEYS.activities, seedActivities);
  const [collapsed, setCollapsed] = useLocalStorage(STORAGE_KEYS.sidebar, false);
  const [notificationsRead, setNotificationsRead] = useLocalStorage(STORAGE_KEYS.notificationsRead, false);

  const logActivity = useCallback(
    (type, title) =>
      setActivities((prev) =>
        [{ id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, title, at: new Date().toISOString() }, ...prev].slice(0, 60),
      ),
    [setActivities],
  );

  const markWatched = useCallback(
    (sessionId) => {
      setRecent((prev) => [{ sessionId, at: new Date().toISOString() }, ...prev.filter((r) => r.sessionId !== sessionId)].slice(0, 10));
    },
    [setRecent],
  );

  const setSessionCompleted = useCallback(
    (sessionId, value) => {
      const s = getSession(sessionId);
      if (!s || s.locked) {
        toast.error('This session is locked until previous modules are completed.');
        return;
      }
      setCompleted((prev) => (value ? (prev.includes(sessionId) ? prev : [...prev, sessionId]) : prev.filter((id) => id !== sessionId)));
      if (value) {
        logActivity('session', `Completed ${s.title} Session`);
        toast.success(`"${s.title}" marked as completed`);
      } else {
        toast('Marked as pending', { icon: '↩️' });
      }
    },
    [setCompleted, logActivity],
  );

  const saveAttempt = useCallback(
    (attempt, quizTitle) => {
      setAttempts((prev) => [attempt, ...prev]);
      logActivity('quiz', `Attempted ${quizTitle}`);
    },
    [setAttempts, logActivity],
  );

  const updateProfile = useCallback(
    (changes) => {
      setProfile((prev) => ({ ...prev, ...changes }));
      toast.success('Profile updated');
    },
    [setProfile],
  );

  const resetDemo = useCallback(() => {
    setProfile(student);
    setCompleted(initialCompletedIds);
    setRecent(seedRecent());
    setAttempts(seedAttempts);
    setActivities(seedActivities);
    setNotificationsRead(false);
    toast.success('Demo data restored');
  }, [setProfile, setCompleted, setRecent, setAttempts, setActivities, setNotificationsRead]);

  const value = useMemo(() => {
    const totalSessions = sessions.length;
    const completedCount = completed.length;
    return {
      authed, setAuthed,
      profile, updateProfile,
      completed, completedCount, totalSessions,
      pendingCount: totalSessions - completedCount,
      progress: pct(completedCount, totalSessions),
      moduleProgress: getModuleProgress(completed),
      isCompleted: (id) => completed.includes(id),
      setSessionCompleted,
      recent, markWatched,
      attempts, saveAttempt, quizStats: getQuizStats(attempts),
      activities, logActivity,
      collapsed, setCollapsed,
      notificationsRead, setNotificationsRead,
      resetDemo,
    };
  }, [authed, setAuthed, profile, updateProfile, completed, setSessionCompleted, recent, markWatched, attempts, saveAttempt, activities, logActivity, collapsed, setCollapsed, notificationsRead, setNotificationsRead, resetDemo]);

  return <LMSContext.Provider value={value}>{children}</LMSContext.Provider>;
}
