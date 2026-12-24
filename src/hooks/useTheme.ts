import { flushSync } from 'react-dom';
import { createStore, useStore } from '../lib/store';
import { prefersReducedMotion } from '../lib/motion';

export type Theme = 'light' | 'dark';

const root = document.documentElement;

// <html data-theme> is set in index.html before the first paint; the store starts from it.
const themeStore = createStore<Theme>(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

const applyTheme = (theme: Theme) => {
  root.setAttribute('data-theme', theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#f3f4f6' : '#0a0b0e');
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* storage unavailable (private mode): the theme still works for this visit */
  }
};

/**
 * Switch theme. With the View Transitions API the new theme is revealed as a circle growing
 * from `origin`; otherwise, or with reduced motion, it switches at once.
 */
export const toggleTheme = (origin?: { x: number; y: number }) => {
  const next: Theme = themeStore.get() === 'dark' ? 'light' : 'dark';
  const switchNow = () => {
    applyTheme(next);
    flushSync(() => themeStore.set(next));
  };

  if (!document.startViewTransition || prefersReducedMotion() || !origin) {
    switchNow();
    return;
  }

  const { x, y } = origin;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.classList.add('theme-switching'); // freeze CSS colour transitions so the snapshot is final

  const transition = document.startViewTransition(switchNow);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    })
    .catch(() => {
      /* transition skipped (e.g. hidden tab): the theme has already switched */
    });
  transition.finished.finally(() => root.classList.remove('theme-switching'));
};

export const useTheme = () => useStore(themeStore);
