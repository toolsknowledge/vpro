import sizes from './pdfSizes.json';

const m = (id, title, moduleId, uploaded, description) => ({
  id,
  title,
  fileName: `${title}.pdf`,
  file: `${id}.pdf`,
  url: `/assets/pdfs/${id}.pdf`,
  moduleId,
  uploaded,
  pages: sizes[id]?.pages ?? 1,
  description,
  sizeKB: sizes[id]?.kb ?? 0,
  type: 'PDF',
});

export const materials = [
  m('html-complete-notes', 'HTML Complete Notes', 'm1', '2026-11-03', 'Tags, forms, tables, semantic elements and accessibility.'),
  m('css-complete-notes', 'CSS Complete Notes', 'm1', '2026-11-08', 'Selectors, box model, Flexbox, Grid and responsive design.'),
  m('javascript-interview-questions', 'JavaScript Interview Questions', 'm2', '2026-11-22', 'Frequently asked JavaScript interview questions with answers.'),
  m('reactjs-notes', 'ReactJS Notes', 'm3', '2026-12-01', 'Components, props, state, hooks and routing quick reference.'),
  m('nodejs-notes', 'NodeJS Notes', 'm4', '2026-12-05', 'Node runtime, modules, Express routing and middleware.'),
  m('mongodb-notes', 'MongoDB Notes', 'm5', '2026-12-07', 'CRUD, operators, aggregation, indexes and Mongoose.'),
  m('fullstack-roadmap', 'Full Stack Development Roadmap', 'general', '2026-11-01', 'The 120-day learning roadmap from HTML to deployment.'),
];

export const getMaterial = (id) => materials.find((x) => x.id === id);

export const getMaterialsForModule = (moduleId) => {
  const found = materials.filter((x) => x.moduleId === moduleId);
  return found.length ? found : materials.filter((x) => x.moduleId === 'general');
};
