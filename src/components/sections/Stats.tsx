import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { stats } from '../../constants/data';
import type { Stat } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { prefersReducedMotion, reveal } from '../../lib/motion';

/** Counts up from 0 (or from `from`) to the value, once, when it first comes into view. */
const useCountUp = (to: number, from = 0, ms = 1600) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(prefersReducedMotion() ? to : from);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / ms, 1);
        const eased = 1 - (1 - p) ** 4;
        setValue(Math.round(from + (to - from) * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from, ms]);

  return [ref, value] as const;
};

const Figure = ({ stat }: { stat: Stat }) => {
  const { t, lang } = useLang();
  const [ref, value] = useCountUp(stat.value, stat.from ?? 0);
  const fmt = (n: number) => n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');

  return (
    <span ref={ref} className="tabular-nums">
      {stat.text ? t(stat.text) : (
        <>
          {stat.from !== undefined && <span className="text-subtle">{fmt(stat.from)} → </span>}
          {fmt(value)}
          {stat.suffix}
        </>
      )}
    </span>
  );
};

/** The work at the startup, told by its numbers: large figures that count up as they scroll in. */
const Stats = () => {
  const { t, ui } = useLang();

  return (
    <div className="mb-16 sm:mb-20">
      <p ref={reveal} className="reveal text-sm font-medium text-subtle mb-6">{ui.experience.numbers}</p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden border border-line bg-line">
        {stats.map((stat, i) => (
          <li key={stat.label.en} ref={reveal} className="reveal bg-bg p-6 sm:p-7" style={{ '--i': i } as CSSProperties}>
            <p className="stat-figure font-display font-bold leading-none tracking-tight text-[clamp(2.5rem,5vw,3.5rem)]">
              <Figure stat={stat} />
            </p>
            <p className="mt-4 text-[0.9375rem] text-muted leading-relaxed">{t(stat.label)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Stats;
