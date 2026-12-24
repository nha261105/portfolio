import clsx from 'clsx';
import { FiMoon, FiSun } from 'react-icons/fi';
import { toggleTheme, useTheme } from '../../hooks/useTheme';
import { useLang } from '../../i18n/context';
import { iconButtonClass } from './iconButton';

const ThemeToggle = () => {
  const isDark = useTheme() === 'dark';
  const { ui } = useLang();
  const icon = 'absolute transition-[transform,opacity] duration-300 ease-[var(--ease)]';

  return (
    <button
      type="button"
      onClick={(e) => {
        // A keyboard "click" has no position: start the reveal from the button itself.
        const box = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: e.clientX || box.x + box.width / 2, y: e.clientY || box.y + box.height / 2 });
      }}
      aria-label={isDark ? ui.theme.toLight : ui.theme.toDark}
      title={isDark ? ui.theme.toLight : ui.theme.toDark}
      className={clsx(iconButtonClass, 'relative overflow-hidden')}
    >
      <FiMoon size={17} className={clsx(icon, !isDark && 'translate-y-6 rotate-45 opacity-0')} />
      <FiSun size={17} className={clsx(icon, isDark && '-translate-y-6 -rotate-45 opacity-0')} />
    </button>
  );
};

export default ThemeToggle;
