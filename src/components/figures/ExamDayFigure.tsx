import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { useLang } from '../../i18n/context';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useOnScreen } from '../../hooks/useOnScreen';
import { reveal } from '../../lib/motion';
import Segmented from '../ui/Segmented';

type Mode = 'before' | 'after';

const rows = Array.from({ length: 8 }, (_, i) => 20 + i * 22);
/** In the "before" drawing only these two get through the shared bucket. */
const lucky = new Set([1, 5]);
const CYCLE = 3.2;

const Person = ({ y, out }: { y: number; out: boolean }) => (
  <g fill={out ? 'var(--wine)' : 'var(--accent)'} opacity={out ? 0.75 : 1}>
    <circle cx={24} cy={y - 3.5} r={3.8} />
    <path d={`M16.5 ${y + 7.5}a7.5 6 0 0 1 15 0z`} />
    {out && <path d={`M4 ${y - 2}l6 6m0-6l-6 6`} stroke="var(--wine)" strokeWidth={1.8} strokeLinecap="round" />}
  </g>
);

/** A dot that follows `d`; it is visible only during `show` (fractions of the cycle). */
const Dot = ({ d, delay, color, points, times, opacity }: {
  d: string;
  delay: number;
  color: string;
  points: string;
  times: string;
  opacity: [values: string, times: string];
}) => (
  <circle r={4.2} fill={color} opacity={0}>
    <animateMotion
      dur={`${CYCLE}s`}
      begin={`${delay}s`}
      repeatCount="indefinite"
      calcMode="linear"
      keyPoints={points}
      keyTimes={times}
      path={d}
    />
    <animate attributeName="opacity" dur={`${CYCLE}s`} begin={`${delay}s`} repeatCount="indefinite" values={opacity[0]} keyTimes={opacity[1]} />
  </circle>
);

const Before = ({ moving }: { moving: boolean }) => (
  <g>
    {rows.map((y, i) => {
      const inbound = `M38 ${y} C 120 ${y} 140 97 204 97`;
      const pass = lucky.has(i);
      const delay = -((i * 7) % 8) * (CYCLE / 8);
      return (
        <g key={y}>
          <path d={inbound} fill="none" stroke="var(--line-strong)" strokeWidth={1.4} />
          <Person y={y} out={!pass} />
          {moving && (
            <>
              <Dot d={inbound} delay={delay} color="var(--accent)" points="0;1;1" times="0;.42;1" opacity={['0;1;1;0;0', '0;.05;.42;.44;1']} />
              {pass ? (
                <Dot d="M268 97 H404" delay={delay} color="var(--accent)" points="0;0;1" times="0;.5;1" opacity={['0;0;1;1;0', '0;.5;.54;.95;1']} />
              ) : (
                <Dot d={inbound} delay={delay} color="var(--wine)" points="1;1;0" times="0;.44;1" opacity={['0;0;1;1;0', '0;.43;.45;.8;1']} />
              )}
            </>
          )}
        </g>
      );
    })}
    <path d="M268 97 H400" stroke="var(--line-strong)" strokeWidth={1.4} />
    {/* One bucket, full to the brim */}
    <path d="M202 58H270L262 136H210Z" fill="var(--surface)" />
    <path d="M203.5 68H268.5L262 136H210Z" fill="var(--wine)" opacity={0.85} />
    <path d="M202 58H270L262 136H210Z" fill="none" stroke="var(--wine)" strokeWidth={2.4} strokeLinejoin="round" />
  </g>
);

const After = ({ moving }: { moving: boolean }) => (
  <g>
    {rows.map((y, i) => {
      const inbound = `M38 ${y} H224`;
      const outbound = `M248 ${y} C 330 ${y} 330 97 404 97`;
      const delay = -((i * 5) % 8) * (CYCLE / 8);
      return (
        <g key={y}>
          <path d={inbound} stroke="var(--line-strong)" strokeWidth={1.4} />
          <path d={outbound} fill="none" stroke="var(--line-strong)" strokeWidth={1.4} />
          <Person y={y} out={false} />
          {moving && (
            <>
              <Dot d={inbound} delay={delay} color="var(--accent)" points="0;1;1" times="0;.45;1" opacity={['0;1;1;0;0', '0;.05;.44;.46;1']} />
              <Dot d={outbound} delay={delay} color="var(--accent)" points="0;0;1" times="0;.46;1" opacity={['0;0;1;1;0', '0;.46;.5;.95;1']} />
            </>
          )}
          {/* A small bucket each, never near full */}
          <path d={`M223 ${y - 8}H249L246 ${y + 8}H226Z`} fill="var(--surface)" />
          <path d={`M224.6 ${y + 1}H247.4L246 ${y + 8}H226Z`} fill="var(--accent)" opacity={0.7} />
          <path d={`M223 ${y - 8}H249L246 ${y + 8}H226Z`} fill="none" stroke="var(--accent)" strokeWidth={1.8} strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

const ExamSheet = () => (
  <g>
    <rect x={410} y={52} width={58} height={92} rx={5} fill="var(--line-strong)" />
    <rect x={404} y={46} width={58} height={92} rx={5} fill="var(--surface)" stroke="var(--subtle)" strokeWidth={1.6} />
    {[62, 80, 98, 116].map((y, i) => (
      <g key={y}>
        <circle cx={417} cy={y + 3} r={3.6} fill={i < 3 ? 'var(--accent)' : 'none'} stroke="var(--accent)" strokeWidth={1.4} />
        <path d={`M427 ${y + 3}h${i % 2 ? 18 : 25}`} stroke="var(--subtle)" strokeWidth={2.4} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** The exam-week incident and the slow permission check, drawn before and after the fix. */
const ExamDayFigure = () => {
  const { ui } = useLang();
  const text = ui.examDay;
  const reduced = useReducedMotion();
  const [ref, onScreen] = useOnScreen<HTMLElement>(0.35);
  const [mode, setMode] = useState<Mode>('before');
  const [touched, setTouched] = useState(false);
  const before = mode === 'before';

  // Play the story once: show the problem, then the fix. After that the reader is in control.
  useEffect(() => {
    if (!onScreen || touched || reduced) return;
    const timer = setTimeout(() => {
      setMode('after');
      setTouched(true);
    }, 5200);
    return () => clearTimeout(timer);
  }, [onScreen, touched, reduced]);

  const pick = (next: Mode) => {
    setTouched(true);
    setMode(next);
  };

  return (
    <figure ref={ref} className="mt-7 rounded-2xl border border-line bg-surface-2/60 overflow-hidden">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-line">
        <span className="font-semibold text-fg text-[0.9375rem]">{text.title}</span>
        <Segmented
          label={text.title}
          value={mode}
          onChange={pick}
          options={[
            { value: 'before', label: text.before },
            { value: 'after', label: text.after },
          ]}
          className="h-10"
          itemClassName="px-4 text-sm"
        />
      </figcaption>

      <div ref={reveal} className="reveal grid md:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] divide-y md:divide-y-0 md:divide-x divide-line">
        <div className="p-4 sm:p-5">
          <h5 className="text-sm font-semibold text-fg">{text.limitTitle}</h5>
          <svg viewBox="0 0 480 194" aria-hidden className="mt-2 w-full h-auto">
            <ExamSheet />
            <g key={mode} className="rise">
              {before ? <Before moving={onScreen && !reduced} /> : <After moving={onScreen && !reduced} />}
            </g>
          </svg>
          <p key={mode} className="rise mt-3 text-sm text-muted leading-relaxed min-h-[4.4em] sm:min-h-[3.2em]">
            {before ? text.limitBefore : text.limitAfter}
          </p>
        </div>

        <div className="p-4 sm:p-5 flex flex-col">
          <h5 className="text-sm font-semibold text-fg">{text.checkTitle}</h5>
          {/* 25 × 14 dots: one per query */}
          <div aria-hidden className="relative mt-4 w-full max-w-[220px] aspect-[25/14] self-center md:my-auto">
            <div
              className={clsx('absolute inset-0 transition-[color,opacity] duration-700', before ? 'text-wine' : 'text-subtle opacity-25')}
              style={{
                backgroundImage: 'radial-gradient(circle, currentColor 32%, transparent 36%)',
                backgroundSize: '4% 7.142857%',
              }}
            />
            <span
              className={clsx(
                'absolute left-0 top-0 w-[4%] aspect-square rounded-full bg-accent transition-transform duration-700 ease-[var(--ease)]',
                before ? 'scale-0' : 'scale-[1.9]'
              )}
            />
          </div>
          <p className="mt-4 text-sm text-muted leading-relaxed">
            <span
              key={mode}
              className={clsx('rise block font-display font-bold text-3xl tracking-tight tabular-nums', before ? 'text-wine' : 'text-accent')}
            >
              {before ? '~350' : '1'}
            </span>
            {before ? text.checkBefore : text.checkAfter}
          </p>
        </div>
      </div>
      <p className="px-4 sm:px-5 pb-3 text-xs text-subtle">{text.note}</p>
    </figure>
  );
};

export default ExamDayFigure;
