import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { FiArrowDown, FiArrowRight, FiCopy, FiDownload, FiMapPin } from 'react-icons/fi';
import { about, experience, personalInfo } from '../../constants/data';
import { useClock } from '../../hooks/useClock';
import { useLang } from '../../i18n/context';
import { copyEmail } from '../../lib/actions';
import { scrollToSection } from '../../lib/scroll';
import SystemScene from '../figures/SystemScene';
import SocialLinks from '../ui/SocialLinks';

/** Delay for one step of the opening sequence (see .intro in index.css). */
const step = (ms: number, extra?: Record<string, string>) => ({ '--d': `${ms}ms`, ...extra }) as CSSProperties;

export const DownloadCv = ({ className, label }: { className?: string; label: string }) => (
  <a
    href={personalInfo.resume}
    download="CV_Nguyen_Hoang_Anh.pdf"
    className={clsx(
      'group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl whitespace-nowrap border border-line-strong text-fg font-medium',
      'hover:bg-surface-2 transition-[background-color,transform] duration-200 active:scale-[0.98]',
      className
    )}
  >
    <FiDownload size={17} aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5" />
    {label}
  </a>
);

/**
 * First screen: who I am, in large type, beside the drawing of the system I build.
 * Scrolling away, the profile shrinks into the topbar (see Topbar) and this screen drifts up and fades.
 */
const Hero = () => {
  const { t, ui, lang } = useLang();
  const time = useClock();
  const nameWords = personalInfo.name.split(' ');

  return (
    <header id="top" className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-16 lg:pt-20">
      <div className="hero-drift grid gap-12 lg:gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center">
        <div className="min-w-0">
          <div className="intro flex items-center gap-4" style={step(80, { '--y': '12px' })}>
            <img
              src={personalInfo.avatar}
              alt=""
              width={432}
              height={432}
              className="w-16 h-16 sm:w-[4.5rem] sm:h-[4.5rem] rounded-2xl object-cover ring-1 ring-line-strong shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[0.9375rem] text-muted">
                {personalInfo.nickname}
                <span aria-hidden className="text-subtle"> · </span>
                <span className="font-medium text-accent">{personalInfo.role}</span>
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('experience')}
                className="mt-1 inline-flex items-center gap-2 text-sm text-fg hover:text-accent transition-colors"
              >
                <span aria-hidden className="relative flex w-2 h-2">
                  <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500/60" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                </span>
                {ui.sidebar.workingAt} {experience[0].company}
              </button>
            </div>
          </div>

          <h1 className="hero-name mt-8 font-display font-bold tracking-tight text-fg leading-[0.98] text-[clamp(2.9rem,8.5vw,5.75rem)]">
            {nameWords.map((word, i) => (
              <span key={word} className="w" style={{ '--w': i } as CSSProperties}>
                <span>{word}</span>{' '}
              </span>
            ))}
          </h1>

          <p
            key={lang}
            className="intro mt-7 text-lg sm:text-xl leading-relaxed text-muted max-w-[34em] text-pretty"
            style={step(560)}
          >
            {t(about.intro)}
          </p>

          <div className="intro mt-9 flex flex-wrap items-center gap-3" style={step(700)}>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-cta text-cta-fg font-medium hover:bg-cta-hover transition-[background-color,transform] duration-200 active:scale-[0.98]"
            >
              {ui.hero.seeProjects}
              <FiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <DownloadCv label={ui.sidebar.downloadCv} />
            <SocialLinks className="sm:ml-2" />
          </div>

          <div className="intro mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted" style={step(820)}>
            <span className="inline-flex items-center gap-2">
              <FiMapPin aria-hidden className="text-accent" />
              {t(personalInfo.location)} · {time} {ui.sidebar.localTime}
            </span>
            <button
              type="button"
              onClick={() => copyEmail(ui.contact.copied)}
              className="inline-flex items-center gap-2 min-h-9 hover:text-fg transition-colors"
              title={ui.contact.copyEmail}
            >
              {personalInfo.email}
              <FiCopy aria-hidden size={14} />
            </button>
          </div>
        </div>

        <div className="intro min-w-0 rounded-3xl overflow-hidden shadow-2xl shadow-black/20 ring-1 ring-line" style={step(380, { '--y': '60px', '--s': '0.94' })}>
          <SystemScene />
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label={ui.hero.scroll}
        className="intro hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-xs text-subtle hover:text-fg transition-colors"
        style={step(1100, { '--y': '-8px' })}
      >
        {ui.hero.scroll}
        <FiArrowDown aria-hidden className="bob" />
      </button>
    </header>
  );
};

export default Hero;
