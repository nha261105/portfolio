import { prefersReducedMotion } from './motion';

/** Smooth-scroll to a section and reflect it in the URL hash (without adding history entries). */
export const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
};

export const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  history.replaceState(null, '', window.location.pathname);
};
