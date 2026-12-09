import PageHeader from '../components/common/PageHeader';
import CourseCard from '../components/courses/CourseCard';
import { courses } from '../data/coursesData';

export default function MyCourses() {
  return (
    <div>
      <PageHeader title="My Courses" subtitle={`You are enrolled in ${courses.length} course.`} />
      <div className="space-y-5">{courses.map((c) => <CourseCard key={c.id} course={c} />)}</div>
    </div>
  );
}
