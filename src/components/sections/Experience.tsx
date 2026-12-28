import { useState } from 'react';
import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { FiPlus } from 'react-icons/fi';
import { experience } from '../../constants/data';
import type { ExperienceGroup } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import ExamDayFigure from '../figures/ExamDayFigure';
import RichText from '../ui/RichText';
import Section from '../ui/Section';
import Stats from './Stats';

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5 max-w-[68ch]">
    {items.map((text) => (
      <li key={text} className="flex gap-2.5 text-[0.9375rem] text-muted leading-relaxed">
        <span className="text-subtle select-none" aria-hidden>–</span>
        <span><RichText text={text} /></span>
      </li>
    ))}
  </ul>
);

/** One area of work: a single line, with the details folded away until asked for. */
const Group = ({ group, index }: { group: ExperienceGroup; index: number }) => {
  const { t, ui } = useLang();
  const [open, setOpen] = useState(false);
  const id = `exp-${index}`;

  return (
    <li ref={reveal} className="reveal border-t border-line" style={{ '--i': index } as CSSProperties}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group w-full flex items-start justify-between gap-6 py-5 text-left"
      >
        <span className="min-w-0">
          <span className="block font-medium text-fg text-lg tracking-tight group-hover:text-accent transition-colors">{t(group.title)}</span>
          {group.sub && <span className="block mt-1 text-sm text-subtle">{t(group.sub)}</span>}
        </span>
        <span className="shrink-0 mt-1 inline-flex items-center gap-1.5 text-sm text-muted group-hover:text-fg transition-colors">
          <span className="hidden sm:inline">{open ? ui.experience.hide : ui.experience.details}</span>
          <FiPlus aria-hidden className={clsx('transition-transform duration-300', open && 'rotate-45')} />
        </span>
      </button>
      <div id={id} className="fold" data-open={open || undefined}>
        <div>
          <div className="pb-7">
            <Bullets items={group.items.map(t)} />
            {group.figure === 'exam-day' && open && <ExamDayFigure />}
          </div>
        </div>
      </div>
    </li>
  );
};

/** Work history: the numbers first, then each role as a row, its details one click away. */
const Experience = () => {
  const { t, ui } = useLang();
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title={ui.section.experience}>
      <Stats />
      <ol className="space-y-14">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period.en}`} className="grid gap-4 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
            <div ref={reveal} className="reveal lg:pt-1">
              <p className="text-sm text-muted tabular-nums flex items-center gap-2">
                {i === 0 && (
                  <span aria-hidden className="relative flex w-2 h-2">
                    <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500/60" />
                    <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                  </span>
                )}
                {t(job.period)}
              </p>
            </div>
            <div className="min-w-0">
              <div ref={reveal} className="reveal">
                <h3 className="text-xl sm:text-2xl font-semibold text-fg">{t(job.role)}</h3>
                <p className="mt-1 text-muted">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-accent transition-colors">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                  {job.location && <> · {t(job.location)}</>}
                </p>
                {job.highlights.map((h) => (
                  <p key={h.en} className="mt-3 text-[0.9375rem] text-muted max-w-[64ch]"><RichText text={t(h)} /></p>
                ))}
              </div>
              {job.groups && (
                <ul className="mt-6 border-b border-line">
                  {job.groups.map((g, gi) => (
                    <Group key={g.title.en} group={g} index={gi} />
                  ))}
                </ul>
              )}
              {job.note && <p className="mt-4 text-xs text-subtle">{t(job.note)}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
