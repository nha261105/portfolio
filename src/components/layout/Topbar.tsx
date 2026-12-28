import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { personalInfo, sectionIds } from '../../constants/data';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePill } from '../../hooks/usePill';
import { useLang } from '../../i18n/context';
import { scrollToSection, scrollToTop } from '../../lib/scroll';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import SearchButton from './SearchButton';

/** Sticky navigation bar above the content column; highlights the section in view. */
const Topbar = () => {
  const active = useActiveSection(sectionIds);
  const { lang, ui } = useLang();
  const listRef = usePill<HTMLUListElement>(active);
  const [fadeRight, setFadeRight] = useState(false);
  // Once the first screen is mostly gone, the profile shrinks into this bar and the bar gets its glass.
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setDocked(window.scrollY > window.innerHeight * 0.55);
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

  // On narrow screens the tabs scroll sideways: fade the right edge while more tabs are hidden.
  const updateFade = useCallback(() => {
    const el = listRef.current;
    if (el) setFadeRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, [listRef]);

  useEffect(() => {
    const frame = requestAnimationFrame(updateFade);
    window.addEventListener('resize', updateFade);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateFade);
    };
  }, [updateFade, lang]);

  // Keep the active tab visible when it changes.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-pill="${active}"]`);
    if (!list || !item) return;
    const left = item.offsetLeft;
    const right = left + item.offsetWidth;
    if (left < list.scrollLeft || right > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - 24, behavior: 'smooth' });
    }
  }, [active, listRef]);

  return (
    <div className="intro fixed top-3 inset-x-0 z-40 px-3 sm:px-6" style={{ '--d': '160ms', '--y': '-36px', '--s': '1' } as CSSProperties}>
      <nav
        aria-label={ui.sectionsNav}
        className={clsx(
          'mx-auto max-w-6xl flex items-center justify-between gap-2 rounded-2xl border p-1.5',
          'transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
          docked
            ? 'bg-surface/85 backdrop-blur-md border-line shadow-lg shadow-black/10'
            : 'bg-transparent border-transparent shadow-none'
        )}
      >
        {/* The profile, folded into the bar */}
        <div
          className="grid shrink-0 transition-[grid-template-columns,opacity] duration-500 ease-[var(--ease)]"
          style={{ gridTemplateColumns: docked ? '1fr' : '0fr', opacity: docked ? 1 : 0 }}
          aria-hidden={!docked}
        >
          <div className="overflow-hidden min-w-0">
            <a
              href="#top"
              tabIndex={docked ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex items-center gap-2.5 pl-1 pr-3 h-10 whitespace-nowrap"
            >
              <img src={personalInfo.avatar} alt="" width={32} height={32} className="w-8 h-8 rounded-lg object-cover ring-1 ring-line-strong" />
              <span className="hidden md:block font-display font-semibold text-fg">{personalInfo.nickname}</span>
            </a>
          </div>
        </div>
        <ul
          ref={listRef}
          onScroll={updateFade}
          className="relative flex items-center min-w-0 flex-1 lg:flex-none overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={fadeRight ? { maskImage: 'linear-gradient(to right, black calc(100% - 28px), transparent)' } : undefined}
        >
          <li aria-hidden className="pill rounded-xl bg-accent-soft" />
          {sectionIds.map((id) => {
            const isActive = active === id;
            return (
              <li key={id} data-pill={id} className="relative shrink-0 grow lg:grow-0">
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={clsx(
                    'flex items-center justify-center h-11 lg:h-10 px-1.5 min-[400px]:px-2 sm:px-4 lg:px-3.5 xl:px-4 rounded-xl text-[0.8125rem] sm:text-sm font-medium transition-colors whitespace-nowrap',
                    isActive ? 'text-accent' : 'text-muted hover:text-fg'
                  )}
                >
                  {ui.nav[id]}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:block"><SearchButton /></span>
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
};

export default Topbar;
