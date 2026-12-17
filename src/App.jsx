import React, { useEffect, useState } from 'react';
import {
  certifications,
  education,
  profile,
  projects,
  skillGroups,
} from './data/portfolioData.js';

const PROJECT_FILTERS = ['All', 'MERN', 'SQL & OOPS', 'DSA & SQL', 'Frontend'];

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeFilter, setActiveFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Interview / Opportunity Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormStatus('Opening your email client to send the message...');
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            {profile.brand}
          </a>
          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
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
          <span className="badge">{profile.location} • Open to Full-Time Roles</span>
          <h1>{profile.name}</h1>
          <p className="hero-subtitle">{profile.role}</p>
          <p className="hero-desc">{profile.summary}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
              GitHub Profile
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
              LinkedIn
            </a>
            <button type="button" className="btn btn-outline" onClick={copyEmail}>
              {copied ? 'Email Copied!' : 'Copy Email'}
            </button>
          </div>

          <div className="stats-grid">
            {profile.highlights.map((item) => (
              <div key={item.label} className="stat-card">
                <div className="stat-label">{item.label}</div>
                <div className="stat-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="section-header">
            <div>
              <h2>Technical Skills & CS Fundamentals</h2>
              <p>Core technologies across Full-Stack MERN, Relational SQL, OOPS, and Testing</p>
            </div>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.id} className="card">
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="section-header">
            <div>
              <h2>Featured Projects</h2>
              <p>Full-stack MERN apps, OOPS + 3NF SQL architecture, and DSA solutions</p>
            </div>
            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {PROJECT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`pill ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="card project-card">
                <div>
                  <div className="project-top">
                    <span className="project-cat">{project.category}</span>
                    <span className="stat-label">{project.year}</span>
                  </div>
                  <h3 style={{ marginTop: 6 }}>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <ul className="project-bullets">
                    {project.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="tag-list" style={{ marginBottom: 12 }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--accent)', fontWeight: 600 }}
                    >
                      View Source on GitHub →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education">
          <div className="section-header">
            <div>
              <h2>Education & Certifications</h2>
              <p>Academic background and verified full-stack training</p>
            </div>
          </div>

          <div className="two-col">
            <article className="card">
              <span className="project-cat">{education.period}</span>
              <h3 style={{ marginTop: 6 }}>{education.degree}</h3>
              <p className="project-summary">
                {education.institution} • <strong>CGPA: {education.cgpa}</strong>
              </p>
              <div className="tag-list">
                {education.coursework.map((cw) => (
                  <span key={cw} className="tag">
                    {cw}
                  </span>
                ))}
              </div>
            </article>

            <article className="card">
              <h3>Certifications & Training</h3>
              <div>
                {certifications.map((cert) => (
                  <div key={cert.title} className="cert-item">
                    <div>
                      <strong>{cert.title}</strong>
                      <div className="stat-label" style={{ textTransform: 'none' }}>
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

        {/* CONTACT */}
        <section id="contact">
          <div className="section-header">
            <div>
              <h2>Get In Touch</h2>
              <p>Available immediately for Software Engineer & Full-Stack MERN Developer roles</p>
            </div>
          </div>

          <div className="card contact-box">
            <div>
              <h3>Direct Contact</h3>
              <p className="project-summary">
                Reach out directly via email, phone, or connect on LinkedIn and GitHub.
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${profile.email}`} style={{ color: 'var(--accent)' }}>
                  {profile.email}
                </a>
              </p>
              <p>
                <strong>Phone:</strong> {profile.phone}
              </p>
              <p>
                <strong>Location:</strong> {profile.location}
              </p>
              <div className="hero-cta" style={{ marginTop: 16, marginBottom: 0 }}>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                  LinkedIn
                </a>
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
                placeholder="Message or interview details..."
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              />
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
              {formStatus && <div className="status-msg">{formStatus}</div>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © {new Date().getFullYear()} {profile.name} • Built with React & Vite
        </div>
      </footer>
    </>
  );
}
