import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Layers, ListChecks } from 'lucide-react';

export default function ProjectStage({ projects, currentMode, activeFilter, setActiveFilter }) {
  const filters = ['All', 'MERN', 'SQL & OOPS', 'DSA & SQL', 'Frontend'];
  const visible =
    activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  const [selectedId, setSelectedId] = useState(projects[0].id);
  const activeProject = visible.find((p) => p.id === selectedId) || visible[0] || projects[0];
  const [tab, setTab] = useState('impact');

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">03 / SELECTED ENGINEERING WORK</span>
            <h2>Interactive Project &amp; Code Stage</h2>
            <p className="section-sub">
              Prioritized for <strong>{currentMode.label}</strong>. Inspect highlights, API endpoints, and live repository code.
            </p>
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
                  <span className="rail-num">0{index + 1}</span>
                  <div className="rail-meta">
                    <div className="rail-title-row">
                      <strong>{proj.title}</strong>
                      {isMatch && <span className="match-tag">TOP MATCH</span>}
                    </div>
                    <span>{proj.subtitle}</span>
                  </div>
                  <ArrowUpRight size={16} className="rail-arrow" />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.id}
              className="glass-card stage-canvas"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="stage-top">
                <div>
                  <span className="eyebrow">
                    {activeProject.category} • {activeProject.year}
                  </span>
                  <h3>{activeProject.title}</h3>
                  <p className="stage-subtitle">{activeProject.subtitle}</p>
                </div>

                <div className="seg-tabs">
                  <button
                    type="button"
                    className={`seg-btn ${tab === 'impact' ? 'active' : ''}`}
                    onClick={() => setTab('impact')}
                  >
                    <ListChecks size={14} /> Highlights
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${tab === 'api' ? 'active' : ''}`}
                    onClick={() => setTab('api')}
                  >
                    <Layers size={14} /> Endpoints
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${tab === 'code' ? 'active' : ''}`}
                    onClick={() => setTab('code')}
                  >
                    <Code2 size={14} /> Live Code
                  </button>
                </div>
              </div>

              <p className="muted-text" style={{ margin: 0 }}>
                {activeProject.summary}
              </p>

              {tab === 'impact' && (
                <ul className="stage-bullets">
                  {activeProject.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}

              {tab === 'api' && (
                <div className="endpoint-list">
                  {activeProject.endpoints.map((ep) => (
                    <div key={ep} className="endpoint-row">
                      <code>{ep}</code>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'code' && (
                <pre className="code-panel">
                  <code>{activeProject.codeSnippet}</code>
                </pre>
              )}

              <div className="stage-footer">
                <div className="tag-wrap">
                  {activeProject.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={activeProject.github} target="_blank" rel="noreferrer" className="btn btn-primary">
                  View Source <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
