import { useId, useState } from 'react';
import clsx from 'clsx';
import { NODE_H, NODE_W } from '../../constants/diagrams';
import type { DiagramNode, DiagramSpec } from '../../constants/diagrams';

interface Props {
  spec: DiagramSpec;
  /** Accessible description, e.g. "ExamSlot architecture diagram" */
  label: string;
  /** Text of the "planned" legend */
  plannedLabel: string;
  className?: string;
}

const box = (n: DiagramNode) => {
  const w = n.w ?? NODE_W;
  return { x: n.x, y: n.y, w, h: NODE_H, cx: n.x + w / 2, cy: n.y + NODE_H / 2 };
};
type Box = ReturnType<typeof box>;

/** Smooth wire between the facing sides of two boxes, the point where its label sits, and the room for it on a straight wire. */
const wire = (a: Box, b: Box) => {
  const gap = 5;
  const beside = b.x >= a.x + a.w || a.x >= b.x + b.w;
  const stacked = b.y >= a.y + a.h || a.y >= b.y + b.h;
  const forward = b.x >= a.x + a.w;
  // Side to side when there is room; wires that go back, or up and down, use top and bottom.
  if (beside && (forward || !stacked)) {
    const x1 = forward ? a.x + a.w + 2 : a.x - 2;
    const x2 = forward ? b.x - gap : b.x + b.w + gap;
    const mid = (x1 + x2) / 2;
    const room = a.cy === b.cy ? Math.abs(x2 - x1) : Infinity;
    return { d: `M${x1} ${a.cy}C${mid} ${a.cy} ${mid} ${b.cy} ${x2} ${b.cy}`, mx: mid, my: (a.cy + b.cy) / 2, room };
  }
  const down = b.cy > a.cy;
  const y1 = down ? a.y + a.h + 2 : a.y - 2;
  const y2 = down ? b.y - gap : b.y + b.h + gap;
  const mid = (y1 + y2) / 2;
  return { d: `M${a.cx} ${y1}C${a.cx} ${mid} ${b.cx} ${mid} ${b.cx} ${y2}`, mx: (a.cx + b.cx) / 2, my: mid, room: Infinity };
};

/** Renders a DiagramSpec as a theme-aware SVG. Pointing at a part brings its connections forward. */
const ArchitectureDiagram = ({ spec, label, plannedLabel, className }: Props) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [active, setActive] = useState<string | null>(null);
  const byId = new Map(spec.nodes.map((n) => [n.id, box(n)]));
  const hasPlanned = spec.nodes.some((n) => n.planned) || spec.edges.some((e) => e.planned);
  const legendH = hasPlanned ? 26 : 0;
  const height = spec.height + legendH;

  const touches = (e: { from: string; to: string }) => active === null || e.from === active || e.to === active;
  const linked = new Set(spec.edges.filter(touches).flatMap((e) => [e.from, e.to]));
  const fade = 'transition-opacity duration-200';

  return (
    <svg
      viewBox={`0 0 ${spec.width} ${height}`}
      role="img"
      aria-label={label}
      className={clsx('w-full h-auto select-none', className)}
      onPointerLeave={() => setActive(null)}
    >
      <defs>
        {(['accent', 'subtle'] as const).map((tone) => (
          <marker key={tone} id={`${tone}-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={`var(--${tone})`} />
          </marker>
        ))}
      </defs>

      {spec.edges.map((e) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const { d, mx, my, room } = wire(a, b);
        const labelW = e.label ? e.label.length * 6.6 + 14 : 0;
        const above = room < labelW + 34; // a short wire would vanish behind its label
        return (
          <g key={`${e.from}-${e.to}`} className={fade} opacity={touches(e) ? 1 : 0.18}>
            <path
              d={d}
              fill="none"
              stroke={e.planned ? 'var(--subtle)' : 'var(--accent)'}
              strokeOpacity={e.planned ? 0.8 : 0.4}
              strokeWidth={1.6}
              strokeDasharray={e.planned ? '3 5' : undefined}
              markerEnd={`url(#${e.planned ? 'subtle' : 'accent'}-${uid})`}
            />
            {!e.planned && (
              <path d={d} fill="none" stroke="var(--accent)" strokeWidth={2} strokeLinecap="round" strokeDasharray="4 14" className="diagram-flow" />
            )}
            {e.label && (
              <>
                {!above && (
                  <rect x={mx - labelW / 2} y={my - 10} width={labelW} height={20} rx={10} fill="var(--surface)" stroke="var(--line-strong)" />
                )}
                <text x={mx} y={above ? my - 11 : my + 3.7} textAnchor="middle" fontSize={11} fontFamily="var(--font-mono)" fill="var(--muted)">
                  {e.label}
                </text>
              </>
            )}
          </g>
        );
      })}

      {spec.nodes.map((n) => {
        const b = byId.get(n.id)!;
        const shown = active === null || n.id === active || linked.has(n.id);
        return (
          <g
            key={n.id}
            className={fade}
            opacity={shown ? 1 : 0.25}
            onPointerEnter={() => setActive(n.id)}
            onClick={() => setActive(n.id)}
          >
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={11} fill="var(--surface)" />
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={11}
              fill={n.accent ? 'var(--accent-soft)' : 'transparent'}
              stroke={n.accent || n.id === active ? 'var(--accent)' : 'var(--line-strong)'}
              strokeWidth={n.id === active ? 2 : 1.3}
              strokeDasharray={n.planned ? '4 4' : undefined}
            />
            <text
              x={b.cx}
              y={n.sub ? b.y + 22 : b.cy + 4}
              textAnchor="middle"
              fontSize={13}
              fontWeight={600}
              fontFamily="var(--font-sans)"
              fill="var(--fg)"
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={b.cx} y={b.y + 39} textAnchor="middle" fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--subtle)">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}

      {hasPlanned && (
        <g transform={`translate(${spec.width - 12}, ${height - 9})`}>
          <text textAnchor="end" fontSize={11} fontFamily="var(--font-mono)" fill="var(--subtle)">
            {plannedLabel}
          </text>
          <line
            x1={-(plannedLabel.length * 6.6 + 40)}
            x2={-(plannedLabel.length * 6.6 + 12)}
            y1={-4}
            y2={-4}
            stroke="var(--subtle)"
            strokeWidth={1.5}
            strokeDasharray="3 5"
          />
        </g>
      )}
    </svg>
  );
};

export default ArchitectureDiagram;
