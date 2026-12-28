import { Fragment } from 'react';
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
      'reveal-words font-semibold leading-[1.02]',
      field ? 'text-[2rem] sm:text-[2.75rem] text-on-field' : 'text-[2.75rem] sm:text-[4rem] lg:text-[4.75rem] text-fg'
    )}
  >
    {/* The space sits between the word boxes: inside an inline-block it would be dropped */}
    {title.split(' ').map((word, i) => (
      <Fragment key={`${i}-${word}`}>
        {i > 0 && ' '}
        <span className="w" style={{ '--w': i } as CSSProperties}>
          <span className={field ? undefined : 'ink-fade'}>{word}</span>
        </span>
      </Fragment>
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
    <section id={id} aria-labelledby={`${id}-title`} className="relative scroll-mt-24 py-20 sm:py-32">
      <div className="mb-12 sm:mb-16">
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
