import type { CSSProperties, ReactNode } from 'react';
import clsx from 'clsx';
import { FiBriefcase, FiCopy, FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import { experience, personalInfo } from '../../constants/data';
import { useClock } from '../../hooks/useClock';
import { useLang } from '../../i18n/context';
import { copyEmail } from '../../lib/actions';
import { scrollToSection } from '../../lib/scroll';
import { cardClass } from '../ui/card';
import SocialLinks from '../ui/SocialLinks';
import LanguageToggle from './LanguageToggle';
import SearchButton from './SearchButton';
import ThemeToggle from './ThemeToggle';

/** Delay for one step of the opening sequence (see .intro in index.css). */
const step = (ms: number, extra?: Record<string, string>) => ({ '--d': `${ms}ms`, ...extra }) as CSSProperties;

const Row = ({ icon, label, children, action }: { icon: ReactNode; label: string; children: ReactNode; action?: ReactNode }) => (
  <li className="flex items-center gap-3.5 min-w-0">
    <span aria-hidden className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
      {icon}
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-xs text-subtle">{label}</p>
      <div className="text-sm text-fg leading-snug">{children}</div>
    </div>
    {action}
  </li>
);

const DownloadCv = ({ className }: { className?: string }) => {
  const { ui } = useLang();
  return (
    <a
      href={personalInfo.resume}
      download="CV_Nguyen_Hoang_Anh.pdf"
      className={clsx(
        'group flex items-center justify-center gap-2 h-11 lg:h-12 px-2 lg:px-4 rounded-xl whitespace-nowrap bg-cta text-cta-fg font-medium',
        'hover:bg-cta-hover transition-[background-color,transform] duration-200 active:scale-[0.98]',
        className
      )}
    >
      <FiDownload size={17} aria-hidden className="max-[359px]:hidden transition-transform duration-300 group-hover:translate-y-0.5" />
      {ui.sidebar.downloadCv}
    </a>
  );
};

/** Contact rows. The clock tells a recruiter in another time zone whether I am likely to be awake. */
const Details = () => {
  const { t, ui } = useLang();
  const time = useClock();
  const link = 'hover:text-accent transition-colors';

  return (
    <ul className="space-y-3.5">
      <Row icon={<FiBriefcase size={17} />} label={ui.sidebar.workingAt}>
        <button type="button" onClick={() => scrollToSection('experience')} className={link}>
          {experience[0].company}
        </button>
      </Row>
      <Row
        icon={<FiMail size={17} />}
        label={ui.sidebar.email}
        action={
          <button
            type="button"
            onClick={() => copyEmail(ui.contact.copied)}
            aria-label={ui.contact.copyEmail}
            title={ui.contact.copyEmail}
            className="w-9 h-9 -mr-1.5 flex items-center justify-center rounded-lg text-subtle hover:text-accent hover:bg-accent-soft transition-colors shrink-0"
          >
            <FiCopy size={15} aria-hidden />
          </button>
        }
      >
        <a href={`mailto:${personalInfo.email}`} className={clsx(link, 'block truncate')}>
          {personalInfo.email}
        </a>
      </Row>
      <Row icon={<FiMapPin size={17} />} label={`${ui.sidebar.location} · ${time} ${ui.sidebar.localTime}`}>
        {t(personalInfo.location)}
      </Row>
    </ul>
  );
};

/** Profile card: sticky beside the content on desktop, a compact header on phones. */
const Sidebar = () => {
  const { ui } = useLang();
  return (
  <aside style={step(0, { '--y': '0px', '--x': '-48px', '--s': '0.96' })} className={clsx(cardClass, 'intro spot relative p-5 lg:p-7 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto [scrollbar-width:thin]')}>
    <div className="flex lg:flex-col items-center gap-4 lg:gap-5 lg:text-center">
      <img
        src={personalInfo.avatar}
        alt={personalInfo.name}
        width={432}
        height={432}
        style={step(140, { '--s': '0.88', '--y': '8px' })}
        className="intro w-[5.5rem] h-[5.5rem] sm:w-24 sm:h-24 lg:w-36 lg:h-36 rounded-2xl lg:rounded-3xl object-cover shrink-0 ring-1 ring-line-strong"
      />
      <div className="intro min-w-0 flex-1 lg:flex-none" style={step(240)}>
        <h1 className="text-[1.3125rem] leading-tight sm:text-2xl font-bold text-fg">{personalInfo.name}</h1>
        <p className="mt-1.5 text-[0.9375rem] text-muted">
          {personalInfo.nickname}
          <span aria-hidden className="text-subtle"> · </span>
          <span className="font-medium text-accent">{personalInfo.role}</span>
        </p>
      </div>
    </div>

    {/* Phones: everything a recruiter needs is one tap away, nothing is folded */}
    <div className="intro lg:hidden mt-5 space-y-3" style={step(340)}>
      <div className="flex gap-2">
        <DownloadCv className="flex-1" />
        <SocialLinks />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
        <a
          href={`mailto:${personalInfo.email}`}
          className="min-w-0 h-11 inline-flex items-center gap-2 px-1 text-sm font-medium text-fg hover:text-accent transition-colors"
        >
          <FiMail size={16} aria-hidden className="text-accent shrink-0" />
          {ui.contact.sayHello}
        </a>
        <div className="flex items-center gap-1.5">
          <span className="hidden sm:block"><SearchButton /></span>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </div>

    <div className="hidden lg:block">
      <div className="my-6 h-px bg-line" />
      <div className="intro" style={step(340)}><Details /></div>
      <div className="my-6 h-px bg-line" />
      <div className="intro" style={step(440)}><SocialLinks className="justify-center" /></div>
      <div className="intro" style={step(520)}><DownloadCv className="mt-5" /></div>
    </div>
  </aside>
  );
};

export default Sidebar;
