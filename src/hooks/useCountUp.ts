import { useEffect, useRef } from 'react';

export function useCountUp(
  target: number | undefined,
  shouldStart: boolean,
  reducedMotion: boolean,
  durationMs = 1200,
) {
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || target === undefined) return;

    if (reducedMotion || target === 0) {
      el.textContent = String(target);
      hasAnimatedRef.current = true;
      return;
    }

    if (!shouldStart || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = String(current);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    };

    el.textContent = '0';
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [target, shouldStart, reducedMotion, durationMs]);

  return elementRef;
}
