import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { prefersReducedMotion } from './motion';

/**
 * Inertia scrolling for mouse wheels and trackpads (Lenis). Touch screens keep the phone's own
 * scrolling, and nothing changes for people who ask for less motion.
 */
export let lenis: Lenis | null = null;

export const startSmoothScroll = () => {
  if (lenis || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    wheelMultiplier: 0.95,
    allowNestedScroll: true,
    // Dialogs (case studies, quick search) scroll on their own
    prevent: (node) => !!node.closest?.('dialog'),
  });
};

/** Space kept above a section when jumping to it (the sticky topbar), matching scroll-mt-24. */
const SECTION_OFFSET = -96;

export const smoothScrollTo = (target: HTMLElement | 0) => {
  if (!lenis) return false;
  lenis.scrollTo(target, { offset: target === 0 ? 0 : SECTION_OFFSET, duration: 1.4 });
  return true;
};
