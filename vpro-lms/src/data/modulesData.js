export const modules = [
  { id: 'm1', number: 1, title: 'HTML & CSS', icon: 'Layout', description: 'Structure and style responsive web pages.' },
  { id: 'm2', number: 2, title: 'JavaScript', icon: 'Braces', description: 'Core language, DOM, async programming and Web APIs.' },
  { id: 'm3', number: 3, title: 'ReactJS', icon: 'Atom', description: 'Component-driven UIs with hooks, routing and context.' },
  { id: 'm4', number: 4, title: 'NodeJS & ExpressJS', icon: 'Server', description: 'Build secure REST APIs with Node and Express.' },
  { id: 'm5', number: 5, title: 'MongoDB', icon: 'Database', description: 'Model, query and aggregate data with MongoDB & Mongoose.' },
  { id: 'm6', number: 6, title: 'Full Stack Project', icon: 'Rocket', description: 'Plan, build and deploy a complete MERN application.' },
];

export const getModule = (id) => modules.find((m) => m.id === id);
