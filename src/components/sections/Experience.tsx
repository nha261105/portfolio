import { experience } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import ExamDayFigure from '../figures/ExamDayFigure';
import RichText from '../ui/RichText';
import Section from '../ui/Section';
import Stats from './Stats';
import { Timeline, TimelineItem } from '../ui/Timeline';

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-3 max-w-[70ch]">
    {items.map((text) => (
      <li key={text} ref={reveal} className="reveal flex gap-2.5 text-[0.9375rem] text-muted leading-relaxed">
        <span className="text-subtle select-none" aria-hidden>•</span>
        <span><RichText text={text} /></span>
      </li>
    ))}
  </ul>
);

/** Work history, newest role first. */
const Experience = () => {
  const { t, ui } = useLang();
  if (experience.length === 0) return null;

  return (
    <Section id="experience" title={ui.section.experience}>
      <Stats />
      <Timeline>
        {experience.map((job, i) => (
          <TimelineItem
            key={`${job.company}-${job.period.en}`}
            title={t(job.role)}
            current={i === 0}
            subtitle={
              <>
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="font-medium text-fg hover:text-accent transition-colors">
                    {job.company}
                  </a>
                ) : (
                  <span className="font-medium text-fg">{job.company}</span>
                )}
                {job.location && <> · {t(job.location)}</>}
              </>
            }
            period={t(job.period)}
          >
            {job.highlights.length > 0 && <Bullets items={job.highlights.map(t)} />}
            {job.groups?.map((g) => (
              <div key={g.title.en} className="mt-9">
                <h4 ref={reveal} className="reveal font-semibold text-fg text-[1.0625rem]">{t(g.title)}</h4>
                {g.sub && <p className="text-sm text-subtle mt-0.5">{t(g.sub)}</p>}
                <Bullets items={g.items.map(t)} />
                {g.figure === 'exam-day' && <ExamDayFigure />}
              </div>
            ))}
            {job.note && <p className="mt-9 text-sm text-subtle">{t(job.note)}</p>}
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
};

export default Experience;
