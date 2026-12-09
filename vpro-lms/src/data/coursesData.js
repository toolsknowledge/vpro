import { instructor, student } from './studentData';
import { sessions } from './sessionsData';

export const courses = [
  {
    id: 'fde',
    title: 'Full Stack Development (FDE)',
    shortTitle: 'FDE',
    description:
      'Learn frontend development, backend development, databases, deployment, and application development through practical projects.',
    instructor: instructor.name,
    durationDays: student.courseDurationDays,
    totalSessions: sessions.length,
    status: student.status,
    enrollmentDate: student.enrollmentDate,
    level: 'Beginner to Advanced',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node', 'MongoDB'],
  },
];

export const getCourse = (id) => courses.find((c) => c.id === id);
