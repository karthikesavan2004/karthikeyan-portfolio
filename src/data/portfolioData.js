export const profile = {
  name: 'Karthikeyan M',
  handle: 'karthikesavan2004',
  brand: 'KM // 2026',
  location: 'Chennai, Tamil Nadu, India',
  coords: '13.0827° N, 80.2707° E',
  phone: '+91 9342880040',
  email: 'karthikesavan23@gmail.com',
  linkedin: 'https://www.linkedin.com/in/karthikeyan-m-287223368',
  github: 'https://github.com/karthikesavan2004',
};

export const recruiterModes = {
  mern: {
    id: 'mern',
    label: 'MERN Stack Mode',
    badge: 'MongoDB • Express • React • Node',
    resumeFile: '/Karthikeyan_M_MERN_Resume.pdf',
    resumeLabel: 'MERN Stack Developer Resume',
    roles: ['MERN Stack Developer', 'React & Node.js Engineer', 'Full-Stack Web Builder'],
    summary:
      '2025 B.E. CSE graduate (CGPA: 7.06) specializing in MongoDB, Express.js, React.js, and Node.js. Built JWT-secured REST APIs, role-based access control, paginated catalogs, and Kanban workflows with automated API tests.',
    priorityCategories: ['MERN', 'Frontend'],
  },
  swe: {
    id: 'swe',
    label: 'Software Engineer Mode',
    badge: 'DSA • OOPS • SQL • MERN',
    resumeFile: '/Karthikeyan_M_Software_Engineer_Resume.pdf',
    resumeLabel: 'Software Engineer Resume',
    roles: ['Software Engineer (Fresher)', 'JavaScript & Java Problem Solver', 'Full-Stack & SQL Developer'],
    summary:
      '2025 B.E. CSE graduate (CGPA: 7.06) with strong foundations in Data Structures & Algorithms, 4 OOPS pillars, 3NF MySQL relational design, SDLC, and full-stack web engineering backed by 10/10 passing automated tests.',
    priorityCategories: ['SQL & OOPS', 'DSA & SQL', 'MERN'],
  },
};

export const marqueeItems = [
  'REACT.JS',
  'NODE.JS',
  'EXPRESS.JS',
  'MONGODB + MONGOOSE',
  'MYSQL 3NF + JOINS',
  'JWT + BCRYPT RBAC',
  'OOPS 4 PILLARS',
  'DSA + ALGORITHMS',
  '10/10 AUTOMATED TESTS',
  'SDLC + GIT WORKFLOWS',
];

export const metrics = [
  { value: '2025', label: 'B.E. CSE Graduate', accent: 'emerald' },
  { value: '7.06', label: 'CGPA / 10', accent: 'amber' },
  { value: '10/10', label: 'Tests Passing', accent: 'emerald' },
  { value: '5', label: 'GitHub Repos', accent: 'amber' },
];

export const architectureNodes = [
  {
    id: 'client',
    step: '01',
    title: 'React Client',
    subtitle: 'Vite + Hooks UI',
    summary: 'Component-driven UI with predictable state, category/priority filters, and debounced/paginated API fetching.',
    repo: 'freshcart-mern / taskflow-kanban',
    code: `// React + Fetch with JWT Bearer Header
const res = await fetch(\`\${API_URL}/api/orders\`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: \`Bearer \${token}\`,
  },
  body: JSON.stringify({ items }),
});`,
  },
  {
    id: 'auth',
    step: '02',
    title: 'JWT + RBAC Gate',
    subtitle: 'Security Middleware',
    summary: 'Stateless JWT verification paired with Bcrypt password hashing and role guards (customer vs admin / member vs lead).',
    repo: 'freshcart-mern/backend/src/middleware/auth.js',
    code: `export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Forbidden: insufficient permissions.'
      });
    }
    return next();
  };
}`,
  },
  {
    id: 'api',
    step: '03',
    title: 'REST API Layer',
    subtitle: 'Express + Validation',
    summary: 'Modular REST endpoints with server-side pagination, status workflow guards, and centralized error middleware.',
    repo: 'taskflow-kanban/backend/src/app.js',
    code: `app.patch('/api/tasks/:taskId', requireAuth, (req, res) => {
  const { status, priority } = req.body || {};
  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status.' });
  }
  const updated = store.updateTask(req.params.taskId, { status, priority });
  return res.json({ data: updated });
});`,
  },
  {
    id: 'db',
    step: '04',
    title: 'MongoDB & MySQL',
    subtitle: 'Mongoose + 3NF SQL',
    summary: 'Indexed Mongoose document schemas for MERN apps alongside 3NF MySQL tables with foreign keys and JOIN queries.',
    repo: 'student-course-sql-oops/sql/schema.sql',
    code: `CREATE TABLE enrollments (
  enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_code VARCHAR(16) NOT NULL,
  CONSTRAINT fk_student FOREIGN KEY (student_id)
    REFERENCES students(student_id) ON DELETE CASCADE,
  CONSTRAINT uq_student_course UNIQUE (student_id, course_code)
);`,
  },
  {
    id: 'tests',
    step: '05',
    title: 'Automated Tests',
    subtitle: 'Node Test Runner',
    summary: 'End-to-end verification of RBAC 403 blocks, OOPS encapsulation, relational constraints, and DSA edge cases.',
    repo: 'freshcart-mern & dsa-interview-prep',
    code: `// Verified across 4 repositories:
// PASS dsa-interview-prep      (5/5 suites)
// PASS student-course-sql-oops (3/3 suites)
// PASS freshcart-mern          (1/1 full flow)
// PASS taskflow-kanban         (1/1 RBAC flow)
assert.equal(forbidRes.status, 403);
assert.equal(order.totalAmount, 360);`,
  },
];

export const bentoCapabilities = [
  {
    num: '01',
    span: 'wide',
    title: 'Full-Stack MERN Engineering',
    desc: 'Building responsive React.js interfaces connected to modular Node.js & Express.js REST APIs with MongoDB/Mongoose persistence.',
    tags: ['React.js', 'Hooks & State', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose ODM', 'Vite', 'TypeScript'],
  },
  {
    num: '02',
    span: 'normal',
    title: 'Security & API Design',
    desc: 'Stateless JWT auth, Bcrypt hashing, Role-Based Access Control (RBAC), pagination, and centralized error middleware.',
    tags: ['JWT Auth', 'Bcrypt', 'RBAC', 'RESTful APIs', 'Postman'],
  },
  {
    num: '03',
    span: 'normal',
    title: 'Relational SQL & 3NF',
    desc: 'Normalized schema design with foreign keys, constraints, INNER/LEFT/SELF JOINs, GROUP BY, and subquery optimization.',
    tags: ['MySQL', '3NF Schema', 'SQL Joins', 'Aggregations', 'CRUD'],
  },
  {
    num: '04',
    span: 'wide',
    title: 'CS Core, OOPS & Automated Testing',
    desc: 'Strong grounding in DSA (Arrays, Strings, Linked Lists, Stacks, Queues, Merge/Quick Sort), 4 OOPS pillars, SDLC, and Node Test Runner.',
    tags: ['Java (Core)', 'JavaScript (ES6+)', 'DSA', 'OOPS', 'DBMS & OS', 'SDLC', 'Node Test', 'Git & GitHub'],
  },
];

export const projects = [
  {
    id: 'freshcart',
    title: 'FreshCart',
    subtitle: 'Full-Stack MERN Grocery Delivery Platform',
    category: 'MERN',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/freshcart-mern',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Bcrypt'],
    summary:
      'End-to-end grocery ordering platform supporting Customer & Admin roles with paginated catalog search and secure checkout.',
    bullets: [
      'Built 10 RESTful API endpoints with JWT authentication, Bcrypt password hashing, and Admin RBAC middleware.',
      'Implemented server-side category filtering, keyword search, pagination, and Admin inventory CRUD operations.',
      'Verified auth flows, 403 RBAC blocks, and server-side order total calculation via automated integration tests.',
    ],
    architecture: {
      highlight: 'MVC + RBAC Middleware + Mongoose Models',
      items: [
        'POST /api/auth/register & /login — Bcrypt + signed JWT',
        'GET /api/products?category=&search=&page= — Server pagination',
        'POST /api/products — Admin-only RBAC guard (requireRole)',
        'POST /api/orders — Server-resolved pricing & order tracking',
      ],
    },
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Collaborative Kanban & Issue Tracker',
    category: 'MERN',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/taskflow-kanban',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'],
    summary:
      'Workspace-scoped Kanban board with status lifecycle tracking (TODO to DONE), priority filters, and role permissions.',
    bullets: [
      'Engineered workspace membership authorization so only verified workspace members can read or create sprint tasks.',
      'Implemented task lifecycle transitions (TODO -> IN_PROGRESS -> REVIEW -> DONE) and lead-only delete RBAC.',
      'Added centralized Express error-handling middleware and automated workflow integration tests.',
    ],
    architecture: {
      highlight: 'Workspace Scoping + Centralized Error Pipeline',
      items: [
        'POST /api/auth/demo-token — Scoped workspace JWT issuance',
        'GET/POST /api/workspaces/:id/tasks — Membership verified',
        'PATCH /api/tasks/:taskId — Validated status/priority updates',
        'DELETE /api/tasks/:taskId — Lead-only RBAC protection (403)',
      ],
    },
  },
  {
    id: 'student-sql-oops',
    title: 'CampusCore',
    subtitle: 'Student & Course Management System (SQL + OOPS)',
    category: 'SQL & OOPS',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/student-course-sql-oops',
    stack: ['JavaScript (OOPS)', 'MySQL', '3NF Schema', 'SQL Joins', 'Node.js REST API'],
    summary:
      'OOPS-driven enrollment engine pairing private-field encapsulation & inheritance with a 3NF relational MySQL schema.',
    bullets: [
      'Built abstract Person base class, Student subclass, and Course entity enforcing strict domain validation.',
      'Authored 3NF SQL tables (students, courses, enrollments) with foreign keys, capacity limits, and JOIN queries.',
      'Exposed REST endpoints for students, courses, and enrollment reports with 3/3 passing unit & HTTP tests.',
    ],
    architecture: {
      highlight: '4 OOPS Pillars + 3NF Relational Schema',
      items: [
        'Person -> Student — Abstraction, Inheritance & Polymorphism',
        'Private fields (#id, #email, #cgpa) — Strict Encapsulation',
        'sql/schema.sql — UNIQUE constraints, CHECK & Foreign Keys',
        'GET /api/reports/enrollments — Multi-table INNER JOIN view',
      ],
    },
  },
  {
    id: 'dsa-prep',
    title: 'DSA & SQL Vault',
    subtitle: 'Algorithms, Data Structures & SQL Interview Suite',
    category: 'DSA & SQL',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/dsa-interview-prep',
    stack: ['JavaScript (ES6+)', 'Data Structures', 'Algorithms', 'SQL Queries', 'Node Test'],
    summary:
      'Clean, complexity-annotated solutions for core interview algorithms and advanced SQL queries verified with unit tests.',
    bullets: [
      'Implemented Two Sum, Kadane Max Subarray, Array Rotation, Palindrome, Anagram, and Reverse Words.',
      'Built Singly Linked List (reversal, middle node, Floyd cycle detection), Stack, Queue, Binary Search, Merge & Quick Sort.',
      'Included SQL queries for Nth highest salary (DENSE_RANK), SELF JOIN, LEFT JOIN, and GROUP BY/HAVING.',
    ],
    architecture: {
      highlight: '5 Test Suites Passing + Complexity Notes',
      items: [
        'src/arrays.js & strings.js — O(n) Two-Pointer & HashMap',
        'src/linkedList.js — Slow/Fast pointers & cycle detection',
        'src/stackQueue.js — Encapsulated Stack & 2-Stack Queue',
        'sql/interview-queries.sql — Window functions & Joins',
      ],
    },
  },
  {
    id: 'mixtas',
    title: 'Mixtas Storefront',
    subtitle: 'Responsive React E-Commerce UI',
    category: 'Frontend',
    year: '2025',
    github: 'https://github.com/karthikesavan2004',
    stack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive UI'],
    summary:
      'Component-driven fashion e-commerce storefront focused on reusable UI composition and multi-criteria filtering.',
    bullets: [
      'Architected reusable React product cards, category navigation, and unidirectional props/state data flow.',
      'Implemented instant category + price-range filtering and responsive grid layouts across mobile & desktop.',
    ],
    architecture: {
      highlight: 'Modular Component Composition',
      items: [
        'Reusable Catalog & Filter components with clean props',
        'Multi-criteria price & category state filtering',
        'Mobile-first CSS Grid / Flexbox responsive layout',
      ],
    },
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
    'DBMS',
    'Software Engineering',
    'Operating Systems',
    'Computer Networks',
  ],
};

export const certifications = [
  { title: 'MERN Stack Development', issuer: 'ILIFE Academy', year: '2025' },
  { title: 'Full Stack Development', issuer: 'VEI Technologies', year: '2023' },
  { title: 'Mobile App Development using Flutter', issuer: 'Marcello Tech', year: '2025' },
];

export const terminalResponses = {
  help: [
    'Available commands:',
    '  whoami      -> Developer bio & current role focus',
    '  skills      -> Core MERN, SQL, OOPS & DSA stack',
    '  tests       -> Verified automated test results across repos',
    '  education   -> Degree, CGPA & coursework',
    '  contact     -> Email, phone, GitHub & LinkedIn',
    '  clear       -> Reset terminal output',
  ],
  whoami: [
    'Karthikeyan M (karthikesavan2004)',
    'Role     : Full-Stack MERN Developer & Software Engineer',
    'Location : Chennai, Tamil Nadu, India',
    'Status   : 2025 B.E. CSE Graduate | Available Immediately',
  ],
  skills: [
    '{',
    '  "frontend" : ["React.js", "JavaScript ES6+", "TypeScript", "HTML5/CSS3", "Bootstrap"],',
    '  "backend"  : ["Node.js", "Express.js", "REST APIs", "JWT", "Bcrypt", "RBAC"],',
    '  "database" : ["MongoDB", "Mongoose", "MySQL", "3NF", "SQL Joins"],',
    '  "cs_core"  : ["Java", "DSA", "OOPS", "DBMS", "SDLC", "Node Test Runner"]',
    '}',
  ],
  tests: [
    'Running verification across GitHub portfolio repositories...',
    '  PASS  dsa-interview-prep       (5/5 test suites passed)',
    '  PASS  student-course-sql-oops  (3/3 OOPS + SQL + API tests passed)',
    '  PASS  freshcart-mern           (1/1 Auth + RBAC + Order flow passed)',
    '  PASS  taskflow-kanban          (1/1 Workspace + RBAC flow passed)',
    'Total: 10/10 automated checks green.',
  ],
  education: [
    'Degree      : B.E. Computer Science and Engineering',
    'College     : CARE College of Engineering (Nov 2021 - May 2025)',
    'CGPA        : 7.06 / 10',
    'Coursework  : DSA, OOPS, DBMS, Software Engineering, OS, Networks',
  ],
  contact: [
    'Email    : karthikesavan23@gmail.com',
    'Phone    : +91 9342880040',
    'GitHub   : https://github.com/karthikesavan2004',
    'LinkedIn : https://www.linkedin.com/in/karthikeyan-m-287223368',
  ],
};
