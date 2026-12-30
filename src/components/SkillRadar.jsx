import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SkillRadar({ axes }) {
  const [hovered, setHovered] = useState(null);
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 104;
  const levels = [0.25, 0.5, 0.75, 1];

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / axes.length - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const polygonPoints = axes
    .map((item, idx) => {
      const p = getPoint(idx, item.score / 100);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="radar-wrap">
      <svg viewBox={`0 0 ${size} ${size}`} className="radar-svg" role="img" aria-label="Engineering proficiency radar chart">
        {levels.map((lvl) => {
          const pts = axes
            .map((_, idx) => {
              const p = getPoint(idx, lvl);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return <polygon key={lvl} points={pts} className="radar-grid" />;
        })}

        {axes.map((item, idx) => {
          const end = getPoint(idx, 1);
          const labelPos = getPoint(idx, 1.22);
          return (
            <g key={item.label}>
              <line x1={cx} y1={cy} x2={end.x} y2={end.y} className="radar-axis" />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`radar-label ${hovered?.label === item.label ? 'active' : ''}`}
              >
                {item.short}
              </text>
            </g>
          );
        })}

        <motion.polygon
          points={polygonPoints}
          className="radar-shape"
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {axes.map((item, idx) => {
          const pt = getPoint(idx, item.score / 100);
          return (
            <circle
              key={item.label}
              cx={pt.x}
              cy={pt.y}
              r={hovered?.label === item.label ? 6.5 : 4.5}
              className="radar-dot"
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
            />
          );
        })}
      </svg>

      <div className="radar-caption">
        {hovered ? (
          <>
            <strong>{hovered.label}</strong>
            <span>
              {hovered.score}% — {hovered.detail}
            </span>
          </>
        ) : (
          <>
            <strong>Engineering Balance</strong>
            <span>Hover any radar vertex to inspect verified skills &amp; project proof.</span>
          </>
        )}
      </div>
    </div>
  );
}
