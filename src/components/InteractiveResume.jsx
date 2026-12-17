import React, { useState } from 'react';

const RESUME_CONTENT = {
  mern: {
    headline: 'MERN Stack Developer (MongoDB | Express.js | React.js | Node.js)',
    sectionTitle: 'Professional Summary',
    summary:
      '2025 B.E. Computer Science graduate (CGPA: 7.06) and MERN Stack Developer experienced in designing, building, and testing full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Skilled in RESTful API architecture, JWT authentication, RBAC, responsive React UIs, and SQL.',
    skills: [
      { label: 'Frontend', val: 'React.js (Hooks, State), JS (ES6+), TypeScript, HTML5, CSS3, Bootstrap' },
      { label: 'Backend & APIs', val: 'Node.js, Express.js, RESTful APIs, JWT Auth, Bcrypt, RBAC Middleware' },
      { label: 'Databases', val: 'MongoDB (Mongoose ODM, Indexing), MySQL (3NF, Joins, Subqueries)' },
      { label: 'Tools & Testing', val: 'Git, GitHub, Postman, Vite, Node Test Runner, Chrome DevTools' },
    ],
    projects: [
      { name: 'FreshCart — MERN Grocery Platform', note: '10 REST endpoints, JWT + Bcrypt, RBAC, Pagination, API tests' },
      { name: 'TaskFlow — MERN Kanban Tracker', note: 'Workspace scoping, TODO->DONE lifecycle, Lead RBAC, Node tests' },
      { name: 'Student & Course REST API', note: 'Node.js OOPS models, 3NF MySQL schema, INNER/LEFT JOINs' },
    ],
    insights: {
      summary: 'Tailored for MERN / Full-Stack openings: zero filler, immediate-joiner clarity, and test-backed claims.',
      skills: 'Every listed backend keyword (JWT, Bcrypt, RBAC, Mongoose, 3NF) maps directly to live code in GitHub.',
      projects: 'Three full-stack & API repos replace static clones so technical screeners see real backend depth.',
      education: 'Highlights 7.06 CGPA (B.E. CSE 2025) & core coursework without lower-school score clutter.',
    },
  },
  swe: {
    headline: 'Software Engineer (DSA | OOPS | SQL | Full-Stack Web)',
    sectionTitle: 'Career Objective',
    summary:
      '2025 B.E. Computer Science graduate (CGPA: 7.06) with strong foundations in Programming, Data Structures & Algorithms, Object-Oriented Programming (OOPS), SQL Databases, and Full-Stack Web Technologies. Experienced in SDLC, automated testing, and debugging.',
    skills: [
      { label: 'Languages', val: 'JavaScript (ES6+), Java (Core), SQL, TypeScript' },
      { label: 'DSA & OOPS', val: 'Arrays, Strings, Linked Lists, Stacks, Queues, Merge/Quick Sort, 4 OOPS Pillars' },
      { label: 'Databases', val: 'MySQL (3NF, Joins, Group By, Subqueries), MongoDB (Mongoose ODM)' },
      { label: 'Engineering & Web', val: 'SDLC, Unit/Integration Testing, Debugging, React.js, Node.js, Express.js' },
    ],
    projects: [
      { name: 'CampusCore — SQL + OOPS System', note: 'Person->Student->Course OOPS, 3NF MySQL, 3/3 tests passing' },
      { name: 'FreshCart — Full-Stack Delivery App', note: 'SDLC lifecycle, 10 REST APIs, JWT auth, automated verification' },
      { name: 'DSA & SQL Interview Suite', note: 'Arrays, Linked Lists, Cycle Detection, Sorting & SQL Queries (5/5 tests)' },
    ],
    insights: {
      summary: 'Aligned with Software Engineer fresher assessments (DSA, OOPS, SQL, SDLC, Testing & Debugging).',
      skills: 'Surfaces Java, Core DSA structures, OOPS terminology, and SQL Joins upfront for ATS scanners.',
      projects: 'Leads with OOPS + 3NF SQL architecture before full-stack MERN projects for MNC interview rounds.',
      education: 'B.E. CSE (CARE College of Engineering, 2021–2025) + Relevant CS Coursework.',
    },
  },
};

export default function InteractiveResume({ profile, education, certifications, modeKey, setModeKey, currentMode }) {
  const [focusBlock, setFocusBlock] = useState('projects');
  const data = RESUME_CONTENT[modeKey];

  return (
    <section id="resume" className="band band-paper">
      <div className="container">
        <div className="editorial-head">
          <div>
            <span className="eyebrow">04 / INTERACTIVE DOSSIER</span>
            <h2>Resume Blueprint &amp; ATS Proof</h2>
          </div>

          <div className="seg-control">
            <button
              type="button"
              className={modeKey === 'mern' ? 'active' : ''}
              onClick={() => setModeKey('mern')}
            >
              MERN Stack Version
            </button>
            <button
              type="button"
              className={modeKey === 'swe' ? 'active' : ''}
              onClick={() => setModeKey('swe')}
            >
              Software Engineer Version
            </button>
          </div>
        </div>

        <div className="dossier-grid">
          <aside className="dossier-sidebar">
            <div className="ats-score-card">
              <div className="ats-ring">
                <span>ATS</span>
                <strong>READY</strong>
              </div>
              <div>
                <div className="mono-badge">1-PAGE A4 • ZERO FLUFF</div>
                <h4>{currentMode.resumeLabel}</h4>
                <p>Click any section on the resume sheet to inspect why it passes recruiter screening.</p>
              </div>
            </div>

            <div className="insight-box">
              <div className="insight-kicker">RECRUITER INSPECTOR // {focusBlock.toUpperCase()}</div>
              <p>{data.insights[focusBlock]}</p>
            </div>

            <div className="checklist-box">
              <div className="check-row">
                <span>Single-Column ATS Layout</span>
                <strong>PASS</strong>
              </div>
              <div className="check-row">
                <span>Verified GitHub Links</span>
                <strong>5 REPOS</strong>
              </div>
              <div className="check-row">
                <span>Automated Code Tests</span>
                <strong>10 / 10</strong>
              </div>
            </div>

            <div className="dossier-actions">
              <a href={currentMode.resumeFile} download className="btn btn-coral">
                Download A4 PDF ↓
              </a>
              <a href={currentMode.resumeFile} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                Open PDF Tab ↗
              </a>
            </div>
          </aside>

          <div className="a4-sheet" aria-label="Interactive Resume Sheet">
            <div className="a4-top">
              <div>
                <h3>KARTHIKEYAN M</h3>
                <div className="a4-role">{data.headline}</div>
                <div className="a4-contact">
                  {profile.location} • {profile.phone} • {profile.email} • github.com/{profile.handle}
                </div>
              </div>
              <span className="a4-stamp">A4 // 2026</span>
            </div>

            <button
              type="button"
              className={`a4-block ${focusBlock === 'summary' ? 'focused' : ''}`}
              onClick={() => setFocusBlock('summary')}
            >
              <div className="a4-h">{data.sectionTitle}</div>
              <p>{data.summary}</p>
            </button>

            <button
              type="button"
              className={`a4-block ${focusBlock === 'skills' ? 'focused' : ''}`}
              onClick={() => setFocusBlock('skills')}
            >
              <div className="a4-h">Technical Skills</div>
              <div className="a4-skills">
                {data.skills.map((s) => (
                  <div key={s.label}>
                    <strong>{s.label}:</strong> {s.val}
                  </div>
                ))}
              </div>
            </button>

            <button
              type="button"
              className={`a4-block ${focusBlock === 'projects' ? 'focused' : ''}`}
              onClick={() => setFocusBlock('projects')}
            >
              <div className="a4-h">Verified Engineering Projects</div>
              <div className="a4-projects">
                {data.projects.map((p) => (
                  <div key={p.name} className="a4-proj-row">
                    <strong>{p.name}</strong>
                    <span>{p.note}</span>
                  </div>
                ))}
              </div>
            </button>

            <button
              type="button"
              className={`a4-block ${focusBlock === 'education' ? 'focused' : ''}`}
              onClick={() => setFocusBlock('education')}
            >
              <div className="a4-h">Education &amp; Certifications</div>
              <div className="a4-edu-row">
                <strong>
                  {education.degree} — {education.institution}
                </strong>
                <span>
                  {education.period} • CGPA {education.cgpa}
                </span>
              </div>
              <div className="a4-certs">
                {certifications.map((c) => `${c.title} (${c.issuer}, ${c.year})`).join('  •  ')}
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
