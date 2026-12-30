import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, CheckCircle2, FileSearch, Send, Sparkles } from 'lucide-react';
import { jdPresets, knownSkillDictionary, profile } from '../data/portfolioData.js';

const QUICK_QUESTIONS = [
  'Why shortlist Karthikeyan?',
  'Explain his MERN & JWT projects',
  'What SQL & OOPS skills does he have?',
  'Show verified test results',
];

function buildAIReply(question) {
  const q = question.toLowerCase();
  if (q.includes('mern') || q.includes('jwt') || q.includes('freshcart') || q.includes('taskflow')) {
    return 'Karthikeyan built two full-stack MERN applications: FreshCart (10 REST endpoints, JWT auth, Bcrypt hashing, Admin RBAC, pagination) and TaskFlow (workspace-scoped Kanban board with TODO->DONE lifecycle and lead-only delete guards). Both run automated integration tests via Node Test Runner.';
  }
  if (q.includes('sql') || q.includes('oops') || q.includes('database') || q.includes('campus')) {
    return 'In CampusCore (student-course-sql-oops), he implemented the 4 OOPS pillars (abstract Person base class, Student inheritance, private #field encapsulation, polymorphic summaries) alongside a 3NF MySQL schema with foreign keys, capacity constraints, and INNER/LEFT/SELF JOIN queries.';
  }
  if (q.includes('test') || q.includes('verify') || q.includes('dsa')) {
    return 'All 4 code repositories include passing automated tests (10/10 total): dsa-interview-prep (5/5 DSA & SQL suites), student-course-sql-oops (3/3 OOPS + API tests), freshcart-mern (1/1 Auth + RBAC + Order flow), and taskflow-kanban (1/1 Workspace RBAC flow).';
  }
  if (q.includes('available') || q.includes('contact') || q.includes('cgpa') || q.includes('education')) {
    return `Karthikeyan graduated in May 2025 (B.E. Computer Science, CARE College of Engineering, CGPA 7.06/10) and is available immediately in Chennai or for relocation. Reach him at ${profile.email} or ${profile.phone}.`;
  }
  return 'Strong shortlist match: 2025 B.E. CSE graduate (7.06 CGPA) combining full-stack MERN engineering (React, Node, Express, MongoDB, JWT) with core CS fundamentals (Java, DSA, OOPS, 3NF MySQL) and 10/10 passing automated tests across 4 code repositories.';
}

export default function AskKarthikAI({ currentMode }) {
  const [aiTab, setAiTab] = useState('matcher');
  const [jdText, setJdText] = useState(jdPresets[0].text);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hi Recruiter! Ask me anything about Karthikeyan’s MERN architecture, SQL/OOPS depth, or test proofs — or switch to JD Match Analyzer to score a job description.',
    },
  ]);
  const [input, setInput] = useState('');

  const analysis = useMemo(() => {
    const text = jdText.toLowerCase();
    const matched = [];
    const missingOrNeutral = [];

    for (const skill of knownSkillDictionary) {
      const hit = skill.matchTerms.some((term) => {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
      });
      if (hit) matched.push(skill.label);
      else missingOrNeutral.push(skill.label);
    }

    const score = matched.length === 0 ? 72 : Math.min(98, Math.max(76, 66 + matched.length * 4));
    const recommendedRepos = [];
    if (text.includes('react') || text.includes('node') || text.includes('mern') || text.includes('jwt')) {
      recommendedRepos.push('freshcart-mern', 'taskflow-kanban');
    }
    if (text.includes('sql') || text.includes('oops') || text.includes('java') || text.includes('dbms')) {
      recommendedRepos.push('student-course-sql-oops');
    }
    if (text.includes('dsa') || text.includes('algorithm') || text.includes('data structure') || recommendedRepos.length === 0) {
      recommendedRepos.push('dsa-interview-prep');
    }

    return { matched, score, recommendedRepos: [...new Set(recommendedRepos)] };
  }, [jdText]);

  const sendQuestion = (qText) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    const reply = buildAIReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'ai', text: reply },
    ]);
    setInput('');
  };

  return (
    <section id="ai-copilot" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} /> AI RECRUITER CO-PILOT
            </span>
            <h2>JD Match Analyzer &amp; AI Assistant</h2>
            <p className="section-sub">
              Paste any Job Description to evaluate ATS alignment against verified GitHub repositories, or chat with Karthik AI.
            </p>
          </div>

          <div className="seg-tabs" role="tablist" aria-label="AI Co-Pilot Mode">
            <button
              type="button"
              role="tab"
              aria-selected={aiTab === 'matcher'}
              className={`seg-btn ${aiTab === 'matcher' ? 'active' : ''}`}
              onClick={() => setAiTab('matcher')}
            >
              <FileSearch size={15} />
              JD Match Analyzer
              {aiTab === 'matcher' && <motion.span layoutId="ai-tab-pill" className="seg-pill" />}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={aiTab === 'chat'}
              className={`seg-btn ${aiTab === 'chat' ? 'active' : ''}`}
              onClick={() => setAiTab('chat')}
            >
              <Bot size={15} />
              Ask Karthik AI
              {aiTab === 'chat' && <motion.span layoutId="ai-tab-pill" className="seg-pill" />}
            </button>
          </div>
        </div>

        {aiTab === 'matcher' ? (
          <div className="ai-grid">
            <div className="glass-card">
              <div className="preset-row">
                {jdPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="chip-btn"
                    onClick={() => setJdText(preset.text)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <label htmlFor="jd-input" className="input-label">
                Job Description / Interview Requirements
              </label>
              <textarea
                id="jd-input"
                rows="6"
                className="jd-textarea"
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste job requirements (e.g., React, Node.js, MongoDB, MySQL, OOPS, DSA, JWT)..."
              />
            </div>

            <div className="glass-card ai-result-card">
              <div className="match-header">
                <div>
                  <span className="eyebrow">COMPUTED ROLE ALIGNMENT</span>
                  <h3>{analysis.score}% Match Score</h3>
                </div>
                <div className="score-badge">{analysis.score}%</div>
              </div>

              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${analysis.score}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                />
              </div>

              <div className="matched-block">
                <span className="input-label">Matched Verified Skills ({analysis.matched.length})</span>
                <div className="tag-wrap">
                  {analysis.matched.length > 0 ? (
                    analysis.matched.map((s) => (
                      <span key={s} className="tag tag-success">
                        <CheckCircle2 size={12} /> {s}
                      </span>
                    ))
                  ) : (
                    <span className="muted-text">Add technical keywords on the left to inspect matching skills.</span>
                  )}
                </div>
              </div>

              <div className="matched-block">
                <span className="input-label">Recommended Repositories to Review</span>
                <div className="tag-wrap">
                  {analysis.recommendedRepos.map((repo) => (
                    <a
                      key={repo}
                      href={`https://github.com/${profile.handle}/${repo}`}
                      target="_blank"
                      rel="noreferrer"
                      className="tag tag-link"
                    >
                      github.com/{profile.handle}/{repo} ↗
                    </a>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <a href={currentMode.resumeFile} download={currentMode.resumeName} className="btn btn-primary">
                  Download Matching Resume (PDF)
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card chat-shell">
            <div className="preset-row">
              {QUICK_QUESTIONS.map((q) => (
                <button key={q} type="button" className="chip-btn" onClick={() => sendQuestion(q)}>
                  {q}
                </button>
              ))}
            </div>

            <div className="chat-log">
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-bubble ${msg.sender}`}>
                  <span className="chat-role">{msg.sender === 'ai' ? 'KARTHIK AI' : 'RECRUITER'}</span>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>

            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about MERN projects, JWT RBAC, MySQL schema, DSA, or availability..."
              />
              <button type="submit" className="btn btn-primary">
                <Send size={15} /> Ask
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
