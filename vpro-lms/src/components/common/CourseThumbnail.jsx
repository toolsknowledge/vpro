import { COURSE_IMAGES } from '../../utils/constants';

export default function CourseThumbnail({ className = '', courseId = 'fde', title = 'Full Stack Development' }) {
  return (
    <div className={`relative overflow-hidden bg-[#222227] ${className}`}>
      <img src={COURSE_IMAGES[courseId]} alt={`${title} course banner`} className="absolute inset-0 h-full w-full object-contain" loading="lazy" draggable={false} />
    </div>
  );
}
