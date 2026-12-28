import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../../constants/data';
import { openProject, useProjectRoute } from '../../hooks/useProjectRoute';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import ProjectDialog from '../projects/ProjectDialog';
import ProjectFlow from '../projects/ProjectFlow';
import StatusBadge from '../projects/StatusBadge';
import ArchitectureDiagram from '../ui/ArchitectureDiagram';
import Section from '../ui/Section';

/**
 * On wide screens each card sticks under the topbar and the next one slides over it, like a deck.
 * The card underneath shrinks and dims a little as it is covered (--cover, from 0 to 1).
 */
const useDeck = () => {
  const cards = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = cards.current;
      list.forEach((card, i) => {
        if (!card) return;
        const next = list[i + 1];
        if (!wide.matches || !next) {
          card.style.removeProperty('--cover');
          return;
        }
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const cover = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1);
        card.style.setProperty('--cover', cover.toFixed(3));
      });
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return cards;
};

const Projects = () => {
  const { t, ui } = useLang();
  const slug = useProjectRoute();
  const cards = useDeck();

  return (
    <Section id="projects" title={ui.section.projects}>
      <div className="space-y-6 lg:space-y-[14vh]">
        {projects.map((project, i) => (
          <div key={project.id} className="lg:sticky" style={{ top: `calc(6rem + ${i * 1.25}rem)` } as CSSProperties}>
            <article
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="deck-card spot group relative rounded-3xl border border-line bg-surface shadow-card overflow-hidden"
            >
              <div ref={reveal} className="reveal grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 p-6 sm:p-9">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                    <span className="font-display font-bold text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-medium text-fg tabular-nums">{t(project.period)}</span>
                    <span className="text-subtle">{t(project.team)}</span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="mt-5 font-display text-[2rem] sm:text-[2.5rem] leading-none font-bold tracking-tight text-fg group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted text-lg mt-2">{t(project.tagline)}</p>
                  {project.flow && <div className="mt-5"><ProjectFlow steps={project.flow} /></div>}
                  <p className="mt-5 text-sm text-subtle">{project.tech.join(', ')}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 text-sm font-medium">
                    <button
                      type="button"
                      onClick={() => openProject(project.slug)}
                      aria-label={`${project.name}: ${ui.projects.viewDetails}`}
                      className="inline-flex items-center gap-1 min-h-11 text-accent after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {ui.projects.viewDetails}
                      <FiArrowUpRight aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex items-center gap-1.5 min-h-11 text-muted hover:text-fg transition-colors"
                    >
                      <FiGithub aria-hidden /> GitHub
                    </a>
                  </div>
                </div>

                <div className="min-w-0 flex flex-col gap-5">
                  <ul className="space-y-2.5">
                    {project.highlights.slice(0, 3).map((h) => (
                      <li key={h.en} className="flex gap-2.5 text-[0.9375rem] text-muted leading-relaxed">
                        <span className="text-accent select-none" aria-hidden>•</span>
                        <span>{t(h)}</span>
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden className="hidden lg:block rounded-2xl border border-line bg-surface-2/60 p-3 h-[clamp(150px,26vh,250px)]">
                    <ArchitectureDiagram spec={project.diagram} label="" plannedLabel={ui.projects.planned} className="h-full!" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      <ProjectDialog slug={slug} />
    </Section>
  );
};

export default Projects;
