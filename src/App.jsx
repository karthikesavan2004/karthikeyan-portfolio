import React, { useEffect, useState } from 'react';
import profilePhoto from './assets/profile.jpg';
import ProjectStage from './components/ProjectStage.jsx';
import InteractiveResume from './components/InteractiveResume.jsx';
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

export default function App() {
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
          pauseTimer = setTimeout(() => setIsDeleting(true), 1050);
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
    setTilt({ rx: Number((-py * 8).toFixed(2)), ry: Number((px * 8).toFixed(2)) });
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
      <div className="scroll-bar" style={{ width: `${scrollPct}%` }} />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" />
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
            <button type="button" className="kbd-btn" onClick={() => setCmdOpen(true)}>
              Jump Ctrl+K
            </button>
            <a href="#resume" className="btn btn-coral">
              Resume Dossier
            </a>
          </div>
        </div>
      </header>

      {/* HERO EDITORIAL SPREAD */}
      <section id="top" className="hero-spread">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="avail-tag">
                <span className="avail-dot" />
                {profile.location} • IMMEDIATE JOINER
              </div>

              <h1 className="hero-name">
                KARTHIKEYAN <span>M.</span>
              </h1>

              <div className="hero-type">
                &gt;_ {typedRole}
                <span style={{ color: 'var(--coral)' }}>|</span>
              </div>

              <p className="hero-summary">{currentMode.summary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-ink">
                  Explore Project Stage →
                </a>
                <a href="#resume" className="btn btn-coral">
                  Interactive Resume Dossier
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                  GitHub ↗
                </a>
                <button type="button" className="btn btn-outline-dark" onClick={copyEmail}>
                  {copied ? 'Copied Email!' : 'Copy Email'}
                </button>
              </div>

              <div className="hero-stats">
                {metrics.map((m) => (
                  <div key={m.label} className="stat-cell">
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="portrait-editorial"
              onMouseMove={handlePortraitMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div className="portrait-topbar">
                <span>{profile.coords}</span>
                <span className="portrait-badge-volt">B.E. CSE &apos;25 • 7.06 CGPA</span>
              </div>
              <img
                src={profilePhoto}
                alt="Karthikeyan M studio portrait in black blazer"
                className="portrait-cutout"
              />
              <div className="portrait-caption">
                <div>
                  <strong>{profile.name}</strong>
                  <span>@{profile.handle}</span>
                </div>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cli-chip">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC RIBBON */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="ribbon-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 01 CAPABILITIES MATRIX */}
      <section id="capabilities" className="band band-paper">
        <div className="container">
          <div className="editorial-head">
            <div>
              <span className="eyebrow">01 / ENGINEERING MATRIX</span>
              <h2>Core Technical Capabilities</h2>
            </div>
            <span className="mono-badge">ACTIVE VIEW: {currentMode.label.toUpperCase()}</span>
          </div>

          <div className="cap-grid">
            {bentoCapabilities.map((cap) => (
              <article key={cap.num} className="cap-cell">
                <div className="cap-num">{cap.num} //</div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
                <div className="chip-row">
                  {cap.tags.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 SPLIT-SCREEN PROJECT STAGE */}
      <ProjectStage
        projects={orderedProjects}
        currentMode={currentMode}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {/* 03 MIDNIGHT INK CONTRAST BAND: ARCHITECTURE + CLI */}
      <section id="blueprint" className="band band-ink">
        <div className="container">
          <div className="editorial-head">
            <div>
              <span className="eyebrow">03 / SYSTEM BLUEPRINT &amp; CLI</span>
              <h2>Live Architecture &amp; Test Shell</h2>
            </div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-coral">
              Inspect 5 Repos on GitHub ↗
            </a>
          </div>

          <div className="pipe-grid">
            {architectureNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                className={`pipe-btn ${activePipe === node.id ? 'active' : ''}`}
                onClick={() => setActivePipe(node.id)}
              >
                <span>STEP {node.step}</span>
                <strong>{node.title}</strong>
                <small>{node.subtitle}</small>
              </button>
            ))}
          </div>

          <div className="ink-split">
            <div className="code-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow" style={{ margin: 0 }}>
                  SOURCE: {activePipeNode.repo}
                </span>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '0.86rem', margin: '8px 0 0' }}>
                {activePipeNode.summary}
              </p>
              <pre>
                <code>{activePipeNode.code}</code>
              </pre>
            </div>

            <div className="cli-card">
              <div className="cli-chips">
                {['whoami', 'skills', 'tests', 'education', 'contact', 'clear'].map((cmd) => (
                  <button key={cmd} type="button" className="cli-chip" onClick={() => runCommand(cmd)}>
                    $ {cmd}
                  </button>
                ))}
              </div>
              <div className="cli-output">
                {termHistory.map((entry, idx) => (
                  <div key={idx} style={{ whiteSpace: 'pre-wrap', marginBottom: 3 }}>
                    {entry.type === 'cmd' ? (
                      <>
                        <span style={{ color: 'var(--volt)' }}>karthik@chennai:~$ </span>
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
                <span style={{ color: 'var(--volt)' }}>karthik@chennai:~$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="Type help, tests, skills..."
                  aria-label="Developer CLI command"
                />
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 04 UNIQUE INTERACTIVE RESUME DOSSIER (NO IFRAME!) */}
      <InteractiveResume
        profile={profile}
        education={education}
        certifications={certifications}
        modeKey={modeKey}
        setModeKey={setModeKey}
        currentMode={currentMode}
      />

      {/* 05 CONTACT BAND */}
      <section id="contact" className="band band-light">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="eyebrow">05 / LET&apos;S WORK TOGETHER</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', margin: '6px 0 12px' }}>
                Ready to contribute from Day One.
              </h2>
              <p style={{ color: 'var(--muted)', maxWidth: 460 }}>
                Open for Software Engineer &amp; Full-Stack MERN Developer interviews across Chennai, Bengaluru, and remote teams.
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${profile.email}`} style={{ color: 'var(--coral-deep)', fontWeight: 700 }}>
                  {profile.email}
                </a>
              </p>
              <p>
                <strong>Phone:</strong> {profile.phone}
              </p>
              <div className="hero-actions" style={{ marginTop: 18, marginBottom: 0 }}>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ink">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                  LinkedIn
                </a>
                <button type="button" className="btn btn-coral" onClick={copyEmail}>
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
              <button type="submit" className="btn btn-ink">
                Send Interview Message →
              </button>
              {formStatus && (
                <span style={{ color: 'var(--emerald)', fontWeight: 600, fontSize: '0.88rem' }}>
                  {formStatus}
                </span>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {profile.name} • CHENNAI, INDIA • GITHUB.COM/{profile.handle.toUpperCase()}
        </div>
      </footer>

      {/* Floating Pill Dock */}
      <nav className="floating-dock" aria-label="Quick navigation dock">
        <a href="#top" className="dock-link">Top</a>
        <a href="#capabilities" className="dock-link">Matrix</a>
        <a href="#projects" className="dock-link">Stage</a>
        <a href="#blueprint" className="dock-link">CLI</a>
        <a href="#resume" className="dock-link">Dossier</a>
        <a href="#contact" className="dock-link">Hire</a>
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
              { id: 'capabilities', label: '01 / Core Engineering Matrix' },
              { id: 'projects', label: '02 / Interactive Project Stage' },
              { id: 'blueprint', label: '03 / System Blueprint & CLI' },
              { id: 'resume', label: '04 / Interactive Resume Dossier' },
              { id: 'contact', label: '05 / Contact & Interview Links' },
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
