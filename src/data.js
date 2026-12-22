// All site text lives here. Edit this file to change the portfolio.
export const me = {
  first: 'yaashini', name: 'Yaashini C', email: 'yaashinisekar2601@gmail.com',
  github: 'https://github.com/yaashinisekar', linkedin: 'https://linkedin.com/in/yaashini-c-083417351',
  resume: './Yaashini-C-Resume.pdf',
};

// Screens captured from the two project front ends, filled with sample data.
export const films = [
  ['quiz-library', 'Quiz Tracker', 'Quiz library', 'Browse quizzes by category and difficulty.'],
  ['quiz-attempt', 'Quiz Tracker', 'Timed attempt', 'A countdown, a question navigator and one-click answers.'],
  ['quiz-result', 'Quiz Tracker', 'Instant score', 'Correct and incorrect answers, broken down on submit.'],
  ['quiz-admin', 'Quiz Tracker', 'Admin panel', 'Questions and quizzes managed in one place.'],
  ['exp-login', 'Expense Tracker', 'Secure sign-in', 'Each account is protected with JWT authentication.'],
  ['exp-dashboard', 'Expense Tracker', 'Analytics dashboard', 'Spending patterns and income trends in charts.'],
  ['exp-transactions', 'Expense Tracker', 'Transaction ledger', 'Record and categorise income and expenses.'],
  ['exp-budgets', 'Expense Tracker', 'Budget limits', 'Alerts when a category crosses its cap.'],
].map(([file, kind, title, line]) => ({ file, kind, title, line }));

export const projects = [
  {
    id: 'quiz', kind: 'Quiz platform', name: 'Simple Quiz Tracker',
    hook: 'Role-based timed quizzes with automatic scoring.',
    beats: [
      ['The problem', 'Admins and quiz takers need separate workflows, and a timed test must auto-submit and score itself reliably.'],
      ['What I built', 'A React.js platform with Firebase Authentication, role-based admin/user flows, a timed quiz engine with auto-submit, and an admin panel to add, edit and delete questions via REST APIs.'],
      ['The result', 'An instant correct/incorrect score breakdown delivered in a responsive interface.'],
    ],
    stack: 'React.js · Firebase · JavaScript · REST APIs · HTML5 · CSS3 · Git',
    repo: 'https://github.com/yaashinisekar/OnlineQuizTracker', url: 'quiz tracker',
  },
  {
    id: 'exp', kind: 'Finance app', name: 'Smart Expense Tracker',
    hook: 'Full-stack expense tracking with budget threshold alerts.',
    beats: [
      ['The problem', 'Income and expenses need to be recorded, categorised and tracked against budget limits securely.'],
      ['What I built', 'JWT authentication, Spring Boot CRUD REST APIs with input validation, and a normalised MySQL schema—planned from Figma wireframes and API contracts.'],
      ['The result', 'An analytics dashboard with spending and income charts, plus automated budget-cap threshold alerts.'],
    ],
    stack: 'Java · Spring Boot · React.js · MySQL · Tailwind CSS · JWT · REST APIs',
    repo: 'https://github.com/yaashinisekar/SmartExpenseTracker', url: 'expense tracker',
  },
];

export const counters = [
  { n: 8.0, dec: 1, cap: 'CGPA' },
  { n: 2, cap: 'Full-stack projects' },
  { n: 3, cap: 'Certifications' },
  { n: 2, cap: 'Years at Smart India Hackathon rounds' },
];

export const facts = [
  ['Based in', 'Coimbatore, Tamil Nadu'], ['Studying', 'B.Tech Information Technology'],
  ['College', 'Sri Krishna College of Engineering and Technology'], ['Batch', '2023 – 2027'],
  ['CGPA', '8.0'], ['Focus', 'Full-stack development'],
];

// family: 0 black (Languages & Backend), 1 blue (Frontend & Database), 2 white (Design, Analytics & Tools)
export const skills = [
  ['Java', 0], ['JavaScript (ES6+)', 0], ['SQL', 0], ['Spring Boot', 0], ['REST APIs', 0], ['JPA', 0], ['Microservices', 0], ['JWT Auth', 0], ['Firebase Auth', 0],
  ['React.js', 1], ['React Hooks', 1], ['Tailwind CSS', 1], ['HTML5', 1], ['CSS3', 1], ['MySQL', 1],
  ['Figma', 2], ['Adobe XD', 2], ['Canva', 2], ['Power BI', 2], ['Python', 2], ['Pandas', 2], ['NumPy', 2], ['Git', 2], ['GitHub', 2], ['VS Code', 2],
];

// t = decimal year, used to turn the dial hand
export const journey = [
  { t: 2023.55, period: '2023 – 2027', title: 'B.Tech, Information Technology', place: 'Sri Krishna College of Engineering and Technology', line: 'CGPA 8.0.' },
  { t: 2024.6, period: 'August 2024', title: 'Smart India Hackathon', place: 'Internal qualifying round, SKCET', line: 'Built and presented a solution in a team under time constraints.' },
  { t: 2025.2, period: 'March 2025', title: 'Empower Tech Expo', place: 'VIT', line: 'Presented a full-stack web project to industry professionals and faculty.' },
  { t: 2025.8, period: 'October 2025', title: 'Smart India Hackathon, again', place: 'Internal qualifying round, SKCET', line: 'Competed for a second consecutive year.' },
  { t: 2027, period: "What's next", title: 'A software development role', place: 'Graduating 2027', line: 'Building scalable, user-centric solutions.' },
];

export const achievements = [
  { n: 8.0, dec: 1, cap: 'CGPA in B.Tech IT', sub: 'SKCET · 2023 – 2027', fill: 0.8 },
  { n: 2, cap: 'Smart India Hackathon internal rounds', sub: 'Aug 2024 · Oct 2025', fill: 1 },
  { n: 2, cap: 'Full-stack applications built', sub: 'Quiz Tracker · Expense Tracker', fill: 1 },
  { n: 1, cap: 'Technical expo presentation', sub: 'Empower Tech, VIT · March 2025', fill: 1 },
];

export const certs = [
  ['UI/UX Design & Frontend Dev', 'Udemy'],
  ['REST API & Spring Boot', 'Infosys'],
  ['Java Essentials', 'HackerRank'],
];
