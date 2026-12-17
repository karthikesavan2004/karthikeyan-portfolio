import React, { useEffect, useState } from 'react';
import profilePhoto from './assets/profile.jpg';
import {
  bentoCapabilities,
  certifications,
  education,
  metrics,
  profile,
  projects,
  terminalResponses,
} from './data/portfolioData.js';

const FILTERS = ['All', 'MERN', 'SQL & OOPS', 'DSA & SQL', 'Frontend'];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [scrollPct, setScrollPct] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [activeFilter, setActiveFilter] = useState('All');
  const [cardModes, setCardModes] = useState({});
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const [termHistory, setTermHistory] = useState([
    { type: 'cmd', text: 'whoami' },
    ...terminalResponses.whoami.map((line) => ({ type: 'out', text: line })),
  ]);
  const [termInput, setTermInput] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const full = profile.roles[roleIdx];
    const timer = setTimeout(
      () => {
        if (!isDeleting && typedRole.length < full.length) {
          setTypedRole(full.slice(0, typedRole.length + 1));
        } else if (!isDeleting && typedRole.length === full.length) {
          setTimeout(() => setIsDeleting(true), 1100);
        } else if (isDeleting && typedRole.length > 0) {
          setTypedRole(full.slice(0, typedRole.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIdx((i) => (i + 1) % profile.roles.length);
        }
      },
      isDeleting ? 38 : 68
    );
    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, roleIdx]);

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

  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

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

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" />
            {profile.brand}
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#capabilities">Capabilities</a>
            <a href="#terminal">Terminal</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <button type="button" className="kbd-btn" onClick={() => setCmdOpen(true)}>
              Quick Jump <span>Ctrl+K</span>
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
              <p className="hero-desc">{profile.summary}</p>

              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">
                  Inspect Projects
                </a>
                <a href="#terminal" className="btn btn-outline">
                  Open Dev Terminal
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                  LinkedIn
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

            <div className="portrait-wrap">
              <div className="portrait-glow" />
              <div className="portrait-card">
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
        </section>

        {/* BENTO CAPABILITIES */}
        <section id="capabilities">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">01 / Engineering Matrix</div>
              <h2>Full-Stack & CS Capabilities</h2>
              <p className="sec-sub">
                Combining MERN web engineering with relational SQL, OOPS design, and DSA fundamentals.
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
              <div className="sec-eyebrow">02 / Interactive Shell</div>
              <h2>Inspect Profile via CLI</h2>
              <p className="sec-sub">
                Click a quick command below or type <code>help</code> to explore verified test results and skills.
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
              <span className="terminal-title">Node v22</span>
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
              <div className="sec-eyebrow">03 / Selected Work</div>
              <h2>Projects & Architecture Inspector</h2>
              <p className="sec-sub">
                Toggle between <strong>Overview</strong> and <strong>Architecture</strong> on each card to inspect APIs & schemas.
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
              return (
                <article key={project.id} className="project-card">
                  <div>
                    <div className="project-meta">
                      <span className="cat-badge">
                        {project.category} • {project.year}
                      </span>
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
              <div className="sec-eyebrow">04 / Academic Foundation</div>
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

        {/* CONTACT */}
        <section id="contact">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">05 / Connect</div>
              <h2>Let&apos;s Build Together</h2>
              <p className="sec-sub">Open for Software Engineer & Full-Stack MERN Developer interviews.</p>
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

      {cmdOpen && (
        <div className="modal-backdrop" onClick={() => setCmdOpen(false)}>
          <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-modal-head">
              <span>Quick Navigation</span>
              <span>ESC to close</span>
            </div>
            {[
              { id: 'capabilities', label: '01. Engineering Capabilities' },
              { id: 'terminal', label: '02. Interactive Dev Terminal' },
              { id: 'projects', label: '03. Projects & Architecture Inspector' },
              { id: 'education', label: '04. Education & Certifications' },
              { id: 'contact', label: '05. Contact & Links' },
            ].map((item) => (
              <button key={item.id} type="button" className="cmd-item" onClick={() => jumpTo(item.id)}>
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
