import { useState } from 'react';
import type { ReactNode } from 'react';
import { FiActivity, FiArrowUpRight } from 'react-icons/fi';
import clsx from 'clsx';
import { education, interests, skillUses, techGroups, techStack } from '../../constants/data';
import { openProject } from '../../hooks/useProjectRoute';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import { scrollToSection } from '../../lib/scroll';
import Section from '../ui/Section';

/** One part of the section: a plain heading, then its content; parts are split by a hairline. */
const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <div ref={reveal} className="reveal py-10 first:pt-0 last:pb-0">
    <h3 className="text-lg sm:text-xl font-semibold text-fg mb-6">{title}</h3>
    {children}
  </div>
);

/** Label on the left, value on the right (stacks on mobile). */
const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="grid gap-1.5 sm:grid-cols-[142px_minmax(0,1fr)] sm:gap-9 py-3 first:pt-0 last:pb-0">
    <dt className="text-sm text-subtle sm:pt-2">{label}</dt>
    <dd className="min-w-0">{children}</dd>
  </div>
);

/** The tech list. Skills with evidence elsewhere on the page can be picked to see where they were used. */
const TechStack = () => {
  const { ui } = useLang();
  const [picked, setPicked] = useState<string | null>(null);
  const uses = picked ? skillUses(picked) : null;
  const link = 'font-medium text-accent hover:text-accent-hover underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors';

  return (
    <>
      <dl>
        {techGroups.map((group) => {
          const items = techStack.items.filter((tech) => tech.group === group);
          if (items.length === 0) return null;
          return (
            <Row key={group} label={ui.techGroup[group]}>
              <ul className="flex flex-wrap gap-x-1.5 gap-y-1 -ml-2.5">
                {items.map((tech) => {
                  const { companies, projects } = skillUses(tech.name);
                  const look = clsx(
                    'inline-flex items-center gap-2 h-9 px-2.5 rounded-lg text-[0.9375rem]',
                    tech.primary ? 'text-fg font-medium' : 'text-muted'
                  );
                  const body = (
                    <>
                      <i className={`${tech.icon} text-lg`} aria-hidden />
                      {tech.name}
                    </>
                  );
                  return (
                    <li key={tech.name}>
                      {companies.length + projects.length > 0 ? (
                        <button
                          type="button"
                          aria-pressed={picked === tech.name}
                          onClick={() => setPicked(tech.name)}
                          onPointerEnter={(e) => e.pointerType === 'mouse' && setPicked(tech.name)}
                          className={clsx(look, 'transition-colors', picked === tech.name ? 'bg-accent-soft text-accent' : 'hover:bg-surface-2')}
                        >
                          {body}
                        </button>
                      ) : (
                        <span className={look}>{body}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Row>
          );
        })}
        <Row label={ui.resume.concepts}>
          <p className="text-[0.9375rem] text-muted leading-relaxed max-w-[60ch] sm:pt-1.5">{techStack.concepts.join(', ')}</p>
        </Row>
      </dl>

      <div aria-live="polite" className="mt-5 rounded-xl bg-surface-2 px-4 py-3 min-h-12 text-[0.9375rem] text-muted flex items-center">
        {uses ? (
          <p key={picked} className="rise flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <strong className="font-semibold text-fg">{picked}</strong>
            <span>{ui.skills.usedIn}</span>
            {[
              ...uses.companies.map((company) => ({ name: company, go: () => scrollToSection('experience') })),
              ...uses.projects.map((project) => ({ name: project.name, go: () => openProject(project.slug) })),
            ].map((place, i) => (
              <span key={place.name} className="inline-flex items-baseline gap-x-2">
                {i > 0 && <span aria-hidden className="text-subtle">·</span>}
                <button type="button" onClick={place.go} className={link}>{place.name}</button>
              </span>
            ))}
          </p>
        ) : (
          <p>{ui.skills.hint}</p>
        )}
      </div>
    </>
  );
};

/** Tech stack, education, and a short "beyond code" list. */
const Skills = () => {
  const { t, ui } = useLang();

  return (
    <Section id="skills" title={ui.section.skills}>
      <div className="divide-y divide-line">
        <Part title={ui.resume.techStack}>
          <TechStack />
        </Part>

        <Part title={ui.resume.education}>
          <dl>
            <Row label={t(education.period)}>
              <p className="font-medium text-fg sm:pt-1.5">{t(education.institution)}</p>
              <p className="text-[0.9375rem] text-muted mt-0.5">
                {t(education.degree)} · {t(education.location)}
              </p>
            </Row>
          </dl>
        </Part>

        <Part title={ui.about.beyondCode}>
          <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
            {interests.map((item) => (
              <li key={item.id} className="flex gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-muted shrink-0">
                  {item.iconClass ? <i className={`${item.iconClass} text-lg`} aria-hidden /> : <FiActivity size={17} />}
                </span>
                <div className="min-w-0">
                  <h4 className="font-medium text-fg leading-tight">{t(item.title)}</h4>
                  <p className="text-[0.9375rem] text-muted leading-relaxed mt-1">{t(item.description)}</p>
                  {item.tags.length > 0 && (
                    <p className="flex flex-wrap gap-x-4 mt-0.5">
                      {item.tags.map((tag) => (
                        <a
                          key={tag.url}
                          href={tag.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-9 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                        >
                          {tag.label}
                          <FiArrowUpRight size={13} aria-hidden />
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Part>
      </div>
    </Section>
  );
};

export default Skills;
