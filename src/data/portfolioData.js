export const profile = {
  name: 'Karthikeyan M',
  brand: 'karthikeyan.dev',
  role: 'Full-Stack MERN Developer & Software Engineer',
  location: 'Chennai, Tamil Nadu, India',
  phone: '+91 9342880040',
  email: 'karthikesavan23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/karthikeyan-m-287223368',
  github: 'https://github.com/karthikesavan2004',
  summary:
    '2025 B.E. Computer Science graduate (CGPA: 7.06) skilled in building scalable full-stack web applications with React.js, Node.js, Express.js, MongoDB, and MySQL. Strong foundation in Data Structures & Algorithms, OOPS, DBMS, SDLC, and automated API testing.',
  highlights: [
    { label: 'Degree', value: 'B.E. CSE (2025)' },
    { label: 'Academic Score', value: '7.06 / 10 CGPA' },
    { label: 'Core Stack', value: 'MERN + SQL + OOPS' },
    { label: 'Availability', value: 'Immediate Joiner' },
  ],
};

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      'React.js (Hooks & State)',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5 & CSS3',
      'Bootstrap',
      'Responsive Web Design',
      'Vite',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    items: [
      'Node.js',
      'Express.js',
      'RESTful API Design',
      'JWT Authentication',
      'Bcrypt Hashing',
      'RBAC Middleware',
      'Error-Handling Middleware',
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    items: [
      'MongoDB',
      'Mongoose ODM',
      'Schema Design & Indexing',
      'MySQL',
      '3NF Normalization',
      'SQL Joins & Subqueries',
      'CRUD Operations',
    ],
  },
  {
    id: 'cs',
    title: 'Programming & CS Core',
    items: [
      'Java (Core)',
      'Data Structures & Algorithms',
      'Arrays, Strings, Linked Lists',
      'Stacks, Queues, Sorting & Searching',
      'OOPS (4 Pillars)',
      'DBMS & OS',
      'SDLC & Agile/Scrum',
    ],
  },
  {
    id: 'tools',
    title: 'Testing & Developer Tools',
    items: [
      'Git & GitHub',
      'Postman',
      'Node Test Runner',
      'Automated API Integration Tests',
      'Chrome DevTools',
      'VS Code',
      'Debugging',
    ],
  },
];

export const projects = [
  {
    id: 'freshcart',
    title: 'FreshCart — Full-Stack Grocery Delivery Platform',
    category: 'MERN',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/freshcart-mern',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt'],
    summary:
      'End-to-end MERN grocery ordering platform featuring Customer and Admin role-based access across 10 RESTful API endpoints.',
    bullets: [
      'Implemented JWT authentication, Bcrypt password hashing, and RBAC middleware for secure login, cart checkout, and order tracking.',
      'Built server-side category filtering, keyword search, pagination, and Admin inventory CRUD operations.',
      'Verified authentication, RBAC guards, and order total calculations using automated API integration tests.',
    ],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow — Collaborative Kanban & Issue Tracker',
    category: 'MERN',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/taskflow-kanban',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Node Test'],
    summary:
      'Full-stack Kanban board supporting workspace-scoped authorization, priority filtering, and task lifecycle transitions.',
    bullets: [
      'Engineered workflow states (TODO, IN_PROGRESS, REVIEW, DONE) with workspace-scoped membership checks.',
      'Added centralized Express error-handling middleware and lead-only delete permissions using JWT RBAC.',
      'Built an interactive React Kanban UI and verified state transitions with automated backend tests.',
    ],
  },
  {
    id: 'student-sql-oops',
    title: 'Student & Course Management System (SQL + OOPS)',
    category: 'SQL & OOPS',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/student-course-sql-oops',
    stack: ['JavaScript (OOPS)', 'MySQL', '3NF Schema', 'SQL Joins', 'Node.js REST API'],
    summary:
      'OOPS-driven enrollment management system pairing strict domain encapsulation with a 3NF relational MySQL schema.',
    bullets: [
      'Designed Person, Student, and Course classes demonstrating Abstraction, Inheritance, Encapsulation, and Polymorphism.',
      'Authored a 3NF MySQL schema with foreign keys, capacity constraints, and INNER/LEFT JOIN reporting queries.',
      'Exposed REST endpoints for student, course, and enrollment management with 100% passing unit & integration tests.',
    ],
  },
  {
    id: 'dsa-prep',
    title: 'DSA & SQL Interview Preparation Suite',
    category: 'DSA & SQL',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/dsa-interview-prep',
    stack: ['JavaScript (ES6+)', 'Algorithms', 'Data Structures', 'SQL Queries', 'Node Test'],
    summary:
      'Structured problem-solving repository covering core data structures, sorting/searching algorithms, and SQL interview queries.',
    bullets: [
      'Implemented Two Sum, Kadane Algorithm, Palindromes, Anagrams, Singly Linked List reversal, and Floyd cycle detection.',
      'Built encapsulated Stack, Queue (two-stack), Binary Search, Merge Sort, and Quick Sort with test coverage.',
      'Added SQL interview queries covering Nth highest salary, SELF JOIN, LEFT JOIN, GROUP BY, and HAVING.',
    ],
  },
  {
    id: 'mixtas',
    title: 'Mixtas — E-Commerce Storefront UI',
    category: 'Frontend',
    year: '2025',
    github: 'https://github.com/karthikesavan2004',
    stack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design'],
    summary:
      'Responsive fashion e-commerce storefront focused on reusable component architecture and multi-criteria filtering.',
    bullets: [
      'Built modular, encapsulated React components with predictable unidirectional props and state flow.',
      'Engineered category and price-range filtering alongside real-time product search across catalog items.',
    ],
  },
];

export const education = {
  degree: 'B.E. in Computer Science and Engineering',
  institution: 'CARE College of Engineering',
  period: 'Nov 2021 – May 2025',
  cgpa: '7.06 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems (DBMS)',
    'Software Engineering & SDLC',
    'Operating Systems',
    'Computer Networks',
  ],
};

export const certifications = [
  { title: 'MERN Stack Development', issuer: 'ILIFE Academy', year: '2025' },
  { title: 'Full Stack Development', issuer: 'VEI Technologies', year: '2023' },
  { title: 'Mobile App Development using Flutter', issuer: 'Marcello Tech', year: '2025' },
];
