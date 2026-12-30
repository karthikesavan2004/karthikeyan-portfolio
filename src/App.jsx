import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import profilePhoto from './assets/profile.jpg';
import NeuralCanvas from './components/NeuralCanvas.jsx';
import SkillRadar from './components/SkillRadar.jsx';
import ProjectStage from './components/ProjectStage.jsx';
import AskKarthikAI from './components/AskKarthikAI.jsx';
import {
  architectureNodes,
  certifications,
  education,
  metrics,
  profile,
  projects,
  radarAxes,
  recruiterModes,
  skillGroups,
  terminalResponses,
} from './data/portfolioData.js';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('km_theme') || 'dark');
  const [modeKey, setModeKey] = useState('mern');
  const [scrollPct, setScrollPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeFilter, setActiveFilter] = useState('All');
  const [activePipe, setActivePipe] = useState(architectureNodes[0].id);
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const [termHistory, setTermHistory] = useState([
    { type: 'cmd', text: 'tests' },
    ...terminalResponses.tests.map((line) => ({ type: 'out', text: line })),
  ]);
  const [termInput, setTermInput] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const currentMode = recruiterModes[modeKey];
  const activePipeNode = architectureNodes.find((n) => n.id === activePipe) || architectureNodes[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('km_theme', theme);
  }, [theme]);

  useEffect(() => {
    setRoleIdx(0);
    setTypedRole('');
    setIsDeleting(false);
  }, [modeKey]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const roles = currentMode.roles;
    const full = roles[roleIdx % roles.length];
    let pauseTimer;
    const timer = setTimeout(
      () => {
        if (!isDeleting && typedRole.length < full.length) {
          setTypedRole(full.slice(0, typedRole.length + 1));
        } else if (!isDeleting && typedRole.length === full.length) {
          pauseTimer = setTimeout(() => setIsDeleting(true), 1000);
        } else if (isDeleting && typedRole.length > 0) {
          setTypedRole(full.slice(0, typedRole.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      },
      isDeleting ? 34 : 62
    );
    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [typedRole, isDeleting, roleIdx, currentMode]);

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-py * 9).toFixed(2)), ry: Number((px * 9).toFixed(2)) });
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setTermHistory([]);
      return;
    }
    const output = terminalResponses[cmd] || [
      `Unknown command "${cmd}". Try: help, whoami, skills, tests, education, contact.`,
    ];
    setTermHistory((prev) => [
      ...prev,
      { type: 'cmd', text: cmd },
      ...output.map((text) => ({ type: 'out', text })),
    ]);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const jumpTo = (id) => {
    setCmdOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const orderedProjects = [...projects].sort((a, b) => {
    const aPri = currentMode.priorityCategories.includes(a.category) ? 0 : 1;
    const bPri = currentMode.priorityCategories.includes(b.category) ? 0 : 1;
    return aPri - bPri;
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Interview Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormStatus('Opening your email client...');
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <NeuralCanvas theme={theme} />
      <div className="scroll-bar" style={{ width: `${scrollPct}%` }} />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            {profile.brand}
          </a>

          <div className="role-switcher" role="group" aria-label="Recruiter Role Mode">
            {Object.values(recruiterModes).map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={modeKey === mode.id ? 'active' : ''}
                onClick={() => setModeKey(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-pill hide-mobile"
              onClick={() => setCmdOpen(true)}
            >
              Ctrl+K
            </button>
            <button
              type="button"
              className="icon-pill"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle Light and Dark Mode"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <a
              href={currentMode.resumeFile}
              download={currentMode.resumeName}
              className="btn btn-primary"
              style={{ padding: '8px 14px' }}
            >
              <Download size={15} />
              Resume
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* 01 HERO */}
        <section className="hero">
          <div className="hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="status-pill">
                <span className="pulse-dot" />
                {profile.location} • Immediate Joiner
              </div>

              <h1 className="hero-title">
                {profile.name.split(' ')[0]} <span>{profile.name.split(' ')[1]}</span>
              </h1>

              <div className="hero-type">
                &gt;_ {typedRole}
                <span style={{ color: 'var(--primary)' }}>|</span>
              </div>

              <p className="hero-summary">{currentMode.summary}</p>

              <div className="hero-cta">
                <a
                  href={currentMode.resumeFile}
                  download={currentMode.resumeName}
                  className="btn btn-primary"
                >
                  <FileDown size={17} /> Download Resume (PDF)
                </a>
                <a href="#ai-copilot" className="btn btn-outline">
                  <Sparkles size={16} /> AI JD Match
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Github size={16} /> GitHub
                </a>
                <button type="button" className="btn btn-outline" onClick={copyEmail}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>

              <div className="metrics-grid">
                {metrics.map((m) => (
                  <div key={m.label} className="metric-tile">
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="portrait-stage"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <div
                className="portrait-wrap"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="portrait-inner">
                  <div className="portrait-badge-top">
                    <span className="mini-pill accent">B.E. CSE &apos;25</span>
                    <span className="mini-pill">7.06 CGPA</span>
                  </div>
                  <img
                    src={profilePhoto}
                    alt="Karthikeyan M studio portrait in black blazer"
                    className="portrait-img"
                  />
                  <div className="portrait-footer">
                    <div>
                      <strong>{profile.name}</strong>
                      <span>@{profile.handle}</span>
                    </div>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="mini-pill accent">
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 02 SKILL RADAR & BENTO MATRIX */}
        <section id="skills" className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">02 / ENGINEERING MATRIX</span>
              <h2>Skill Radar &amp; Core Stack</h2>
              <p className="section-sub">
                Balanced across MERN full-stack development, relational SQL, OOPS design, and DSA problem-solving.
              </p>
            </div>
          </div>

          <div className="skills-layout">
            <div className="glass-card">
              <SkillRadar axes={radarAxes} />
            </div>

            <div className="skills-cards">
              {skillGroups.map((group) => (
                <article key={group.id} className="glass-card skill-box">
                  <h3>{group.title}</h3>
                  <div className="tag-wrap">
                    {group.items.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 SPLIT PROJECT & CODE STAGE */}
        <ProjectStage
          projects={orderedProjects}
          currentMode={currentMode}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        {/* 04 AI RECRUITER CO-PILOT */}
        <AskKarthikAI currentMode={currentMode} />

        {/* 05 ARCHITECTURE PIPELINE & TERMINAL */}
        <section id="architecture" className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">05 / SYSTEM ARCHITECTURE &amp; CLI</span>
              <h2>Full-Stack Request Pipeline &amp; Test Shell</h2>
            </div>
          </div>

          <div className="pipe-rail">
            {architectureNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`pipe-node ${activePipe === node.id ? 'active' : ''}`}
                onClick={() => setActivePipe(node.id)}
              >
                <span>STEP {node.step}</span>
                <strong>{node.title}</strong>
                <small>{node.subtitle}</small>
              </button>
            ))}
          </div>

          <div className="two-col">
            <div className="glass-card">
              <span className="eyebrow">SOURCE: {activePipeNode.repo}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: '6px 0 8px' }}>
                {activePipeNode.title} — {activePipeNode.subtitle}
              </h3>
              <p className="muted-text" style={{ marginBottom: 18 }}>
                {activePipeNode.summary}
              </p>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                <Github size={16} /> Inspect All 5 Repositories <ExternalLink size={14} />
              </a>
            </div>

            <div className="cli-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#38bdf8' }}>
                  <Terminal size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  karthik@chennai:~/portfolio
                </span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['whoami', 'skills', 'tests', 'education', 'clear'].map((cmd) => (
                    <button key={cmd} type="button" className="chip-btn" onClick={() => runCommand(cmd)}>
                      $ {cmd}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cli-output">
                {termHistory.map((entry, idx) => (
                  <div key={idx} style={{ whiteSpace: 'pre-wrap', marginBottom: 3 }}>
                    {entry.type === 'cmd' ? (
                      <>
                        <span style={{ color: '#10b981' }}>karthik@chennai:~$ </span>
                        <span>{entry.text}</span>
                      </>
                    ) : (
                      <span>{entry.text}</span>
                    )}
                  </div>
                ))}
              </div>

              <form
                className="cli-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(termInput);
                  setTermInput('');
                }}
              >
                <span style={{ color: '#10b981' }}>karthik@chennai:~$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="Type help, tests, skills..."
                  aria-label="Terminal command"
                />
              </form>
            </div>
          </div>
        </section>

        {/* 06 DIRECT RESUME DOWNLOAD VAULT + EDUCATION */}
        <section id="resume" className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">06 / RESUME &amp; CREDENTIALS</span>
              <h2>Direct Resume Downloads &amp; Education</h2>
              <p className="section-sub">
                One-click ATS-friendly 1-page A4 PDF downloads tailored for both MERN &amp; Software Engineer roles.
              </p>
            </div>
          </div>

          <div className="resume-cards" style={{ marginBottom: 18 }}>
            <article className="glass-card resume-card">
              <div>
                <span className="eyebrow">TAILORED FOR FULL-STACK ROLES</span>
                <h3>MERN Stack Developer Resume</h3>
                <p className="muted-text">
                  Highlights FreshCart MERN, TaskFlow Kanban, CampusCore REST API, MongoDB/Mongoose, JWT RBAC, and React.js.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href="/Karthikeyan_M_MERN_Resume.pdf"
                  download="Karthikeyan_M_MERN_Resume.pdf"
                  className="btn btn-primary"
                >
                  <Download size={16} /> Download MERN PDF
                </a>
                <a
                  href="/Karthikeyan_M_MERN_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Open Link <ExternalLink size={14} />
                </a>
              </div>
            </article>

            <article className="glass-card resume-card">
              <div>
                <span className="eyebrow">TAILORED FOR MNC &amp; SDE ROLES</span>
                <h3>Software Engineer Resume</h3>
                <p className="muted-text">
                  Highlights DSA (Arrays, Linked Lists, Stacks, Sorting), 4 OOPS Pillars, MySQL 3NF &amp; Joins, SDLC, and Testing.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a
                  href="/Karthikeyan_M_Software_Engineer_Resume.pdf"
                  download="Karthikeyan_M_Software_Engineer_Resume.pdf"
                  className="btn btn-primary"
                >
                  <Download size={16} /> Download SWE PDF
                </a>
                <a
                  href="/Karthikeyan_M_Software_Engineer_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Open Link <ExternalLink size={14} />
                </a>
              </div>
            </article>
          </div>

          <div className="two-col">
            <article className="glass-card">
              <span className="eyebrow">{education.period}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: '6px 0 6px' }}>{education.degree}</h3>
              <p className="muted-text" style={{ marginBottom: 14 }}>
                {education.institution} • <strong style={{ color: 'var(--secondary)' }}>CGPA: {education.cgpa}</strong>
              </p>
              <div className="tag-wrap">
                {education.coursework.map((cw) => (
                  <span key={cw} className="tag">
                    {cw}
                  </span>
                ))}
              </div>
            </article>

            <article className="glass-card">
              <span className="eyebrow">
                <Award size={14} /> CERTIFICATIONS
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: '6px 0 10px' }}>Verified Training</h3>
              <div>
                {certifications.map((cert) => (
                  <div key={cert.title} className="cert-row">
                    <div>
                      <strong>{cert.title}</strong>
                      <div className="muted-text" style={{ fontSize: '0.82rem' }}>
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="tag">{cert.year}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* 07 CONTACT */}
        <section id="contact" className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">07 / CONNECT</span>
              <h2>Schedule an Interview</h2>
              <p className="section-sub">Open immediately for Software Engineer &amp; Full-Stack MERN Developer opportunities.</p>
            </div>
          </div>

          <div className="glass-card two-col">
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', marginTop: 0 }}>Direct Contact</h3>
              <p className="muted-text" style={{ marginBottom: 16 }}>
                Reach out directly via email, phone, GitHub, or LinkedIn.
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} color="var(--primary)" />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} color="var(--secondary)" />
                <span>{profile.phone}</span>
              </p>
              <div className="hero-cta" style={{ marginTop: 18, marginBottom: 0 }}>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Github size={16} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <button type="button" className="btn btn-primary" onClick={copyEmail}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied Email!' : 'Copy Email'}
                </button>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input
                type="text"
                placeholder="Your Name / Recruiter Name"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              />
              <textarea
                rows="4"
                placeholder="Interview schedule or role details..."
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              />
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
              {formStatus && <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{formStatus}</span>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {profile.name} • React + Framer Motion + Neural Canvas •{' '}
          <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)' }}>
            github.com/{profile.handle}
          </a>
        </div>
      </footer>

      {/* Floating Glass Dock */}
      <nav className="floating-dock" aria-label="Quick section dock">
        <a href="#top" className="dock-link">Home</a>
        <a href="#skills" className="dock-link">Radar</a>
        <a href="#projects" className="dock-link">Projects</a>
        <a href="#ai-copilot" className="dock-link">AI Match</a>
        <a href="#resume" className="dock-link">Resume</a>
        <a href="#contact" className="dock-link">Contact</a>
      </nav>

      {/* Command Palette */}
      {cmdOpen && (
        <div className="modal-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-head">
              <span>QUICK NAVIGATION</span>
              <span>ESC</span>
            </div>
            {[
              { id: 'skills', label: '02 / Skill Radar & Engineering Stack' },
              { id: 'projects', label: '03 / Project & Live Code Stage' },
              { id: 'ai-copilot', label: '04 / AI JD Match Analyzer & Chat' },
              { id: 'architecture', label: '05 / System Architecture & CLI' },
              { id: 'resume', label: '06 / Download Resume PDFs' },
              { id: 'contact', label: '07 / Contact & Links' },
            ].map((item) => (
              <button key={item.id} type="button" className="cmd-row" onClick={() => jumpTo(item.id)}>
                <span>{item.label}</span>
                <span>↵</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
