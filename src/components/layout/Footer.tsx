import { FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../../constants/data';
import { useLang } from '../../i18n/context';
import { scrollToTop } from '../../lib/scroll';

const Footer = () => {
  const { ui } = useLang();

  return (
    <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 px-2 pt-2 pb-8 text-sm text-subtle text-center">
      <p>
        © {new Date().getFullYear()} {personalInfo.name} ({personalInfo.nickname}) · {ui.footer.builtWith}
      </p>
      <button
        type="button"
        onClick={scrollToTop}
        className="group inline-flex items-center gap-1.5 min-h-11 px-2 hover:text-fg transition-colors"
      >
        {ui.footer.backToTop}
        <FiArrowUp aria-hidden className="transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </footer>
  );
};

export default Footer;
