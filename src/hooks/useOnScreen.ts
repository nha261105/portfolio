import { useEffect, useRef, useState } from 'react';

/** True while the element is on screen; used to pause drawings nobody is looking at. */
export const useOnScreen = <T extends Element>(amount = 0.2) => {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);

  return [ref, onScreen] as const;
};
