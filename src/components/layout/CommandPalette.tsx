import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import clsx from 'clsx';
import { FiArrowRight, FiBookOpen, FiCopy, FiDownload, FiGithub, FiGlobe, FiLinkedin, FiMoon, FiSearch, FiSun } from 'react-icons/fi';
import { personalInfo, projects, sectionIds } from '../../constants/data';
import { toggleTheme, useTheme } from '../../hooks/useTheme';
import { openProject } from '../../hooks/useProjectRoute';
import { useLang } from '../../i18n/context';
import { copyEmail } from '../../lib/actions';
import { paletteStore } from '../../lib/palette';
import { scrollToSection } from '../../lib/scroll';
import { useStore } from '../../lib/store';
import Dialog from '../ui/Dialog';

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

/** Lower case without Vietnamese marks, so "du an" finds "Dự án". */
const fold = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

const openTab = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

const useCommands = (): Command[] => {
  const { lang, setLang, t, ui } = useLang();
  const theme = useTheme();

  return useMemo(
    () => [
      ...sectionIds.map((id) => ({
        id,
        group: ui.palette.goTo,
        label: ui.nav[id],
        icon: <FiArrowRight />,
        run: () => scrollToSection(id),
      })),
      ...projects.map((p) => ({
        id: p.slug,
        group: ui.nav.projects,
        label: p.name,
        hint: t(p.tagline),
        icon: <FiBookOpen />,
        run: () => openProject(p.slug),
      })),
      { id: 'copy', group: ui.palette.actions, label: ui.contact.copyEmail, icon: <FiCopy />, run: () => void copyEmail(ui.contact.copied) },
      {
        id: 'cv',
        group: ui.palette.actions,
        label: ui.sidebar.downloadCv,
        icon: <FiDownload />,
        run: () => {
          const a = document.createElement('a');
          a.href = personalInfo.resume;
          a.download = 'CV_Nguyen_Hoang_Anh.pdf';
          a.click();
        },
      },
      {
        id: 'theme',
        group: ui.palette.actions,
        label: theme === 'dark' ? ui.theme.toLight : ui.theme.toDark,
        icon: theme === 'dark' ? <FiSun /> : <FiMoon />,
        run: () => toggleTheme({ x: window.innerWidth / 2, y: window.innerHeight / 3 }),
      },
      {
        id: 'lang',
        group: ui.palette.actions,
        label: ui.language.switchTo,
        icon: <FiGlobe />,
        run: () => setLang(lang === 'en' ? 'vi' : 'en'),
      },
      { id: 'github', group: ui.palette.actions, label: 'GitHub', icon: <FiGithub />, run: () => openTab(personalInfo.github) },
      { id: 'linkedin', group: ui.palette.actions, label: 'LinkedIn', icon: <FiLinkedin />, run: () => openTab(personalInfo.linkedin) },
    ],
    [lang, setLang, t, theme, ui]
  );
};

const Results = ({ close }: { close: () => void }) => {
  const { ui } = useLang();
  const commands = useCommands();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const words = fold(query).split(/\s+/).filter(Boolean);
  const found = commands.filter((c) => {
    const text = fold(`${c.label} ${c.hint ?? ''} ${c.group}`);
    return words.every((word) => text.includes(word));
  });
  const current = found[Math.min(index, found.length - 1)];

  const run = (command?: Command) => {
    if (!command) return;
    close();
    // Let the dialog leave the top layer first: scrolling and view transitions need the page back.
    setTimeout(command.run, 60);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return; // Vietnamese input methods use Enter and arrows too
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!found.length) return;
      const next = (Math.min(index, found.length - 1) + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length;
      setIndex(next);
      listRef.current?.querySelector(`#cmd-${found[next].id}`)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(current);
    }
  };

  return (
    <>
      <div className="flex items-center gap-3 px-4 border-b border-line">
        <FiSearch aria-hidden className="text-subtle shrink-0" size={18} />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-expanded
          aria-controls="cmd-list"
          aria-activedescendant={current && `cmd-${current.id}`}
          aria-label={ui.palette.label}
          placeholder={ui.palette.placeholder}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          className="w-full h-14 bg-transparent text-base text-fg placeholder:text-subtle outline-none"
        />
      </div>

      <div ref={listRef} id="cmd-list" role="listbox" aria-label={ui.palette.label} className="max-h-[min(50vh,24rem)] overflow-y-auto overscroll-contain p-2">
        {found.map((c, i) => (
          <div key={c.id} role="presentation">
            {c.group !== found[i - 1]?.group && (
              <p role="presentation" className="px-3 pt-3 pb-1.5 text-xs font-medium text-subtle">{c.group}</p>
            )}
            <div
              id={`cmd-${c.id}`}
              role="option"
              aria-selected={c === current}
              onPointerMove={() => c !== current && setIndex(i)}
              onClick={() => run(c)}
              className={clsx(
                'flex items-center gap-3 min-h-11 px-3 rounded-lg cursor-pointer text-[0.9375rem]',
                c === current ? 'bg-accent-soft text-accent' : 'text-fg'
              )}
            >
              <span aria-hidden className={c === current ? 'text-accent' : 'text-subtle'}>{c.icon}</span>
              <span className="shrink-0">{c.label}</span>
              {c.hint && <span className="ml-auto truncate text-sm text-subtle">{c.hint}</span>}
            </div>
          </div>
        ))}
        {found.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted">{ui.palette.empty}</p>}
      </div>

      <p aria-hidden className="hidden sm:flex gap-5 px-5 py-2.5 border-t border-line text-xs text-subtle">
        <span>↑ ↓ {ui.palette.move}</span>
        <span>Enter {ui.palette.select}</span>
        <span>Esc {ui.palette.dismiss}</span>
      </p>
    </>
  );
};

/** Ctrl+K / ⌘K: jump to a section, open a project, or run an action. */
const CommandPalette = () => {
  const open = useStore(paletteStore);
  const { ui } = useLang();
  const close = () => paletteStore.set(false);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      paletteStore.set(!paletteStore.get());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <Dialog
      open={open}
      onClose={close}
      label={ui.palette.label}
      className="mx-auto mt-[12vh] mb-auto w-[min(36rem,calc(100vw-2rem))] rounded-2xl overflow-hidden"
    >
      {open && <Results close={close} />}
    </Dialog>
  );
};

export default CommandPalette;
