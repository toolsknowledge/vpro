import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import useLMS from '../hooks/useLMS';
import AppLayout from '../components/layout/AppLayout';
import Spinner from '../components/common/Spinner';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

const Dashboard = lazy(() => import('../pages/Dashboard'));
const MyCourses = lazy(() => import('../pages/MyCourses'));
const CourseDetails = lazy(() => import('../pages/CourseDetails'));
const RecordedSessions = lazy(() => import('../pages/RecordedSessions'));
const VideoLearning = lazy(() => import('../pages/VideoLearning'));
const Quizzes = lazy(() => import('../pages/Quizzes'));
const QuizAttempt = lazy(() => import('../pages/QuizAttempt'));
const QuizResults = lazy(() => import('../pages/QuizResults'));
const LearningMaterials = lazy(() => import('../pages/LearningMaterials'));
const Repository = lazy(() => import('../pages/Repository'));
const MyProgress = lazy(() => import('../pages/MyProgress'));
const Profile = lazy(() => import('../pages/Profile'));

function RequireAuth({ children }) {
  const { authed } = useLMS();
  const location = useLocation();
  return authed ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

export default function AppRoutes() {
  const { authed } = useLMS();
  return (
    <Suspense fallback={<Spinner full />}>
      <Routes>
        <Route path="/login" element={authed ? <Navigate to="/" replace /> : <Login />} />
        <Route element={<RequireAuth><AppLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<MyCourses />} />
          <Route path="courses/:courseId" element={<CourseDetails />} />
          <Route path="sessions" element={<RecordedSessions />} />
          <Route path="sessions/:sessionId" element={<VideoLearning />} />
          <Route path="quizzes" element={<Quizzes />} />
          <Route path="quizzes/:quizId/attempt" element={<QuizAttempt />} />
          <Route path="quizzes/:quizId/results" element={<QuizResults />} />
          <Route path="materials" element={<LearningMaterials />} />
          <Route path="repository" element={<Repository />} />
          <Route path="progress" element={<MyProgress />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
