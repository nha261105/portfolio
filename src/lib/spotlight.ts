/**
 * Cards marked .spot carry a soft light that follows the mouse (drawn in index.css).
 * One listener for the whole page; it only writes two CSS variables on the card under the pointer.
 */
export const startSpotlight = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let frame = 0;
  let last: PointerEvent | null = null;
  const paint = () => {
    frame = 0;
    if (!last) return;
    const card = (last.target as Element | null)?.closest?.<HTMLElement>('.spot');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${last.clientX - box.left}px`);
    card.style.setProperty('--my', `${last.clientY - box.top}px`);
  };
  window.addEventListener(
    'pointermove',
    (e) => {
      last = e;
      frame ||= requestAnimationFrame(paint);
    },
    { passive: true }
  );
};
