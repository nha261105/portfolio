import { prefersReducedMotion } from './motion';
import { smoothScrollTo } from './smoothScroll';

/** Smooth-scroll to a section and reflect it in the URL hash (without adding history entries). */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el && !smoothScrollTo(el)) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
};

export const scrollToTop = () => {
  if (!smoothScrollTo(0)) window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  history.replaceState(null, '', window.location.pathname);
};
