import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import clsx from 'clsx';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi';
import { projects } from '../../constants/data';
import type { Project } from '../../constants/data';
import { closeProject, openProject } from '../../hooks/useProjectRoute';
import { useLang } from '../../i18n/context';
import type { L } from '../../i18n/types';
import ArchitectureDiagram from '../ui/ArchitectureDiagram';
import Dialog from '../ui/Dialog';
import { chipClass } from '../ui/card';
import StatusBadge from './StatusBadge';

const Bullets = ({ items, planned }: { items: L[]; planned?: boolean }) => {
  const { t } = useLang();
  return (
    <ul className="space-y-2.5">
      {items.map((h) => (
        <li key={h.en} className="flex gap-3 text-[0.9375rem] text-muted leading-relaxed">
          <span
            aria-hidden
            className={clsx('mt-[0.6em] w-1.5 h-1.5 rounded-full shrink-0', planned ? 'border border-subtle' : 'bg-accent')}
          />
          {t(h)}
        </li>
      ))}
    </ul>
  );
};

const Block = ({ title, tone, children }: { title: string; tone?: 'wine'; children: ReactNode }) => (
  <section>
    <h3 className={clsx('text-lg font-semibold mb-2', tone === 'wine' ? 'text-wine' : 'text-fg')}>{title}</h3>
    {children}
  </section>
);

const Fact = ({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) => (
  <div className={wide ? 'col-span-full' : undefined}>
    <dt className="text-xs text-subtle mb-1">{label}</dt>
    <dd className="text-sm text-fg">{children}</dd>
  </div>
);

const CaseStudy = ({ project }: { project: Project }) => {
  const { t, ui } = useLang();
  const text = 'text-[0.9375rem] text-muted leading-relaxed';

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 grid grid-cols-[minmax(0,1fr)] gap-8 sm:gap-10">
      <div>
        <span className="sm:hidden inline-block mb-3"><StatusBadge status={project.status} /></span>
        <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-fg text-balance">{t(project.tagline)}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
        <Block title={ui.projects.problem} tone="wine">
          <p className={text}>{t(project.problem)}</p>
        </Block>
        <Block title={ui.projects.solution}>
          <p className={text}>{t(project.solution)}</p>
        </Block>
      </div>

      <Block title={ui.projects.architecture}>
        <p className="text-sm text-subtle -mt-1 mb-3">{ui.projects.architectureHint}</p>
        <div className="rounded-2xl border border-line bg-surface-2/60 p-3 sm:p-5 overflow-x-auto overscroll-x-contain">
          <div className="min-w-[700px]">
            <ArchitectureDiagram
              spec={project.diagram}
              label={`${project.name} ${ui.projects.diagramLabel}`}
              plannedLabel={ui.projects.planned}
            />
          </div>
        </div>
      </Block>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_230px] md:gap-12">
        <div className="grid gap-8 content-start">
          <Block title={ui.projects.highlights}>
            <Bullets items={project.highlights} />
          </Block>
          {project.roadmap && project.roadmap.length > 0 && (
            <Block title={ui.projects.roadmap}>
              <Bullets items={project.roadmap} planned />
            </Block>
          )}
        </div>
        <div className="space-y-5">
          <dl className="grid grid-cols-2 md:grid-cols-1 gap-5">
            <Fact label={ui.projects.period}>{t(project.period)}</Fact>
            <Fact label={ui.projects.team}>{t(project.team)}</Fact>
            <Fact label={ui.projects.tech} wide>
              <span className="flex flex-wrap gap-1.5 mt-1.5">
                {project.tech.map((tech) => <span key={tech} className={chipClass}>{tech}</span>)}
              </span>
            </Fact>
          </dl>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-cta text-cta-fg text-sm font-medium
                         hover:bg-cta-hover transition-[background-color,transform] duration-200 active:scale-[0.98]"
            >
              <FiGithub aria-hidden /> {ui.projects.source}
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-line-strong text-fg text-sm font-medium hover:border-accent transition-colors"
              >
                <FiExternalLink aria-hidden /> {ui.projects.liveDemo}
              </a>
            )}
          </div>
        </div>
      </div>

      {project.image && (
        <img
          src={project.image}
          alt={`${project.name} ${ui.projects.screenshot}`}
          width={1600}
          height={887}
          loading="lazy"
          className="w-full h-auto rounded-2xl border border-line"
        />
      )}
    </div>
  );
};

/** Phones: pull the sheet down by its header to close it. */
const useDragToClose = (onClose: () => void) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const start = useRef<{ y: number; at: number } | null>(null);

  const setOffset = (dy: number | null) => {
    const el = dialogRef.current;
    if (!el) return;
    el.style.transition = dy === null ? '' : 'none';
    el.style.transform = dy === null ? '' : `translateY(${dy}px)`;
  };

  const handlers = {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      const onControl = (e.target as Element).closest('button, a');
      if (onControl || e.pointerType === 'mouse' || window.innerWidth >= 640) return;
      start.current = { y: e.clientY, at: e.timeStamp };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (start.current) setOffset(Math.max(0, e.clientY - start.current.y));
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      if (!start.current) return;
      const dy = e.clientY - start.current.y;
      const speed = dy / Math.max(1, e.timeStamp - start.current.at);
      start.current = null;
      setOffset(null);
      if (dy > 120 || (dy > 30 && speed > 0.6)) onClose();
    },
    onPointerCancel: () => {
      start.current = null;
      setOffset(null);
    },
  };

  return { dialogRef, handlers };
};

/** Case study of one project. The open project comes from the URL (hooks/useProjectRoute). */
const ProjectDialog = ({ slug }: { slug: string | null }) => {
  const { ui } = useLang();
  const project = projects.find((p) => p.slug === slug) ?? null;
  const [shown, setShown] = useState<Project | null>(project);
  const [step, setStep] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const { dialogRef, handlers } = useDragToClose(closeProject);

  // Keep the last project rendered while the dialog animates out.
  if (project && project !== shown) setShown(project);

  const go = (delta: number) => {
    const i = projects.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    setStep(delta);
    openProject(projects[(i + delta + projects.length) % projects.length].slug);
  };

  useEffect(() => {
    bodyRef.current?.scrollTo(0, 0);
  }, [slug]);

  const navButton =
    'w-10 h-10 flex items-center justify-center rounded-xl text-muted hover:text-fg hover:bg-surface-2 transition-colors shrink-0';

  return (
    <Dialog
      open={project !== null}
      onClose={() => {
        setStep(0);
        closeProject();
      }}
      labelledBy="project-title"
      dialogRef={dialogRef}
      className="sheet m-auto max-sm:mb-0 w-full max-w-none sm:w-[min(62rem,calc(100vw-3rem))] max-h-[92dvh] sm:max-h-[88dvh]
                 rounded-t-3xl sm:rounded-3xl overflow-hidden"
    >
      {shown && (
        <div
          className="flex flex-col max-h-[inherit]"
          onKeyDown={(e) => {
            if (e.altKey || e.ctrlKey || e.metaKey) return;
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
          }}
        >
          <header {...handlers} className="shrink-0 border-b border-line touch-none sm:touch-auto">
            <span aria-hidden className="sm:hidden block mx-auto mt-2.5 w-10 h-1 rounded-full bg-line-strong" />
            <div className="flex items-center gap-1 pl-5 sm:pl-8 pr-3 sm:pr-5 py-2.5 sm:py-3.5">
              <h2 id="project-title" className="text-xl sm:text-2xl font-bold text-fg truncate mr-2">{shown.name}</h2>
              <span className="hidden sm:inline-flex"><StatusBadge status={shown.status} /></span>
              <span className="flex-1" />
              <button type="button" onClick={() => go(-1)} aria-label={ui.projects.previous} title={`${ui.projects.previous} (←)`} className={navButton}>
                <FiChevronLeft size={20} aria-hidden />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={ui.projects.next} title={`${ui.projects.next} (→)`} className={navButton}>
                <FiChevronRight size={20} aria-hidden />
              </button>
              <button type="button" onClick={closeProject} aria-label={ui.projects.close} title={`${ui.projects.close} (Esc)`} className={navButton}>
                <FiX size={20} aria-hidden />
              </button>
            </div>
          </header>
          <div ref={bodyRef} tabIndex={-1} data-autofocus className="outline-none overflow-y-auto overscroll-contain min-h-0 [scrollbar-width:thin]">
            <div key={shown.slug} className={step ? 'slide-from' : undefined} style={{ '--from': `${step * 28}px` } as CSSProperties}>
              <CaseStudy project={shown} />
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
};

export default ProjectDialog;
