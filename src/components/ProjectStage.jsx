import React, { useState } from 'react';

export default function ProjectStage({ projects, currentMode, activeFilter, setActiveFilter }) {
  const filters = ['All', 'MERN', 'SQL & OOPS', 'DSA & SQL', 'Frontend'];
  const visible =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const [selectedId, setSelectedId] = useState(projects[0].id);
  const activeProject = visible.find((p) => p.id === selectedId) || visible[0] || projects[0];
  const [tab, setTab] = useState('impact');

  return (
    <section id="projects" className="band band-light">
      <div className="container">
        <div className="editorial-head">
          <div>
            <span className="eyebrow">02 / SELECTED WORK</span>
            <h2>Interactive Project Stage</h2>
          </div>
          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={activeFilter === f}
                className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
                onClick={() => {
                  setActiveFilter(f);
                  const next = f === 'All' ? projects : projects.filter((p) => p.category === f);
                  if (next[0]) setSelectedId(next[0].id);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="stage-layout">
          <div className="stage-rail" role="listbox" aria-label="Project list">
            {visible.map((proj, index) => {
              const isSelected = proj.id === activeProject.id;
              const isMatch = currentMode.priorityCategories.includes(proj.category);
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`rail-item ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedId(proj.id)}
                >
                  <div className="rail-num">0{index + 1}</div>
                  <div className="rail-meta">
                    <div className="rail-title-row">
                      <strong>{proj.title}</strong>
                      {isMatch && <span className="match-tag">MATCH</span>}
                    </div>
                    <span>{proj.subtitle}</span>
                  </div>
                  <span className="rail-arrow">{isSelected ? '→' : '↗'}</span>
                </button>
              );
            })}
          </div>

          <article className="stage-canvas">
            <div className="stage-top">
              <div>
                <span className="mono-badge">
                  {activeProject.category} • {activeProject.year}
                </span>
                <h3>{activeProject.title}</h3>
                <p className="stage-subtitle">{activeProject.subtitle}</p>
              </div>
              <div className="seg-control">
                <button
                  type="button"
                  className={tab === 'impact' ? 'active' : ''}
                  onClick={() => setTab('impact')}
                >
                  Highlights
                </button>
                <button
                  type="button"
                  className={tab === 'arch' ? 'active' : ''}
                  onClick={() => setTab('arch')}
                >
                  API &amp; Schema
                </button>
              </div>
            </div>

            <p className="stage-summary">{activeProject.summary}</p>

            {tab === 'impact' ? (
              <ul className="stage-bullets">
                {activeProject.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : (
              <div className="stage-arch">
                <div className="arch-label">{activeProject.architecture.highlight}</div>
                {activeProject.architecture.items.map((item) => (
                  <div key={item} className="arch-row">
                    <code>{item}</code>
                  </div>
                ))}
              </div>
            )}

            <div className="stage-footer">
              <div className="chip-row">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={activeProject.github} target="_blank" rel="noreferrer" className="btn btn-ink">
                Open Repository ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
