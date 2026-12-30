export const profile = {
  name: 'Karthikeyan M',
  handle: 'karthikesavan2004',
  brand: 'KARTHIK.DEV',
  location: 'Chennai, Tamil Nadu, India',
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
    resumeName: 'Karthikeyan_M_MERN_Resume.pdf',
    resumeLabel: 'MERN Stack Resume (PDF)',
    roles: ['MERN Stack Developer', 'Full-Stack Web Engineer', 'React & Node.js Builder'],
    summary:
      '2025 B.E. CSE graduate (CGPA: 7.06) specializing in MongoDB, Express.js, React.js, and Node.js. Built JWT-secured REST APIs, RBAC middleware, paginated catalogs, and Kanban workflows backed by automated integration tests.',
    priorityCategories: ['MERN', 'Frontend'],
  },
  swe: {
    id: 'swe',
    label: 'Software Engineer Mode',
    badge: 'DSA • OOPS • SQL • Full-Stack',
    resumeFile: '/Karthikeyan_M_Software_Engineer_Resume.pdf',
    resumeName: 'Karthikeyan_M_Software_Engineer_Resume.pdf',
    resumeLabel: 'Software Engineer Resume (PDF)',
    roles: ['Software Engineer (Fresher)', 'SQL & OOPS Developer', 'Full-Stack & DSA Problem Solver'],
    summary:
      '2025 B.E. CSE graduate (CGPA: 7.06) with strong foundations in Data Structures & Algorithms, 4 OOPS pillars, 3NF MySQL relational design, SDLC, and full-stack web engineering verified with 10/10 passing automated tests.',
    priorityCategories: ['SQL & OOPS', 'DSA & SQL', 'MERN'],
  },
};

export const metrics = [
  { value: '2025', label: 'B.E. CSE Graduate' },
  { value: '7.06', label: 'CGPA / 10' },
  { value: '10/10', label: 'Tests Passing' },
  { value: '5', label: 'GitHub Repos' },
];

export const radarAxes = [
  { short: 'React UI', label: 'React & Frontend', score: 90, detail: 'Hooks, Vite, State, Responsive CSS' },
  { short: 'Node/API', label: 'Node.js & Express', score: 88, detail: '16+ REST endpoints, JWT, Bcrypt, RBAC' },
  { short: 'Databases', label: 'MongoDB & MySQL', score: 86, detail: 'Mongoose ODM, 3NF Schema, SQL Joins' },
  { short: 'OOPS', label: 'OOPS Design', score: 87, detail: 'Abstraction, Inheritance, Polymorphism, Encapsulation' },
  { short: 'DSA', label: 'DSA & Algorithms', score: 82, detail: 'Arrays, Strings, Linked Lists, Stacks, Sorting' },
  { short: 'Testing', label: 'Testing & Git', score: 85, detail: 'Node Test Runner, Postman, Git Workflows' },
];

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    items: ['React.js (Hooks)', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 & CSS3', 'Bootstrap', 'Vite', 'Responsive UI'],
  },
  {
    id: 'backend',
    title: 'Backend & Security',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Bcrypt Hashing', 'RBAC Middleware', 'Error Handling'],
  },
  {
    id: 'database',
    title: 'Databases & Modeling',
    items: ['MongoDB', 'Mongoose ODM', 'Indexing', 'MySQL', '3NF Normalization', 'INNER / LEFT / SELF JOINs', 'Subqueries'],
  },
  {
    id: 'cs',
    title: 'CS Core & Testing',
    items: ['Java (Core)', 'DSA (Arrays, LL, Stacks)', 'Merge & Quick Sort', '4 OOPS Pillars', 'SDLC', 'Node Test Runner', 'Postman'],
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
      'End-to-end MERN grocery ordering platform supporting Customer & Admin roles with paginated catalog search and server-calculated checkout.',
    bullets: [
      'Built 10 RESTful API endpoints with JWT authentication, Bcrypt password hashing, and Admin RBAC middleware.',
      'Implemented server-side category filtering, keyword search, pagination, and Admin inventory CRUD operations.',
      'Verified auth flows, 403 RBAC blocks, and server-side order pricing via automated integration tests.',
    ],
    endpoints: [
      'POST /api/auth/register — Bcrypt hash + JWT issue',
      'POST /api/auth/login — Credential verification',
      'GET /api/products?category=&search=&page= — Paginated catalog',
      'POST /api/products — Admin RBAC protected creation',
      'POST /api/orders — Server-resolved order total calculation',
    ],
    codeSnippet: `export function requireRole(...roles) {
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
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Collaborative Kanban & Issue Tracker',
    category: 'MERN',
    year: '2026',
    github: 'https://github.com/karthikesavan2004/taskflow-kanban',
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'RBAC'],
    summary:
      'Workspace-scoped Kanban board managing task lifecycle transitions (TODO to DONE), priority filters, and lead-only delete permissions.',
    bullets: [
      'Engineered workspace membership authorization so only verified members can access or mutate sprint tasks.',
      'Implemented validated workflow states (TODO, IN_PROGRESS, REVIEW, DONE) and lead-only delete guards.',
      'Added centralized Express error middleware and automated API workflow tests.',
    ],
    endpoints: [
      'POST /api/auth/demo-token — Scoped workspace JWT token',
      'GET /api/workspaces/:id/tasks — Membership verified read',
      'POST /api/workspaces/:id/tasks — Create validated sprint task',
      'PATCH /api/tasks/:taskId — Status & priority transition',
      'DELETE /api/tasks/:taskId — Lead-only RBAC guard (403)',
    ],
    codeSnippet: `app.patch('/api/tasks/:taskId', requireAuth, (req, res) => {
  const { status, priority } = req.body || {};
  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }
  const updated = store.updateTask(req.params.taskId, { status, priority });
  return res.json({ data: updated });
});`,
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
      'OOPS-driven enrollment engine pairing private-field encapsulation & inheritance with a normalized 3NF MySQL schema.',
    bullets: [
      'Designed abstract Person base class, Student subclass, and Course entity enforcing strict domain rules.',
      'Authored 3NF SQL schema (students, courses, enrollments) with foreign keys, capacity limits, and JOIN queries.',
      'Exposed REST endpoints for students, courses, and enrollment reports with 3/3 passing unit & HTTP tests.',
    ],
    endpoints: [
      'GET/POST /api/students — Department & search filtering',
      'GET/POST /api/courses — Capacity & credit validation',
      'POST /api/enrollments — Duplicate & capacity integrity check',
      'GET /api/reports/enrollments — Multi-table INNER JOIN projection',
    ],
    codeSnippet: `CREATE TABLE enrollments (
  enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_code VARCHAR(16) NOT NULL,
  CONSTRAINT fk_enroll_student FOREIGN KEY (student_id)
    REFERENCES students(student_id) ON DELETE CASCADE,
  CONSTRAINT uq_student_course UNIQUE (student_id, course_code)
);`,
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
      'Complexity-annotated interview solutions across core data structures, sorting/searching algorithms, and SQL queries with 5/5 passing suites.',
    bullets: [
      'Implemented Two Sum, Kadane Algorithm, Array Rotation, Move Zeroes, Palindrome, Anagram, and Reverse Words.',
      'Built Singly Linked List (reversal, middle node, Floyd cycle detection), Stack, 2-Stack Queue, Binary Search, Merge & Quick Sort.',
      'Included SQL queries for Nth highest salary (DENSE_RANK), SELF JOIN, LEFT JOIN, and GROUP BY/HAVING.',
    ],
    endpoints: [
      'src/arrays.js — O(n) Two-Pointer & Kadane Subarray',
      'src/linkedList.js — In-place reverse & Floyd cycle detection',
      'src/stackQueue.js — Encapsulated Stack & 2-Stack Queue',
      'src/searchingSorting.js — Binary Search, Merge & Quick Sort',
      'sql/interview-queries.sql — Window functions & Joins',
    ],
    codeSnippet: `hasCycle() {
  let slow = this.head;
  let fast = this.head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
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
      'Component-driven fashion e-commerce storefront focused on reusable UI composition and multi-criteria catalog filtering.',
    bullets: [
      'Architected reusable React product cards, category navigation, and unidirectional props/state data flow.',
      'Implemented instant category + price-range filtering and responsive grid layouts across mobile & desktop.',
    ],
    endpoints: [
      'Reusable Catalog & ProductCard components',
      'Multi-criteria price & category state filtering',
      'Mobile-first CSS Grid / Flexbox responsive layout',
    ],
    codeSnippet: `const filtered = products.filter((item) => {
  const byCategory = category === 'All' || item.category === category;
  const byPrice = item.price <= maxPrice;
  return byCategory && byPrice;
});`,
  },
];

export const architectureNodes = [
  {
    id: 'client',
    step: '01',
    title: 'React Client',
    subtitle: 'Vite + Hooks UI',
    summary: 'Responsive React interfaces using Hooks, reusable components, search/category filters, and Bearer JWT headers.',
    repo: 'freshcart-mern / taskflow-kanban',
  },
  {
    id: 'auth',
    step: '02',
    title: 'JWT + RBAC Gate',
    subtitle: 'Security Middleware',
    summary: 'Stateless JWT verification paired with Bcrypt password hashing and role guards (customer/admin, member/lead).',
    repo: 'freshcart-mern/backend/src/middleware/auth.js',
  },
  {
    id: 'api',
    step: '03',
    title: 'REST API Layer',
    subtitle: 'Express + Validation',
    summary: 'Modular REST endpoints with input validation, pagination, status transition guards, and centralized error middleware.',
    repo: 'taskflow-kanban/backend/src/app.js',
  },
  {
    id: 'db',
    step: '04',
    title: 'MongoDB & MySQL',
    subtitle: 'Mongoose + 3NF SQL',
    summary: 'Indexed Mongoose document schemas for MERN apps alongside 3NF MySQL tables with foreign keys and JOIN queries.',
    repo: 'student-course-sql-oops/sql/schema.sql',
  },
  {
    id: 'tests',
    step: '05',
    title: 'Automated Tests',
    subtitle: '10/10 Passing Suites',
    summary: 'End-to-end automated tests verifying RBAC 403 guards, OOPS encapsulation, SQL integrity, and DSA edge cases.',
    repo: 'All 4 code repositories',
  },
];

export const jdPresets = [
  {
    id: 'mern-jd',
    label: 'MERN Stack Developer JD',
    text: 'Looking for a Full-Stack MERN Developer proficient in React.js, JavaScript (ES6+), Node.js, Express.js, MongoDB, Mongoose, REST APIs, JWT Authentication, Git, and automated testing.',
  },
  {
    id: 'swe-jd',
    label: 'Software Engineer (Fresher) JD',
    text: 'Hiring 2025 B.E. CSE Software Engineer fresher with strong skills in Java, JavaScript, Data Structures & Algorithms (Arrays, Strings, Linked Lists, Stacks, Sorting), OOPS (Inheritance, Polymorphism, Encapsulation), SQL Joins, SDLC, Testing, Debugging, HTML, CSS.',
  },
  {
    id: 'backend-jd',
    label: 'Backend & SQL Developer JD',
    text: 'Seeking Backend Developer experienced in Node.js, Express.js, RESTful API design, MySQL 3NF normalization, SQL queries & joins, MongoDB, JWT RBAC security, Postman, and unit testing.',
  },
];

export const knownSkillDictionary = [
  { key: 'react', label: 'React.js', matchTerms: ['react', 'react.js', 'hooks'] },
  { key: 'node', label: 'Node.js', matchTerms: ['node', 'node.js'] },
  { key: 'express', label: 'Express.js', matchTerms: ['express', 'express.js'] },
  { key: 'mongodb', label: 'MongoDB / Mongoose', matchTerms: ['mongodb', 'mongoose', 'nosql'] },
  { key: 'sql', label: 'MySQL / SQL Joins', matchTerms: ['sql', 'mysql', 'joins', '3nf', 'dbms', 'database'] },
  { key: 'js', label: 'JavaScript (ES6+)', matchTerms: ['javascript', 'es6', 'js'] },
  { key: 'ts', label: 'TypeScript', matchTerms: ['typescript'] },
  { key: 'java', label: 'Java (Core)', matchTerms: ['java'] },
  { key: 'dsa', label: 'DSA & Algorithms', matchTerms: ['dsa', 'data structures', 'algorithms', 'arrays', 'linked list', 'sorting', 'stacks'] },
  { key: 'oops', label: 'OOPS (4 Pillars)', matchTerms: ['oops', 'oop', 'inheritance', 'polymorphism', 'encapsulation', 'abstraction'] },
  { key: 'jwt', label: 'JWT & RBAC Security', matchTerms: ['jwt', 'authentication', 'rbac', 'bcrypt', 'security'] },
  { key: 'rest', label: 'RESTful APIs', matchTerms: ['rest', 'restful', 'api', 'apis'] },
  { key: 'testing', label: 'Testing & Debugging', matchTerms: ['testing', 'test', 'debugging', 'postman', 'sdlc'] },
  { key: 'git', label: 'Git & GitHub', matchTerms: ['git', 'github'] },
  { key: 'htmlcss', label: 'HTML5 / CSS3 / Bootstrap', matchTerms: ['html', 'css', 'bootstrap'] },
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
    'Commands: whoami | skills | tests | education | contact | clear',
  ],
  whoami: [
    'Karthikeyan M (karthikesavan2004)',
    'Role     : Full-Stack MERN Developer & Software Engineer',
    'Location : Chennai, Tamil Nadu, India | Immediate Joiner',
  ],
  skills: [
    'Frontend : React.js, JS ES6+, TypeScript, HTML5, CSS3, Bootstrap',
    'Backend  : Node.js, Express.js, REST APIs, JWT, Bcrypt, RBAC',
    'Database : MongoDB (Mongoose), MySQL (3NF, Joins, Subqueries)',
    'CS Core  : Java, DSA, OOPS, DBMS, SDLC, Node Test Runner',
  ],
  tests: [
    'PASS  dsa-interview-prep       (5/5 test suites passed)',
    'PASS  student-course-sql-oops  (3/3 OOPS + SQL + API tests passed)',
    'PASS  freshcart-mern           (1/1 Auth + RBAC + Order flow passed)',
    'PASS  taskflow-kanban          (1/1 Workspace + RBAC flow passed)',
  ],
  education: [
    'B.E. Computer Science & Engineering — CARE College of Engineering (Nov 2021 – May 2025)',
    'CGPA: 7.06 / 10 | Coursework: DSA, OOPS, DBMS, SDLC, OS, Networks',
  ],
  contact: [
    'Email    : karthikesavan23@gmail.com',
    'Phone    : +91 9342880040',
    'GitHub   : https://github.com/karthikesavan2004',
    'LinkedIn : https://www.linkedin.com/in/karthikeyan-m-287223368',
  ],
};
