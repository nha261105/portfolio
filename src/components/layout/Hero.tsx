import { Fragment, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { FiArrowDown, FiArrowRight, FiDownload } from 'react-icons/fi';
import { about, experience, personalInfo } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { scrollToSection } from '../../lib/scroll';
import Orb from '../figures/Orb';
import SocialLinks from '../ui/SocialLinks';

/** Delay for one step of the opening sequence (see .intro in index.css). */
const step = (ms: number, extra?: Record<string, string>) => ({ '--d': `${ms}ms`, ...extra }) as CSSProperties;

export const DownloadCv = ({ className, label }: { className?: string; label: string }) => (
  <a
    href={personalInfo.resume}
    download="CV_Nguyen_Hoang_Anh.pdf"
    className={clsx(
      'group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full whitespace-nowrap border border-line-strong text-fg font-medium',
      'hover:bg-surface-2 transition-[background-color,transform] duration-200 active:scale-[0.97]',
      className
    )}
  >
    <FiDownload size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
    {label}
  </a>
);

/**
 * First screen: the name, large, and one line about the work, beside the AI core.
 * A faint grid and a light that follows the mouse sit behind it; scrolling away, it drifts up and fades.
 */
const Hero = () => {
  const { t, ui } = useLang();
  const ref = useRef<HTMLElement>(null);
  const nameWords = personalInfo.name.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - box.left}px`);
      el.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => el.removeEventListener('pointermove', move);
  }, []);

  return (
    <header ref={ref} id="top" className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-20">
      {/* Backdrop runs to the screen edges */}
      <div aria-hidden className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <div className="hero-grid" />
      </div>
      <div aria-hidden className="hero-glow" />

      <div className="hero-drift relative grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-center">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className="intro inline-flex items-center gap-2.5 h-9 pl-1 pr-3.5 rounded-full border border-line bg-surface/50 backdrop-blur text-sm text-muted hover:text-fg hover:border-line-strong transition-colors"
            style={step(0, { '--y': '10px' })}
          >
            <img src={personalInfo.avatar} alt="" width={28} height={28} className="w-7 h-7 rounded-full object-cover" />
            <span aria-hidden className="relative flex w-2 h-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500/60" />
              <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
            </span>
            {ui.sidebar.workingAt} {experience[0].company}
          </button>

          <h1 className="hero-name mt-7 font-semibold text-fg leading-[0.95] tracking-[-0.05em] text-[clamp(3.25rem,9vw,7rem)]">
            {nameWords.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && ' '}
                <span className="w" style={{ '--w': i } as CSSProperties}>
                  <span className="ink-fade">{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>

          <p className="intro mt-6 text-lg sm:text-2xl font-medium tracking-tight text-fg" style={step(380)}>
            {personalInfo.role}
            <span className="text-subtle font-normal"> {ui.hero.toward} </span>
            <span className="ink-ai">AI Engineer</span>
          </p>
          <p className="intro mt-2 text-base sm:text-lg text-muted" style={step(440)}>
            {t(about.tagline)}
          </p>

          <div className="intro mt-9 flex flex-wrap items-center gap-3" style={step(520)}>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-fg text-bg font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              {ui.hero.seeProjects}
              <FiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <DownloadCv label={ui.sidebar.downloadCv} />
            <SocialLinks className="sm:ml-1" />
          </div>
        </div>

        <Orb className="intro w-[min(78vw,340px)] lg:w-full max-w-[440px] mx-auto" style={step(200, { '--s': '0.85', '--y': '0px' })} />
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label={ui.hero.scroll}
        className="intro hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-xs text-subtle hover:text-fg transition-colors"
        style={step(800, { '--y': '-8px' })}
      >
        {ui.hero.scroll}
        <FiArrowDown aria-hidden className="bob" />
      </button>
    </header>
  );
};

export default Hero;
