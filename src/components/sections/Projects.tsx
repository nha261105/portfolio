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
              className="deck-card spot group relative rounded-3xl border border-line bg-surface shadow-2xl shadow-black/10 overflow-hidden"
            >
              <div ref={reveal} className="reveal grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10 items-center p-6 sm:p-10">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                    <span className="font-mono text-subtle tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-muted tabular-nums">{t(project.period)}</span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="mt-6 text-[2.25rem] sm:text-[3rem] leading-none font-semibold tracking-[-0.04em] text-fg">
                    {project.name}
                  </h3>
                  <p className="text-muted text-lg mt-2">{t(project.tagline)}</p>
                  {project.flow && <div className="mt-5"><ProjectFlow steps={project.flow} /></div>}
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 text-sm font-medium">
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

                <div aria-hidden className="hidden lg:flex items-center rounded-2xl bg-surface-2/50 p-4 h-[clamp(200px,34vh,320px)]">
                  <ArchitectureDiagram spec={project.diagram} label="" plannedLabel={ui.projects.planned} className="h-full!" />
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
