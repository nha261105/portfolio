import { useEffect, useState } from 'react';
import type { KeyboardEvent } from 'react';
import clsx from 'clsx';
import { narrowScene, sceneNodes, wideScene } from '../../constants/scene';
import type { SceneEdge, SceneLayout, SceneNodeId } from '../../constants/scene';
import { useLang } from '../../i18n/context';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useOnScreen } from '../../hooks/useOnScreen';
import SceneGlyph from './SceneGlyph';

const Packets = ({ edge, on }: { edge: SceneEdge; on: boolean }) =>
  Array.from({ length: edge.packets }, (_, i) => (
    <circle key={i} r={on ? 4.6 : 3.6} fill="#fff" opacity={0}>
      <animateMotion dur={`${edge.dur}s`} begin={`${(-edge.dur * i) / edge.packets}s`} repeatCount="indefinite" path={edge.d} />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;.15;.85;1"
        dur={`${edge.dur}s`}
        begin={`${(-edge.dur * i) / edge.packets}s`}
        repeatCount="indefinite"
      />
    </circle>
  ));

interface DrawingProps {
  layout: SceneLayout;
  active: SceneNodeId;
  onPick: (id: SceneNodeId) => void;
  className?: string;
}

const Drawing = ({ layout, active, onPick, className }: DrawingProps) => {
  const { t, ui } = useLang();
  const reduced = useReducedMotion();
  const [ref, onScreen] = useOnScreen<SVGSVGElement>(0.05);

  useEffect(() => {
    if (onScreen) ref.current?.unpauseAnimations();
    else ref.current?.pauseAnimations();
  }, [onScreen, ref]);

  const onKeyDown = (e: KeyboardEvent, id: SceneNodeId) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    onPick(id);
  };

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label={ui.scene.label}
      className={clsx('w-full h-auto select-none', className)}
    >
      {layout.edges.map((edge) => {
        const on = edge.from === active || edge.to === active;
        return (
          <g key={edge.from + edge.to}>
            <path
              d={edge.d}
              fill="none"
              stroke="#fff"
              strokeOpacity={on ? 0.75 : 0.26}
              strokeWidth={on ? 2.4 : 1.8}
              strokeLinecap="round"
              className="transition-[stroke-opacity,stroke-width] duration-300"
            />
            {!reduced && <Packets edge={edge} on={on} />}
          </g>
        );
      })}

      {/* Requests over the limit are turned away at the gate */}
      {!reduced && (
        <circle r={3.8} fill="var(--field-wine)" opacity={0}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path={layout.rejected} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.75;1" dur="3.4s" repeatCount="indefinite" />
        </circle>
      )}

      {sceneNodes.map((node) => {
        const [x, y] = layout.at[node.id];
        const on = node.id === active;
        return (
          <g
            key={node.id}
            transform={`translate(${x} ${y})`}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={t(node.label)}
            onClick={() => onPick(node.id)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(node.id)}
            onKeyDown={(e) => onKeyDown(e, node.id)}
            className="cursor-pointer outline-offset-4"
          >
            <rect
              x={-46 * layout.scale}
              y={-42 * layout.scale}
              width={92 * layout.scale}
              height={42 * layout.scale + layout.labelDy + 8}
              fill="transparent"
            />
            <g transform={`scale(${layout.scale})`}>
              <ellipse
                cx={5}
                cy={35}
                rx={on ? 25 : 30}
                ry={4.5}
                fill="#050c1c"
                opacity={on ? 0.28 : 0.4}
                className="transition-all duration-300"
              />
              <g
                className="transition-transform duration-300 ease-[var(--ease)]"
                style={{ transform: on ? 'translateY(-6px)' : 'none' }}
              >
                <SceneGlyph id={node.id} />
              </g>
            </g>
            {node.id !== 'api' && (
              <text
                y={layout.labelDy}
                textAnchor="middle"
                fontSize={layout.labelSize}
                fontWeight={on ? 650 : 500}
                fill={on ? '#fff' : 'var(--on-field-muted)'}
              >
                {t(node.label)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** Header drawing of About: point at a part of the system to read what I did there. */
const SystemScene = () => {
  const { t } = useLang();
  const [active, setActive] = useState<SceneNodeId>('proxy');
  const node = sceneNodes.find((n) => n.id === active)!;

  return (
    <div className="field on-field @container relative overflow-hidden rounded-t-[inherit]">
      {/* Two light planes give the field some depth */}
      <svg aria-hidden viewBox="0 0 860 340" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d="M-20 340 300 0H560L240 340Z" fill="#fff" opacity={0.035} />
        <path d="M430 340 750 0H880V340Z" fill="#fff" opacity={0.03} />
      </svg>
      <div className="relative px-3 pt-4 @2xl:px-0 @2xl:pt-5">
        <Drawing layout={wideScene} active={active} onPick={setActive} className="hidden @2xl:block" />
        <Drawing layout={narrowScene} active={active} onPick={setActive} className="@2xl:hidden" />
      </div>
      <div
        aria-live="polite"
        className="relative border-t border-on-field-line px-6 sm:px-10 lg:px-12 py-4 min-h-[7.25rem] @lg:min-h-[4.75rem] flex items-center"
      >
        <p key={active} className="rise text-[0.9375rem] leading-relaxed text-on-field-muted text-balance">
          <strong className="font-semibold text-on-field">{t(node.label)}.</strong> {t(node.note)}
        </p>
      </div>
    </div>
  );
};

export default SystemScene;
