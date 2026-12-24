export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer: IntersectionObserver | null = null;

const revealObserver = () =>
  (observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-shown', '');
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  ));

/** Ref callback: the element (class "reveal") fades in once, the first time it scrolls into view. */
export const reveal = (el: Element | null) => {
  if (!el) return;
  const io = revealObserver();
  io.observe(el);
  return () => io.unobserve(el);
};
