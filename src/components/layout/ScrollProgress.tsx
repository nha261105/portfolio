import { useEffect, useRef } from 'react';

/** Thin accent bar at the top of the viewport that fills as the page is scrolled. */
const ScrollProgress = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${range > 0 ? Math.min(window.scrollY / range, 1) : 0})`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden style={{ transform: 'scaleX(0)' }} className="fixed top-0 inset-x-0 h-0.5 origin-left bg-accent z-50" />
  );
};

export default ScrollProgress;
