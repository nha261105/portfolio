import { useLayoutEffect, useRef } from 'react';

/**
 * Sliding highlight behind the selected item of a row. Put the ref on a positioned container that
 * holds a `.pill` element; the item with data-pill="<active>" is measured into CSS variables.
 */
export const usePill = <T extends HTMLElement>(active: string) => {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const item = box.querySelector<HTMLElement>(`[data-pill="${active}"]`);
      if (!item) return;
      box.style.setProperty('--pill-x', `${item.offsetLeft}px`);
      box.style.setProperty('--pill-w', `${item.offsetWidth}px`);
    };
    place();
    // Labels change width with the language and once the fonts have loaded.
    const resize = new ResizeObserver(place);
    box.querySelectorAll('[data-pill]').forEach((item) => resize.observe(item));
    return () => resize.disconnect();
  }, [active]);

  return ref;
};
