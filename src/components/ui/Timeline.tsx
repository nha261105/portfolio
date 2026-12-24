import type { ReactNode } from 'react';
import { reveal } from '../../lib/motion';

export const TimelineItem = ({ title, subtitle, period, current, children }: {
  title: string;
  subtitle?: ReactNode;
  period: string;
  /** The role held today: its dot pulses */
  current?: boolean;
  children?: ReactNode;
}) => (
  <li className="relative pl-7 sm:pl-8 pb-12 last:pb-0">
    <span aria-hidden className="absolute left-0 top-2 w-2.5 h-2.5 -translate-x-[5px] rounded-full bg-accent ring-4 ring-surface">
      {current && <span className="ping-soft absolute inset-0 rounded-full bg-accent/50" />}
    </span>
    <div ref={reveal} className="reveal sm:flex sm:items-baseline sm:justify-between sm:gap-6">
      <h3 className="font-semibold text-fg text-lg sm:text-xl leading-snug">{title}</h3>
      <p className="text-sm font-medium text-accent tabular-nums mt-1 sm:mt-0 shrink-0">{period}</p>
    </div>
    {subtitle && <p className="text-[0.9375rem] text-muted mt-1">{subtitle}</p>}
    {children}
  </li>
);

/** Vertical timeline whose line draws downwards as it scrolls into view. */
export const Timeline = ({ children }: { children: ReactNode }) => (
  <ol className="relative ml-1.5">
    <span ref={reveal} aria-hidden className="reveal-line absolute left-0 top-2 bottom-0 w-px bg-line-strong" />
    {children}
  </ol>
);
