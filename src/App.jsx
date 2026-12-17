import React, { useEffect, useState } from 'react';
import profilePhoto from './assets/profile.jpg';
import {
  architectureNodes,
  bentoCapabilities,
  certifications,
  education,
  marqueeItems,
  metrics,
  profile,
  projects,
  recruiterModes,
  terminalResponses,
} from './data/portfolioData.js';

const FILTERS = ['All', 'MERN', 'SQL & OOPS', 'DSA & SQL', 'Frontend'];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [modeKey, setModeKey] = useState('mern');
  const [scrollPct, setScrollPct] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 20 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const [roleIdx, setRoleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [activePipe, setActivePipe] = useState(architectureNodes[0].id);
  const [activeFilter, setActiveFilter] = useState('All');
  const [cardModes, setCardModes] = useState({});
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [termHistory, setTermHistory] = useState([
    { type: 'cmd', text: 'whoami' },
    ...terminalResponses.whoami.map((line) => ({ type: 'out', text: line })),
  ]);
  const [termInput, setTermInput] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const currentMode = recruiterModes[modeKey];
  const activePipeNode = architectureNodes.find((n) => n.id === activePipe) || architectureNodes[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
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
    const onMouseMove = (e) => {
      setPointer({
        x: Math.round((e.clientX / window.innerWidth) * 100),
        y: Math.round((e.clientY / window.innerHeight) * 100),
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
      isDeleting ? 35 : 65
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
    setTilt({ rx: Number((-py * 10).toFixed(2)), ry: Number((px * 10).toFixed(2)) });
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setTermHistory([]);
      return;
    }
    const output = terminalResponses[cmd] || [
      `Command not found: "${cmd}". Try "help", "whoami", "skills", "tests", or "contact".`,
    ];
    setTermHistory((prev) => [
      ...prev,
      { type: 'cmd', text: cmd },
      ...output.map((text) => ({ type: 'out', text })),
    ]);
  };

  const handleTermSubmit = (e) => {
    e.preventDefault();
    runCommand(termInput);
    setTermInput('');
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

  const filteredProjects =
    activeFilter === 'All' ? orderedProjects : orderedProjects.filter((p) => p.category === activeFilter);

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
      <div className="scroll-bar" style={{ width: `${scrollPct}%` }} />
      <div
        className="spotlight-overlay"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(16, 185, 129, 0.08), transparent 60%)`,
        }}
      />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            {profile.brand}
          </a>

          <div className="role-switcher" role="group" aria-label="Switch Recruiter Focus">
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
            <button type="button" className="kbd-btn" onClick={() => setResumeOpen(true)}>
              Resume View
            </button>
            <button type="button" className="kbd-btn" onClick={() => setCmdOpen(true)}>
              Ctrl+K
            </button>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-primary">
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* HERO */}
        <section className="hero">
          <div className="hero-grid">
            <div>
              <div className="status-pill">
                <span className="pulse-dot" />
                {profile.location} • Immediate Joiner
              </div>
              <h1 className="hero-title">{profile.name}</h1>
              <div className="hero-role">
                <span>&gt;_ {typedRole}</span>
                <span className="cursor" />
              </div>
              <div className="mode-banner">
                ACTIVE VIEW: {currentMode.label.toUpperCase()} — {currentMode.badge}
              </div>
              <p className="hero-desc">{currentMode.summary}</p>

              <div className="hero-cta">
                <a href={currentMode.resumeFile} download className="btn btn-primary">
                  Download Resume (PDF)
                </a>
                <button type="button" className="btn btn-amber" onClick={() => setResumeOpen(true)}>
                  Preview Resume
                </button>
                <a href="#pipeline" className="btn btn-outline">
                  Architecture Flow
                </a>
                <button type="button" className="btn btn-outline" onClick={copyEmail}>
                  {copied ? 'Copied Email!' : 'Copy Email'}
                </button>
              </div>

              <div className="metrics-strip">
                {metrics.map((m) => (
                  <div key={m.label} className="metric-box">
                    <div className={`metric-val ${m.accent}`}>{m.value}</div>
                    <div className="metric-lbl">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="portrait-stage"
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <div
                className="portrait-wrap"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="portrait-ring" />
                <div className="portrait-card">
                  <span className="vf-corner vf-tl" />
                  <span className="vf-corner vf-tr" />
                  <span className="vf-corner vf-bl" />
                  <span className="vf-corner vf-br" />
                  <span className="portrait-coords">{profile.coords}</span>
                  <span className="portrait-chip">B.E. CSE &apos;25 • 7.06 CGPA</span>
                  <img
                    src={profilePhoto}
                    alt="Karthikeyan M studio portrait in black blazer"
                    className="portrait-img"
                  />
                  <div className="portrait-overlay">
                    <div>
                      <strong>{profile.name}</strong>
                      <span>@{profile.handle}</span>
                    </div>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="cmd-chip">
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KINETIC MARQUEE */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* LIVE SYSTEM ARCHITECTURE VISUALIZER */}
        <section id="pipeline">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">01 / Interactive System Flow</div>
              <h2>How I Architect Full-Stack Applications</h2>
              <p className="sec-sub">
                Click any node in the pipeline to inspect real code and schemas from my GitHub repositories.
              </p>
            </div>
          </div>

          <div className="pipeline-rail">
            {architectureNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`pipe-node ${activePipe === node.id ? 'active' : ''}`}
                onClick={() => setActivePipe(node.id)}
              >
                <div className="pipe-step">STEP {node.step}</div>
                <div className="pipe-title">{node.title}</div>
                <div className="pipe-sub">{node.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="pipe-detail">
            <div>
              <span className="cat-badge">SOURCE: {activePipeNode.repo}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: '12px 0 8px' }}>
                {activePipeNode.title} — {activePipeNode.subtitle}
              </h3>
              <p style={{ color: 'var(--text-muted)', margin: '0 0 16px' }}>{activePipeNode.summary}</p>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                Inspect Full Code on GitHub ↗
              </a>
            </div>
            <pre className="code-panel">
              <code>{activePipeNode.code}</code>
            </pre>
          </div>
        </section>

        {/* BENTO CAPABILITIES */}
        <section id="capabilities">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">02 / Engineering Matrix</div>
              <h2>Full-Stack & CS Capabilities</h2>
              <p className="sec-sub">
                Switch between <strong>MERN Stack Mode</strong> and <strong>Software Engineer Mode</strong> in the header anytime.
              </p>
            </div>
          </div>

          <div className="bento-grid">
            {bentoCapabilities.map((item) => (
              <article key={item.num} className={`bento-card ${item.span === 'wide' ? 'wide' : ''}`}>
                <span className="bento-num">{item.num} //</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="tag-wrap">
                  {item.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* INTERACTIVE TERMINAL */}
        <section id="terminal">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">03 / Interactive Shell</div>
              <h2>Inspect Profile via CLI</h2>
              <p className="sec-sub">
                Run <code>tests</code>, <code>skills</code>, or <code>education</code> directly inside the terminal.
              </p>
            </div>
          </div>

          <div className="terminal-window">
            <div className="terminal-bar">
              <div className="traffic-lights">
                <span className="tl red" />
                <span className="tl yellow" />
                <span className="tl green" />
              </div>
              <span className="terminal-title">karthik@chennai:~/portfolio — bash</span>
              <span className="terminal-title">10/10 Tests Pass</span>
            </div>

            <div className="terminal-chips">
              {['whoami', 'skills', 'tests', 'education', 'contact', 'clear'].map((cmd) => (
                <button key={cmd} type="button" className="cmd-chip" onClick={() => runCommand(cmd)}>
                  $ {cmd}
                </button>
              ))}
            </div>

            <div className="terminal-body">
              {termHistory.map((entry, idx) => (
                <div key={idx} className="term-line">
                  {entry.type === 'cmd' ? (
                    <>
                      <span className="term-prompt">karthik@chennai:~$ </span>
                      <span>{entry.text}</span>
                    </>
                  ) : (
                    <span>{entry.text}</span>
                  )}
                </div>
              ))}

              <form onSubmit={handleTermSubmit} className="terminal-input-row">
                <span className="term-prompt">karthik@chennai:~$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="Type help, tests, skills..."
                  aria-label="Developer terminal command input"
                />
              </form>
            </div>
          </div>
        </section>

        {/* PROJECTS WITH ARCHITECTURE INSPECTOR */}
        <section id="projects">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">04 / Selected Work</div>
              <h2>Projects & Architecture Inspector</h2>
              <p className="sec-sub">
                Prioritized automatically for <strong>{currentMode.label}</strong>. Toggle <strong>Architecture</strong> to inspect routes.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f}
                  className={`pill ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const mode = cardModes[project.id] || 'overview';
              const isPriority = currentMode.priorityCategories.includes(project.category);
              return (
                <article key={project.id} className={`project-card ${isPriority ? 'priority-match' : ''}`}>
                  <div>
                    <div className="project-meta">
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className="cat-badge">
                          {project.category} • {project.year}
                        </span>
                        {isPriority && <span className="match-badge">TOP MATCH</span>}
                      </div>
                      <div className="mode-switch">
                        <button
                          type="button"
                          className={mode === 'overview' ? 'active' : ''}
                          onClick={() => setCardModes((m) => ({ ...m, [project.id]: 'overview' }))}
                        >
                          Overview
                        </button>
                        <button
                          type="button"
                          className={mode === 'arch' ? 'active' : ''}
                          onClick={() => setCardModes((m) => ({ ...m, [project.id]: 'arch' }))}
                        >
                          Architecture
                        </button>
                      </div>
                    </div>

                    <h3>{project.title}</h3>
                    <div className="project-sub">{project.subtitle}</div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                      {project.summary}
                    </p>

                    {mode === 'overview' ? (
                      <ul className="project-list">
                        {project.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className="arch-box">
                        <div className="arch-title">{project.architecture.highlight}</div>
                        {project.architecture.items.map((item) => (
                          <div key={item} className="arch-item">
                            {item}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="tag-wrap" style={{ marginBottom: 12 }}>
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="project-foot">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--emerald)', fontWeight: 600 }}
                      >
                        Explore Repository ↗
                      </a>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        github.com/{profile.handle}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">05 / Academic Foundation</div>
              <h2>Education & Certifications</h2>
            </div>
          </div>

          <div className="two-col">
            <article className="bento-card">
              <span className="bento-num">{education.period}</span>
              <h3>{education.degree}</h3>
              <p>
                {education.institution} • <strong style={{ color: 'var(--emerald)' }}>CGPA: {education.cgpa}</strong>
              </p>
              <div className="tag-wrap">
                {education.coursework.map((cw) => (
                  <span key={cw} className="tag">
                    {cw}
                  </span>
                ))}
              </div>
            </article>

            <article className="bento-card">
              <span className="bento-num">VERIFIED TRAINING</span>
              <h3>Certifications</h3>
              <div>
                {certifications.map((cert) => (
                  <div key={cert.title} className="cert-row">
                    <div>
                      <strong>{cert.title}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{cert.issuer}</div>
                    </div>
                    <span className="cat-badge">{cert.year}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* RESUME HUB (LIVE PDF VIEWER + DOWNLOAD) */}
        <section id="resume">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">06 / ATS Resume Center</div>
              <h2>View & Download Resume PDF</h2>
              <p className="sec-sub">
                Switch between tailored 1-page A4 ATS resumes for <strong>MERN Stack</strong> and <strong>Software Engineer</strong> roles.
              </p>
            </div>
          </div>

          <div className="resume-hub">
            <div className="resume-toolbar">
              <div className="role-switcher" role="group" aria-label="Select Resume PDF Version">
                {Object.values(recruiterModes).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={modeKey === mode.id ? 'active' : ''}
                    onClick={() => setModeKey(mode.id)}
                  >
                    {mode.resumeLabel}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={currentMode.resumeFile} target="_blank" rel="noreferrer" className="btn btn-outline">
                  Open PDF in Tab ↗
                </a>
                <a href={currentMode.resumeFile} download className="btn btn-primary">
                  Download {currentMode.resumeLabel} (PDF)
                </a>
              </div>
            </div>

            <iframe
              src={currentMode.resumeFile}
              title={currentMode.resumeLabel}
              className="pdf-frame"
            />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">07 / Connect</div>
              <h2>Let&apos;s Build Together</h2>
              <p className="sec-sub">Open immediately for Software Engineer & Full-Stack MERN Developer interviews.</p>
            </div>
          </div>

          <div className="bento-card two-col">
            <div>
              <h3>Direct Channels</h3>
              <p>Reach out directly for technical interviews, referrals, or full-stack engineering roles.</p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${profile.email}`} style={{ color: 'var(--emerald)' }}>
                  {profile.email}
                </a>
              </p>
              <p>
                <strong>Phone:</strong> {profile.phone}
              </p>
              <p>
                <strong>Location:</strong> {profile.location}
              </p>
              <div className="hero-cta" style={{ marginTop: 18, marginBottom: 0 }}>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                  LinkedIn
                </a>
                <button type="button" className="btn btn-primary" onClick={copyEmail}>
                  {copied ? 'Email Copied!' : 'Copy Email'}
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
                Send Interview Message
              </button>
              {formStatus && (
                <span style={{ color: 'var(--emerald)', fontSize: '0.88rem', fontWeight: 600 }}>
                  {formStatus}
                </span>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {profile.name} • Built with React + Vite •{' '}
          <a href={profile.github} target="_blank" rel="noreferrer" style={{ color: 'var(--emerald)' }}>
            github.com/{profile.handle}
          </a>
        </div>
      </footer>

      {/* Floating Bottom Glass Dock */}
      <nav className="floating-dock" aria-label="Floating section dock">
        <a href="#top" className="dock-link">Home</a>
        <a href="#pipeline" className="dock-link">Flow</a>
        <a href="#terminal" className="dock-link">CLI</a>
        <a href="#projects" className="dock-link">Projects</a>
        <a href="#resume" className="dock-link">Resume</a>
        <a href="#contact" className="dock-link">Contact</a>
      </nav>

      {/* Quick Jump Modal */}
      {cmdOpen && (
        <div className="modal-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-modal-head">
              <span>Quick Navigation</span>
              <span>ESC to close</span>
            </div>
            {[
              { id: 'pipeline', label: '01. Interactive System Architecture Flow' },
              { id: 'capabilities', label: '02. Engineering Capabilities' },
              { id: 'terminal', label: '03. Interactive Dev Terminal' },
              { id: 'projects', label: '04. Projects & Architecture Inspector' },
              { id: 'education', label: '05. Education & Certifications' },
              { id: 'resume', label: '06. View & Download Resume PDF' },
              { id: 'contact', label: '07. Contact & Links' },
            ].map((item) => (
              <button key={item.id} type="button" className="cmd-item" onClick={() => jumpTo(item.id)}>
                <span>{item.label}</span>
                <span>↵</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live Resume PDF Modal */}
      {resumeOpen && (
        <div className="modal-backdrop" onClick={() => setResumeOpen(false)}>
          <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
            <div className="resume-toolbar">
              <div>
                <div className="sec-eyebrow">1-Page A4 ATS PDF • {currentMode.label}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>{currentMode.resumeLabel}</h3>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="role-switcher">
                  {Object.values(recruiterModes).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      className={modeKey === mode.id ? 'active' : ''}
                      onClick={() => setModeKey(mode.id)}
                    >
                      {mode.id === 'mern' ? 'MERN' : 'SWE'}
                    </button>
                  ))}
                </div>
                <a href={currentMode.resumeFile} download className="btn btn-primary" style={{ padding: '8px 14px' }}>
                  Download PDF
                </a>
                <a
                  href={currentMode.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ padding: '8px 12px' }}
                >
                  Open Tab ↗
                </a>
                <button type="button" className="theme-btn" onClick={() => setResumeOpen(false)}>
                  Close
                </button>
              </div>
            </div>
            <iframe
              src={currentMode.resumeFile}
              title={`${currentMode.resumeLabel} Modal`}
              className="pdf-frame pdf-frame-modal"
            />
          </div>
        </div>
      )}
    </>
  );
}
