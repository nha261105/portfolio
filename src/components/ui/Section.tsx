import type { CSSProperties, ReactNode } from 'react';
import clsx from 'clsx';
import { reveal } from '../../lib/motion';

interface SectionProps {
  id: string;
  title: string;
  /** Short line under the title */
  lead?: string;
  /** Solid navy card instead of an open band on the page */
  field?: boolean;
  children: ReactNode;
}

/** Title whose words rise one after another out of their own line. */
const Title = ({ id, title, field }: { id: string; title: string; field?: boolean }) => (
  <h2
    id={`${id}-title`}
    ref={reveal}
    className={clsx(
      'reveal-words font-bold leading-[1.02] tracking-tight',
      field ? 'text-[2rem] sm:text-[2.75rem] text-on-field' : 'text-[2.5rem] sm:text-[3.25rem] lg:text-[4rem] text-fg'
    )}
  >
    {title.split(' ').map((word, i) => (
      <span key={`${i}-${word}`} className="w" style={{ '--w': i } as CSSProperties}>
        <span>{word}</span>{' '}
      </span>
    ))}
  </h2>
);

/** One part of the page. Open bands sit straight on the page; `field` is the navy card used for Contact. */
const Section = ({ id, title, lead, field, children }: SectionProps) =>
  field ? (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      ref={reveal}
      className="field on-field reveal-card spot relative rounded-3xl shadow-card scroll-mt-24 px-6 py-10 sm:p-12 lg:p-16"
    >
      <div className="mb-8">
        <Title id={id} title={title} field />
      </div>
      {children}
    </section>
  ) : (
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mb-10 sm:mb-14">
        <Title id={id} title={title} />
        {lead && (
          <p ref={reveal} className="reveal mt-4 text-lg text-muted max-w-[46ch]" style={{ '--i': 2 } as CSSProperties}>
            {lead}
          </p>
        )}
      </div>
      {children}
    </section>
  );

export default Section;
