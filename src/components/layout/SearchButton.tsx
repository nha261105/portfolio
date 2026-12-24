import clsx from 'clsx';
import { FiSearch } from 'react-icons/fi';
import { useLang } from '../../i18n/context';
import { isMac, paletteStore } from '../../lib/palette';
import { iconButtonClass } from './iconButton';

/** Opens the palette; on wide screens it also shows the shortcut. */
const SearchButton = () => {
  const { ui } = useLang();
  return (
    <button
      type="button"
      onClick={() => paletteStore.set(true)}
      aria-label={ui.palette.label}
      aria-keyshortcuts="Control+K Meta+K"
      className={clsx(iconButtonClass, 'gap-2 xl:w-auto xl:px-3 text-sm')}
    >
      <FiSearch size={16} aria-hidden />
      <span className="hidden xl:inline">{ui.palette.open}</span>
      <kbd className="hidden xl:inline font-sans text-xs text-subtle">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
    </button>
  );
};

export default SearchButton;
