import type { ReactNode } from 'react';
import clsx from 'clsx';
import { cardClass } from './card';
import { reveal } from '../../lib/motion';

interface SectionProps {
  id: string;
  title: string;
  /** Drawing that fills the top of the card, edge to edge */
  banner?: ReactNode;
  /** Solid navy card instead of the plain surface */
  field?: boolean;
  children: ReactNode;
}

/** One content panel in the main column. */
const Section = ({ id, title, banner, field, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    ref={reveal}
    className={clsx(field ? 'field on-field rounded-2xl shadow-card' : cardClass, 'reveal-card scroll-mt-24')}
  >
    {banner}
    <div className="px-5 py-8 sm:p-10 lg:px-12 lg:py-12">
      <h2
        id={`${id}-title`}
        ref={reveal}
        className={clsx('reveal mb-7 lg:mb-9 text-[1.75rem] sm:text-[2rem] leading-tight font-bold', field ? 'text-on-field' : 'text-fg')}
      >
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default Section;
