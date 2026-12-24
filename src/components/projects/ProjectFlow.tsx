import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { FiUser } from 'react-icons/fi';
import type { FlowStep } from '../../constants/data';

/** The project as one line: its main steps in order. A packet runs through while the row is hovered. */
const ProjectFlow = ({ steps }: { steps: FlowStep[] }) => (
  <ol className="flex flex-wrap items-center gap-y-2">
    {steps.map((step, i) => (
      <li key={step.label} className="flex items-center">
        {i > 0 && (
          <span aria-hidden className="relative block w-4 h-px mx-1 bg-line-strong" style={{ '--i': i } as CSSProperties}>
            <span className="hop absolute -top-[2.5px] w-1.5 h-1.5 rounded-full bg-accent" />
          </span>
        )}
        <span
          className={clsx(
            'inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[0.8125rem] font-medium',
            step.human ? 'border-accent/45 bg-accent-soft text-accent' : 'border-line-strong text-fg'
          )}
        >
          {step.human && <FiUser size={12} aria-hidden />}
          {step.label}
        </span>
      </li>
    ))}
  </ol>
);

export default ProjectFlow;
