import { useCallback, useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import clsx from 'clsx';
import { sectionIds } from '../../constants/data';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePill } from '../../hooks/usePill';
import { useLang } from '../../i18n/context';
import { scrollToSection } from '../../lib/scroll';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import SearchButton from './SearchButton';

/** Sticky navigation bar above the content column; highlights the section in view. */
const Topbar = () => {
  const active = useActiveSection(sectionIds);
  const { lang, ui } = useLang();
  const listRef = usePill<HTMLUListElement>(active);
  const [fadeRight, setFadeRight] = useState(false);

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
    <div className="intro sticky top-3 z-40" style={{ '--d': '120ms', '--y': '-14px', '--s': '1' } as CSSProperties}>
      <nav
        aria-label={ui.sectionsNav}
        className="flex items-center justify-between gap-2 rounded-2xl border border-line
                   bg-surface/93 backdrop-blur-md p-1.5 shadow-lg shadow-black/5"
      >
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
        {/* On phones these live in the profile card */}
        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <SearchButton />
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
};

export default Topbar;
