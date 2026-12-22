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
    hook: 'Timed quizzes that score themselves.',
    beats: [
      ['The problem', 'Admins and quiz takers need separate flows, and a timed test has to submit and score itself.'],
      ['What I built', 'A React.js platform with Firebase Authentication, role-based access, a timed quiz engine with auto-submit and an admin panel.'],
      ['The result', 'An instant correct and incorrect score breakdown in a fully responsive interface.'],
    ],
    stack: 'React.js · Firebase · JavaScript · REST APIs · HTML5 · CSS3 · Git',
    repo: 'https://github.com/yaashinisekar/OnlineQuizTracker', url: 'quiz tracker',
  },
  {
    id: 'exp', kind: 'Finance app', name: 'Smart Expense Tracker',
    hook: 'Know when a budget is about to break.',
    beats: [
      ['The problem', 'Income and expenses need to be recorded, categorised and watched against a budget, securely.'],
      ['What I built', 'Spring Boot CRUD REST APIs with input validation, normalised MySQL schemas and JWT authentication.'],
      ['The result', 'A dashboard of spending patterns and income trends, with automated budget-cap alerts.'],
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

// family: 0 black (languages, backend), 1 blue (frontend), 2 white (data, design, tools)
export const skills = [
  ['Java', 0], ['JavaScript', 0], ['SQL', 0], ['Spring Boot', 0], ['REST APIs', 0], ['JPA', 0], ['Micro services', 0], ['JWT', 0], ['Firebase Auth', 0],
  ['React.js', 1], ['Tailwind CSS', 1], ['HTML5', 1], ['CSS3', 1],
  ['MySQL', 2], ['Figma', 2], ['Adobe XD', 2], ['Canva', 2], ['Power BI', 2], ['Python', 2], ['Pandas', 2], ['NumPy', 2], ['Git', 2], ['GitHub', 2], ['VS Code', 2],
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
  ['UI/UX Design & Frontend Development', 'Udemy'],
  ['REST API & Spring Boot', 'Infosys'],
  ['Java Essentials', 'HackerRank'],
];
