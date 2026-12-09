import { PASS_PERCENT } from '../utils/constants';

const q = (question, options, answer, explanation) => ({ question, options, answer, explanation });

export const quizzes = [
  {
    id: 'html-quiz', title: 'HTML Fundamentals Quiz', moduleId: 'm1', durationMinutes: 10, icon: 'FileCode2',
    description: 'Tags, forms, semantic elements and accessibility basics.',
    questions: [
      q('What does HTML stand for?', ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Logic', 'Home Tool Markup Language'], 0, 'HTML stands for Hyper Text Markup Language – the standard markup language for web pages.'),
      q('Which tag is used for the largest heading?', ['<heading>', '<h6>', '<h1>', '<head>'], 2, '<h1> is the top-level and largest heading; <h6> is the smallest.'),
      q('Which attribute provides alternative text for an image?', ['title', 'alt', 'src', 'caption'], 1, 'The alt attribute describes the image for screen readers and when the image fails to load.'),
      q('Which element is a semantic container for navigation links?', ['<div>', '<section>', '<nav>', '<span>'], 2, '<nav> represents a block of navigation links and helps accessibility.'),
      q('Which input type creates a checkbox?', ['type="check"', 'type="checkbox"', 'type="tick"', 'type="box"'], 1, 'Use <input type="checkbox"> to render a checkbox.'),
      q('Which tag creates an ordered list?', ['<ul>', '<li>', '<ol>', '<dl>'], 2, '<ol> creates a numbered list; <ul> creates a bulleted list.'),
      q('How do you open a link in a new tab?', ['target="_new"', 'target="_blank"', 'open="new"', 'href="_blank"'], 1, 'target="_blank" opens the link in a new browsing context (add rel="noopener").'),
      q('Which element holds the page metadata like title and charset?', ['<body>', '<header>', '<meta>', '<head>'], 3, 'The <head> element contains metadata, the title, links to stylesheets and scripts.'),
      q('Which tag defines a table row?', ['<td>', '<tr>', '<th>', '<row>'], 1, '<tr> defines a row; <td> a data cell; <th> a header cell.'),
      q('What is the correct doctype for HTML5?', ['<!DOCTYPE html5>', '<!DOCTYPE HTML PUBLIC>', '<!DOCTYPE html>', '<html doctype="5">'], 2, 'HTML5 uses the short <!DOCTYPE html> declaration.'),
    ],
  },
  {
    id: 'css-quiz', title: 'CSS Fundamentals Quiz', moduleId: 'm1', durationMinutes: 10, icon: 'Palette',
    description: 'Selectors, box model, Flexbox and Grid essentials.',
    questions: [
      q('Which CSS property changes the text color?', ['font-color', 'color', 'text-color', 'foreground'], 1, 'The color property sets the foreground (text) color.'),
      q('Which selector targets an element with id "main"?', ['.main', '#main', '*main', 'main:id'], 1, 'IDs are selected with #, classes with a dot.'),
      q('In the box model, which is the outermost layer?', ['Padding', 'Border', 'Content', 'Margin'], 3, 'From inside out: content, padding, border, margin.'),
      q('Which value makes a flex container?', ['display: flex', 'display: block', 'flex: container', 'position: flex'], 0, 'display: flex turns an element into a flex container.'),
      q('Which property controls spacing between grid items?', ['spacing', 'gap', 'margin-grid', 'grid-space'], 1, 'gap (formerly grid-gap) sets row and column gutters.'),
      q('Which unit is relative to the root font size?', ['px', 'em', 'rem', 'pt'], 2, 'rem is relative to the root (html) element font size.'),
      q('Which has the highest specificity?', ['Element selector', 'Class selector', 'ID selector', 'Universal selector'], 2, 'ID selectors outrank classes, which outrank element selectors.'),
      q('Which position value removes an element from normal flow and positions it relative to the viewport?', ['relative', 'static', 'fixed', 'sticky'], 2, 'fixed positions relative to the viewport and stays during scroll.'),
      q('Which media query targets screens up to 768px wide?', ['@media (min-width: 768px)', '@media (max-width: 768px)', '@media screen(768)', '@media width < 768'], 1, 'max-width applies the rules at or below the given width.'),
      q('Which property aligns flex items along the main axis?', ['align-items', 'justify-content', 'align-content', 'flex-align'], 1, 'justify-content aligns along the main axis; align-items along the cross axis.'),
    ],
  },
  {
    id: 'js-quiz', title: 'JavaScript Basics Quiz', moduleId: 'm2', durationMinutes: 12, icon: 'Braces',
    description: 'Variables, functions, arrays, closures and async basics.',
    questions: [
      q('Which keyword declares a block-scoped variable that can be reassigned?', ['var', 'let', 'const', 'static'], 1, 'let is block scoped and reassignable; const is block scoped but not reassignable.'),
      q('What is the result of typeof null?', ['"null"', '"undefined"', '"object"', '"number"'], 2, 'typeof null returns "object" – a long-standing quirk of the language.'),
      q('Which method adds an element to the end of an array?', ['push()', 'pop()', 'shift()', 'unshift()'], 0, 'push() appends; pop() removes the last element.'),
      q('What does === check?', ['Value only', 'Type only', 'Value and type', 'Reference only'], 2, 'Strict equality compares both value and type without coercion.'),
      q('Which method returns a new array of elements that pass a test?', ['map()', 'filter()', 'reduce()', 'forEach()'], 1, 'filter() returns the elements for which the callback returns truthy.'),
      q('What is a closure?', ['A function bundled with its lexical environment', 'A way to close the browser', 'A private class field', 'A loop terminator'], 0, 'A closure lets a function remember variables from where it was created.'),
      q('What does JSON.parse() do?', ['Converts object to string', 'Converts string to object', 'Sends a request', 'Validates HTML'], 1, 'JSON.parse turns a JSON string into a JavaScript value.'),
      q('Which keyword pauses an async function until a promise settles?', ['yield', 'pause', 'await', 'defer'], 2, 'await suspends the async function until the promise resolves or rejects.'),
      q('What is the output of [1, 2, 3].map(n => n * 2)?', ['[1, 2, 3]', '[2, 4, 6]', '[2, 4]', '6'], 1, 'map applies the callback to each element and returns a new array.'),
      q('Which statement correctly destructures an object?', ['const [a] = obj', 'const {a} = obj', 'const (a) = obj', 'const <a> = obj'], 1, 'Object destructuring uses curly braces matching property names.'),
    ],
  },
  {
    id: 'react-quiz', title: 'ReactJS Quiz', moduleId: 'm3', durationMinutes: 12, icon: 'Atom',
    description: 'Components, props, state, hooks and routing.',
    questions: [
      q('What is JSX?', ['A database query language', 'A syntax extension that looks like HTML in JavaScript', 'A CSS preprocessor', 'A Node module system'], 1, 'JSX is syntactic sugar compiled to React.createElement calls.'),
      q('Which hook manages local component state?', ['useEffect', 'useState', 'useMemo', 'useRef'], 1, 'useState returns the current state and a setter function.'),
      q('How do you pass data from parent to child?', ['State', 'Props', 'Refs', 'Context only'], 1, 'Props are read-only inputs passed from parent to child components.'),
      q('When does useEffect with an empty dependency array run?', ['On every render', 'Only after the first render', 'Never', 'Before render'], 1, 'With [] the effect runs once after the initial mount.'),
      q('Why are keys needed when rendering lists?', ['For styling', 'To help React identify items between renders', 'To sort items', 'They are optional decoration'], 1, 'Stable keys let React reconcile list items efficiently.'),
      q('Which hook reads a value from a Context?', ['useContext', 'useReducer', 'useCallback', 'useLayoutEffect'], 0, 'useContext(MyContext) returns the nearest provider value.'),
      q('Which library is commonly used for routing in React?', ['Redux', 'React Router', 'Axios', 'Express'], 1, 'React Router provides client-side routing.'),
      q('State updates in React are...', ['Always synchronous', 'Batched and asynchronous', 'Impossible in functions', 'Stored in the DOM'], 1, 'React batches updates, so state is not changed immediately after calling the setter.'),
      q('Which hook memoizes an expensive computed value?', ['useMemo', 'useState', 'useRef', 'useId'], 0, 'useMemo caches a computed value until its dependencies change.'),
      q('A controlled input is one whose value is controlled by...', ['The DOM', 'React state', 'CSS', 'localStorage'], 1, 'Controlled inputs derive their value from React state and update through onChange.'),
    ],
  },
  {
    id: 'node-quiz', title: 'NodeJS Quiz', moduleId: 'm4', durationMinutes: 12, icon: 'Server',
    description: 'Node runtime, modules, Express routing and middleware.',
    questions: [
      q('Node.js is built on which JavaScript engine?', ['SpiderMonkey', 'V8', 'Chakra', 'JavaScriptCore'], 1, 'Node.js uses Google Chrome\'s V8 engine.'),
      q('Which command initializes a new package.json?', ['npm start', 'npm init', 'npm build', 'npm create-json'], 1, 'npm init (or npm init -y) generates a package.json.'),
      q('Which module is used to work with the file system?', ['http', 'path', 'fs', 'os'], 2, 'The fs module provides file system APIs.'),
      q('What does Express provide?', ['A database', 'A minimal web framework for Node', 'A CSS framework', 'A testing library'], 1, 'Express is a minimal, flexible web framework for building APIs and servers.'),
      q('Which HTTP method is typically used to create a resource?', ['GET', 'POST', 'DELETE', 'HEAD'], 1, 'POST creates resources; GET reads, PUT/PATCH updates, DELETE removes.'),
      q('What is middleware in Express?', ['A database driver', 'A function with access to req, res and next', 'A template engine', 'A deployment tool'], 1, 'Middleware runs between request and response and can call next().'),
      q('Which method sends a JSON response in Express?', ['res.json()', 'res.write()', 'res.print()', 'res.body()'], 0, 'res.json() serializes the object and sets the Content-Type header.'),
      q('Which file lists project dependencies?', ['index.js', 'package.json', 'node.config', '.env'], 1, 'package.json records dependencies, scripts and metadata.'),
      q('How do you import a CommonJS module?', ['import x from "x"', 'require("x")', 'include("x")', 'using x'], 1, 'CommonJS uses require(); ES modules use import.'),
      q('JWT is mostly used for...', ['Styling', 'Stateless authentication', 'Image compression', 'Routing'], 1, 'JSON Web Tokens carry signed claims for stateless authentication.'),
    ],
  },
];

export const getQuiz = (id) => quizzes.find((x) => x.id === id);

export const gradeQuiz = (quiz, answers) => {
  const total = quiz.questions.length;
  const correct = quiz.questions.reduce((n, item, i) => n + (answers[i] === item.answer ? 1 : 0), 0);
  const unanswered = answers.filter((a) => a === null || a === undefined).length;
  const percentage = Math.round((correct / total) * 100);
  return { total, correct, wrong: total - correct - unanswered, unanswered, marks: correct, percentage, passed: percentage >= PASS_PERCENT };
};

// Demo attempts so the dashboard shows an 85% average. Answers are generated so the review page works too.
const seedAttempt = (quizId, wrongCount, daysAgo) => {
  const quiz = getQuiz(quizId);
  const answers = quiz.questions.map((item, i) =>
    i < quiz.questions.length - wrongCount ? item.answer : (item.answer + 1) % item.options.length,
  );
  return {
    id: `seed-${quizId}`, quizId, answers,
    ...gradeQuiz(quiz, answers),
    timeTaken: 300 + daysAgo * 17,
    date: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  };
};

export const seedAttempts = [
  seedAttempt('html-quiz', 1, 12),
  seedAttempt('css-quiz', 2, 5),
  seedAttempt('js-quiz', 1, 1),
  seedAttempt('react-quiz', 2, 3),
];
