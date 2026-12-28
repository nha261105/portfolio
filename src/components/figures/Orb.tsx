import type { CSSProperties } from 'react';

const labels = [
  { text: 'system', x: 6, y: 30 },
  { text: 'llm apps', x: 74, y: 16 },
  { text: 'agents', x: 70, y: 86 },
];

/** The "AI core" from the GitHub profile: rings turning around a breathing centre. Theme-aware. */
const Orb = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <div aria-hidden className={className} style={{ position: 'relative', ...style }}>
    <svg viewBox="0 0 400 400" className="w-full h-auto overflow-visible">
      <defs>
        <radialGradient id="orb-halo">
          <stop offset="0" stopColor="#6d7cff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#6d7cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orb-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f8cff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#orb-halo)" />
      {[
        { rx: 170, ry: 62, tilt: 0, dur: 22, node: [370, 200], color: '#4f8cff' },
        { rx: 150, ry: 54, tilt: 60, dur: 16, node: [350, 200], color: '#8b5cf6' },
        { rx: 130, ry: 46, tilt: -55, dur: 28, node: [70, 200], color: '#a5b4fc' },
      ].map((r) => (
        <g key={r.tilt} transform={`rotate(${r.tilt} 200 200)`}>
          <g className="orb-ring" style={{ animationDuration: `${r.dur}s` } as CSSProperties}>
            <ellipse cx="200" cy="200" rx={r.rx} ry={r.ry} fill="none" stroke="var(--fg)" strokeOpacity="0.14" />
            <circle cx={r.node[0]} cy={r.node[1]} r="5" fill={r.color} />
            <circle cx={r.node[0]} cy={r.node[1]} r="11" fill={r.color} opacity="0.18" />
          </g>
        </g>
      ))}
      <g className="orb-core">
        <circle cx="200" cy="200" r="46" fill="url(#orb-core)" />
        <circle cx="200" cy="200" r="46" fill="none" stroke="#fff" strokeOpacity="0.35" />
      </g>
      <text x="200" y="207" textAnchor="middle" fontFamily="'JetBrains Mono Variable', monospace" fontSize="20" fontWeight="700" fill="#fff">
        AI
      </text>
    </svg>
    {labels.map((l, i) => (
      <span
        key={l.text}
        className="bob absolute font-mono text-xs text-subtle"
        style={{ left: `${l.x}%`, top: `${l.y}%`, animationDelay: `${i * 0.5}s`, animationDuration: '3.2s' }}
      >
        ~/{l.text}
      </span>
    ))}
  </div>
);

export default Orb;
