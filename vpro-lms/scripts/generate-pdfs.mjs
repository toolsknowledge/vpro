// Generates the sample learning-material PDFs (dependency-free). Run: node scripts/generate-pdfs.mjs
import { writeFileSync, statSync } from 'node:fs';

const W = 595, H = 842, M = 54;
const esc = (s) => s.replace(/[^\x20-\x7E]/g, '-').replace(/([\\()])/g, '\\$1');

function wrap(text, size, maxW, factor = 0.5) {
  const max = Math.floor(maxW / (size * factor));
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function build(title, subtitle, sections) {
  const pages = [];
  let ops, y;
  const newPage = () => {
    ops = [];
    pages.push(ops);
    ops.push('0.976 0.451 0.086 rg 0 ' + (H - 34) + ' ' + W + ' 34 re f');
    ops.push(`BT /F2 10 Tf 1 1 1 rg ${M} ${H - 22} Td (${esc('VPro Skills EduTech  |  ' + title)}) Tj ET`);
    ops.push(`BT /F1 9 Tf 0.5 0.5 0.55 rg ${M} 28 Td (${esc('Page ' + pages.length + '   -   Learning material for enrolled students')}) Tj ET`);
    y = H - 70;
  };
  const text = (font, size, color, str, x = M) => {
    if (y < 60) newPage();
    ops.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${esc(str)}) Tj ET`);
  };
  newPage();
  text('F2', 24, '0.11 0.11 0.13', title); y -= 24;
  text('F1', 12, '0.38 0.39 0.44', subtitle); y -= 30;
  for (const s of sections) {
    if (y < 140) newPage();
    text('F2', 15, '0.92 0.42 0.04', s.h); y -= 22;
    for (const p of s.p ?? []) { for (const l of wrap(p, 11, W - 2 * M)) { text('F1', 11, '0.16 0.16 0.19', l); y -= 16; } y -= 4; }
    for (const b of s.b ?? []) {
      const ls = wrap(b, 11, W - 2 * M - 16);
      ls.forEach((l, i) => { text('F1', 11, '0.16 0.16 0.19', (i ? '   ' : '-  ') + l, M + 6); y -= 16; });
    }
    if (s.code) {
      const lines = s.code.split('\n');
      const h = lines.length * 14 + 14;
      if (y - h < 50) newPage();
      ops.push(`0.95 0.95 0.96 rg ${M} ${y - h + 8} ${W - 2 * M} ${h} re f`);
      y -= 8;
      for (const l of lines) { text('F3', 9.5, '0.15 0.15 0.2', l, M + 10); y -= 14; }
      y -= 6;
    }
    y -= 12;
  }
  // assemble
  const objs = [];
  const add = (s) => { objs.push(s); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add(''); // pages placeholder
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');
  const pageIds = [];
  for (const p of pages) {
    const stream = p.join('\n');
    const c = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    pageIds.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${c} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> >>`));
  }
  objs[1] = `<< /Type /Pages /Kids [${pageIds.map((i) => i + ' 0 R').join(' ')}] /Count ${pageIds.length} >>`;
  let out = '%PDF-1.4\n';
  const offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return out;
}

const docs = {
  'html-complete-notes': ['HTML Complete Notes', 'Module 1 - HTML & CSS  |  Structure of the web', [
    { h: '1. What is HTML?', p: ['HTML (Hyper Text Markup Language) describes the structure of a web page using elements written as tags. Browsers read the markup and build the Document Object Model (DOM).'], code: '<!DOCTYPE html>\n<html lang="en">\n  <head><meta charset="UTF-8" /><title>My Page</title></head>\n  <body><h1>Hello, VPro!</h1></body>\n</html>' },
    { h: '2. Common elements', b: ['Headings h1-h6 define the document outline; use one h1 per page.', 'p, span, strong, em for text; a for links; img for images (always add alt).', 'ul/ol/li for lists; table, tr, th, td for tabular data.', 'div and span are generic containers with no meaning.'] },
    { h: '3. Forms', p: ['Forms collect user input. Every input needs a label for accessibility, and the type attribute enables built-in validation.'], code: '<form action="/signup" method="post">\n  <label for="email">Email</label>\n  <input id="email" type="email" required />\n  <select name="course"><option>FDE</option></select>\n  <button type="submit">Register</button>\n</form>' },
    { h: '4. Semantic HTML', p: ['Semantic elements describe their purpose and improve SEO and accessibility.'], b: ['header, nav, main, section, article, aside, footer', 'Use button for actions and a for navigation.', 'Provide landmarks so screen-reader users can jump around.'] },
    { h: '5. Best practices', b: ['Keep markup valid and properly indented.', 'Use lowercase tag names and quote attribute values.', 'Add alt text, labels and sensible heading order.', 'Never use tables for layout - use CSS Flexbox/Grid.'] },
  ]],
  'css-complete-notes': ['CSS Complete Notes', 'Module 1 - HTML & CSS  |  Styling the web', [
    { h: '1. Selectors and specificity', p: ['Selectors choose which elements a rule applies to. When rules conflict, the more specific selector wins: inline > id > class/attribute/pseudo-class > element.'], code: 'p { color: #383840; }\n.card { border-radius: 16px; }\n#hero h1 { font-size: 2rem; }\na:hover { color: #f97316; }' },
    { h: '2. The box model', b: ['Every element is a box: content, padding, border, margin.', 'Use box-sizing: border-box so width includes padding and border.', 'Margins between vertical siblings can collapse.'] },
    { h: '3. Flexbox', p: ['Flexbox lays out items in one dimension. justify-content aligns on the main axis; align-items on the cross axis.'], code: '.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}' },
    { h: '4. CSS Grid', p: ['Grid is a two-dimensional layout system - perfect for page layouts and card galleries.'], code: '.gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 24px;\n}' },
    { h: '5. Responsive design', b: ['Design mobile first; enhance with min-width media queries.', 'Use relative units (rem, %, vw) and fluid images (max-width: 100%).', 'Test at 360px, 768px, 1024px and 1440px.'], code: '@media (min-width: 768px) {\n  .sidebar { display: block; }\n}' },
  ]],
  'javascript-interview-questions': ['JavaScript Interview Questions', 'Module 2 - JavaScript  |  Questions with concise answers', [
    { h: 'Q1. var vs let vs const?', p: ['var is function scoped and hoisted with undefined. let and const are block scoped and live in the temporal dead zone until declared. const prevents re-assignment, not mutation.'] },
    { h: 'Q2. What is a closure?', p: ['A closure is a function that remembers the variables of its outer scope even after the outer function has returned. Common uses: data privacy, factories and memoization.'], code: 'function counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext(); // 1\nnext(); // 2' },
    { h: 'Q3. == vs ===?', p: ['== performs type coercion before comparing; === compares value and type. Prefer === to avoid surprises such as 0 == "0".'] },
    { h: 'Q4. Explain the event loop.', p: ['JavaScript is single threaded. Synchronous code runs on the call stack; async callbacks wait in queues. Microtasks (promises) run before macrotasks (setTimeout) once the stack is empty.'] },
    { h: 'Q5. Promises and async/await', p: ['A promise represents a future value with states pending, fulfilled or rejected. async/await is syntax sugar over promises that makes asynchronous code read top to bottom.'], code: 'async function load() {\n  try {\n    const res = await fetch("/api/courses");\n    return await res.json();\n  } catch (err) {\n    console.error(err);\n  }\n}' },
    { h: 'Q6. map vs forEach vs reduce', b: ['forEach runs a callback for side effects and returns undefined.', 'map returns a new array of transformed items.', 'reduce folds an array into a single value.'] },
    { h: 'Q7. What is this?', p: ['this depends on how a function is called: method call -> the object, plain call -> undefined in strict mode, arrow function -> lexical this, new -> the new instance. call, apply and bind set it explicitly.'] },
    { h: 'Q8. Shallow vs deep copy', p: ['Spread and Object.assign copy one level. Use structuredClone(obj) for a deep copy of plain data.'] },
  ]],
  'reactjs-notes': ['ReactJS Notes', 'Module 3 - ReactJS  |  Quick reference', [
    { h: '1. Components and JSX', p: ['React apps are trees of components - functions that return JSX. Component names start with a capital letter.'], code: 'function Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}' },
    { h: '2. Props and state', b: ['Props are read-only inputs passed from the parent.', 'State is data owned by a component; updating it triggers a re-render.', 'Lift state up to the nearest common ancestor to share it.'], code: 'const [count, setCount] = useState(0);\n<button onClick={() => setCount(c => c + 1)}>{count}</button>' },
    { h: '3. Hooks', b: ['useState - local state.', 'useEffect - side effects such as fetching; return a cleanup function.', 'useRef - mutable value or DOM reference that does not re-render.', 'useMemo / useCallback - memoize values and functions.', 'useContext - read shared values without prop drilling.'], code: 'useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);' },
    { h: '4. Lists and keys', p: ['Render lists with map and give each item a stable, unique key (an id - not the array index when the list can change).'] },
    { h: '5. Routing', p: ['React Router maps URLs to components with Routes and Route, and navigates using Link, NavLink and useNavigate.'], code: '<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/courses/:id" element={<Course />} />\n</Routes>' },
  ]],
  'nodejs-notes': ['NodeJS Notes', 'Module 4 - NodeJS & ExpressJS  |  Quick reference', [
    { h: '1. What is Node.js?', p: ['Node.js is a JavaScript runtime built on Chrome V8. It uses an event-driven, non-blocking I/O model, which makes it great for APIs and real-time apps.'] },
    { h: '2. Modules and NPM', b: ['CommonJS: require() / module.exports. ES modules: import / export.', 'npm init -y creates package.json; npm install adds dependencies.', 'Core modules: fs, path, http, os, events.'] },
    { h: '3. A minimal Express server', code: 'import express from "express";\nconst app = express();\napp.use(express.json());\n\napp.get("/api/health", (req, res) => res.json({ ok: true }));\n\napp.listen(5000, () => console.log("Server running"));' },
    { h: '4. Middleware', p: ['Middleware are functions with access to req, res and next. They handle logging, parsing, authentication and errors. Error handlers take four arguments (err, req, res, next).'] },
    { h: '5. REST API design', b: ['Use nouns for resources: /api/students, /api/students/:id.', 'GET read, POST create, PUT/PATCH update, DELETE remove.', 'Return correct status codes: 200, 201, 400, 401, 404, 500.', 'Protect private routes with JWT and validate all input.'] },
  ]],
  'mongodb-notes': ['MongoDB Notes', 'Module 5 - MongoDB  |  Quick reference', [
    { h: '1. Documents and collections', p: ['MongoDB stores data as flexible JSON-like (BSON) documents grouped in collections instead of rows and tables.'] },
    { h: '2. CRUD', code: 'db.students.insertOne({ name: "Mahesh", course: "FDE" })\ndb.students.find({ course: "FDE" })\ndb.students.updateOne({ name: "Mahesh" }, { $set: { progress: 65 } })\ndb.students.deleteOne({ name: "Mahesh" })' },
    { h: '3. Query operators', b: ['Comparison: $eq, $gt, $gte, $lt, $in, $ne.', 'Logical: $and, $or, $not.', 'Update: $set, $inc, $push, $pull.'] },
    { h: '4. Aggregation', p: ['The aggregation pipeline transforms documents through stages such as $match, $group, $sort and $project.'], code: 'db.attempts.aggregate([\n  { $match: { passed: true } },\n  { $group: { _id: "$quizId", avg: { $avg: "$percentage" } } }\n])' },
    { h: '5. Mongoose and indexes', b: ['Mongoose adds schemas, validation and middleware on top of MongoDB.', 'Indexes speed up queries; create them on fields you filter or sort by.', 'Use populate() to resolve references between collections.'], code: 'const studentSchema = new Schema({\n  name: { type: String, required: true },\n  email: { type: String, unique: true },\n});' },
  ]],
  'fullstack-roadmap': ['Full Stack Development Roadmap', 'The 120-day plan  |  VPro Skills EduTech', [
    { h: 'Phase 1 - Foundations (Days 1-25)', b: ['HTML5 semantics, forms and accessibility.', 'CSS3, Flexbox, Grid and responsive design.', 'Git and GitHub workflow.', 'Mini project: responsive landing page.'] },
    { h: 'Phase 2 - JavaScript (Days 26-55)', b: ['Language fundamentals, functions, arrays and objects.', 'DOM, events, closures, classes.', 'Promises, async/await and the Fetch API.', 'Mini project: Todo application.'] },
    { h: 'Phase 3 - ReactJS (Days 56-75)', b: ['Components, props, state and hooks.', 'Routing, context and forms.', 'Project: multi-page React application.'] },
    { h: 'Phase 4 - Backend (Days 76-95)', b: ['NodeJS runtime and ExpressJS APIs.', 'REST design, JWT authentication and validation.', 'MongoDB and Mongoose data modelling.'] },
    { h: 'Phase 5 - Capstone and Career (Days 96-120)', b: ['Plan, build and deploy a full MERN project.', 'Portfolio, resume and GitHub profile.', 'Mock interviews and placement preparation.'] },
  ]],
};

const sizes = {};
for (const [id, [title, sub, sections]] of Object.entries(docs)) {
  const file = `public/assets/pdfs/${id}.pdf`;
  const pdf = build(title, sub, sections);
  writeFileSync(file, pdf, 'latin1');
  sizes[id] = { kb: Math.max(1, Math.round(statSync(file).size / 1024)), pages: (pdf.match(/\/Type \/Page /g) || []).length };
  console.log(file, sizes[id]);
}
writeFileSync('src/data/pdfSizes.json', JSON.stringify(sizes, null, 2) + '\n');
