import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { projects } from '../../constants/data';
import { openProject, useProjectRoute } from '../../hooks/useProjectRoute';
import { useLang } from '../../i18n/context';
import { reveal } from '../../lib/motion';
import ProjectDialog from '../projects/ProjectDialog';
import ProjectFlow from '../projects/ProjectFlow';
import StatusBadge from '../projects/StatusBadge';
import Section from '../ui/Section';

const Projects = () => {
  const { t, ui } = useLang();
  const slug = useProjectRoute();

  return (
    <Section id="projects" title={ui.section.projects}>
      {/* Résumé-style list: meta on the left, the project on the right. The button's ::after makes the whole row clickable. */}
      <div className="-mx-3 sm:-mx-6 -mt-3">
        {projects.map((project, i) => (
          <div key={project.id} className={i > 0 ? 'mt-3 pt-3 border-t border-line' : undefined}>
            <article
              ref={reveal}
              className="reveal group relative isolate grid gap-3 sm:grid-cols-[142px_minmax(0,1fr)] sm:gap-9 px-3 sm:px-6 py-5 sm:py-6 rounded-2xl"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-2xl bg-accent-soft opacity-0 scale-[0.985] transition-[opacity,transform] duration-300 ease-[var(--ease)]
                           group-hover:opacity-60 group-hover:scale-100 group-has-focus-visible:opacity-60 group-has-focus-visible:scale-100"
              />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:flex-col sm:items-start sm:pt-1">
                <p className="text-sm font-medium text-fg tabular-nums">{t(project.period)}</p>
                <p className="text-sm text-subtle">{t(project.team)}</p>
                <StatusBadge status={project.status} />
              </div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-[1.375rem] font-semibold text-fg group-hover:text-accent transition-colors">{project.name}</h3>
                <p className="text-muted mt-1">{t(project.tagline)}</p>
                {project.flow && <div className="mt-4"><ProjectFlow steps={project.flow} /></div>}
                <ul className="mt-4 space-y-2 max-w-[64ch]">
                  {project.highlights.slice(0, 3).map((h) => (
                    <li key={h.en} className="flex gap-2.5 text-[0.9375rem] text-muted leading-relaxed">
                      <span className="text-subtle select-none" aria-hidden>•</span>
                      <span>{t(h)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-subtle">{project.tech.join(', ')}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => openProject(project.slug)}
                    aria-label={`${project.name}: ${ui.projects.viewDetails}`}
                    className="inline-flex items-center gap-1 min-h-11 text-accent after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {ui.projects.viewDetails}
                    <FiArrowUpRight
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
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
            </article>
          </div>
        ))}
      </div>

      <ProjectDialog slug={slug} />
    </Section>
  );
};

export default Projects;
