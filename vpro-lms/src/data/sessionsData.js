import { YOUTUBE_SOURCES } from '../utils/constants';
import { addDays } from '../utils/format';
import { getYouTubeId } from '../utils/youtube';

/** Lesson titles per module. Every lesson is one recorded session. */
const lessonTitles = {
  m1: [
    'Introduction to Full Stack Development', 'Setting up VS Code, Git & Browser Tools', 'HTML Fundamentals',
    'HTML Forms & Tables', 'Semantic HTML & Accessibility', 'CSS Fundamentals', 'CSS Selectors & Specificity',
    'Box Model & Positioning', 'Flexbox Layout', 'CSS Grid', 'Responsive Design & Media Queries', 'Mini Project: Landing Page',
  ],
  m2: [
    'JavaScript Introduction', 'Variables & Data Types', 'Operators & Control Flow', 'Loops & Iteration',
    'JavaScript Functions', 'Arrow Functions & Scope', 'Arrays & Array Methods', 'Objects & Destructuring',
    'Spread, Rest & ES Modules', 'DOM Manipulation', 'Events & Event Delegation', 'Closures',
    'this Keyword & Prototypes', 'ES6 Classes', 'Promises', 'Async / Await', 'Fetch API & JSON',
    'Error Handling & Debugging', 'LocalStorage & Web APIs', 'JavaScript Mini Project: Todo App',
  ],
  m3: [
    'ReactJS Introduction', 'JSX & Rendering', 'ReactJS Components', 'Props & Children', 'State with useState',
    'React Hooks: useEffect', 'useRef, useMemo & useCallback', 'React Router', 'Context API', 'Forms & Controlled Components',
  ],
  m4: [
    'NodeJS Introduction', 'Modules & NPM', 'File System & Events', 'ExpressJS Basics', 'Routing & Middleware',
    'REST API Design', 'Authentication with JWT', 'Validation & Error Handling', 'File Uploads', 'API Testing with Postman',
  ],
  m5: [
    'MongoDB Introduction', 'CRUD Operations', 'Query Operators', 'Aggregation Framework', 'Indexes',
    'Mongoose Schemas & Models', 'Relationships & Populate', 'Data Validation', 'MongoDB Atlas & Connections', 'Performance Tuning',
  ],
  m6: ['Project Planning & Architecture', 'Building the MERN Application', 'Deployment & Final Review'],
};

/** How many lessons are already completed per module in the demo data (42 in total). */
const seededCompletedCount = { m1: 12, m2: 17, m3: 7, m4: 4, m5: 2, m6: 0 };

const videoIds = YOUTUBE_SOURCES.map(getYouTubeId);

const buildSessions = () => {
  const list = [];
  let number = 0;
  Object.entries(lessonTitles).forEach(([moduleId, titles]) => {
    titles.forEach((title, idx) => {
      number += 1;
      const minutes = 38 + ((number * 7) % 35);
      const seconds = (number * 13) % 60;
      const locked = moduleId === 'm6';
      list.push({
        id: `s${number}`,
        number,
        title,
        moduleId,
        lessonIndex: idx,
        duration: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
        durationMinutes: minutes,
        date: locked ? addDays('2026-12-09', 4 + idx * 4) : addDays('2026-11-01', Math.floor((number - 1) * 0.6)),
        videoId: videoIds[number % videoIds.length],
        locked,
        description: `In this session you will learn ${title.replace(/^Mini Project: /, 'by building: ')} step by step with live coding, practical examples and best practices followed in the industry.`,
        objectives: [
          `Understand the core concepts behind "${title}"`,
          'Follow along with guided live-coding examples',
          'Avoid common mistakes and apply industry best practices',
          'Practice with the exercises shared in the course repository',
        ],
      });
    });
  });
  return list;
};

export const sessions = buildSessions();

export const initialCompletedIds = sessions
  .filter((s) => s.lessonIndex < seededCompletedCount[s.moduleId])
  .map((s) => s.id);

export const getSession = (id) => sessions.find((s) => s.id === id);
export const getSessionsByModule = (moduleId) => sessions.filter((s) => s.moduleId === moduleId);
