import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { cancelFrame, frame, useReducedMotion } from 'framer-motion';

export interface ScrollContextValue {
  readonly scrollTo: (href: string) => void;
}

export const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll(): ScrollContextValue {
  return useContext(ScrollContext);
}

function getStickyOffset(): number {
  const header = document.querySelector('header');
  return header ? header.getBoundingClientRect().height : 72;
}

export function useLenisSetup(): ScrollContextValue {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      syncTouch: false,
      autoRaf: false,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;

    const update = (data: { timestamp: number }) => {
      lenis.raf(data.timestamp);
    };

    frame.update(update, true);

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (href: string) => {
      const id = href.startsWith('#') ? href.slice(1) : href;
      const target = document.getElementById(id);
      if (!target) return;

      const offset = getStickyOffset();
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -offset });
        return;
      }

      const top =
        id === 'top'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: 'auto' });
    },
    [prefersReducedMotion],
  );

  return { scrollTo };
}
