import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { MAGNETIC_SPRING } from '../lib/motion';

export function useMagnetic<T extends HTMLElement>(maxOffset = 6) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const ref = useRef<T | null>(null);
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    const sync = () => {
      const active = !prefersReducedMotion && pointerQuery.matches && desktopQuery.matches;
      setEnabled(active);
      if (!active) {
        rawX.set(0);
        rawY.set(0);
      }
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    desktopQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      desktopQuery.removeEventListener('change', sync);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<T>) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const clamp = (val: number) => Math.max(-maxOffset, Math.min(maxOffset, val));

      rawX.set(clamp(relX * maxOffset));
      rawY.set(clamp(relY * maxOffset));
    },
    [enabled, maxOffset, rawX, rawY],
  );

  const onPointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return {
    ref,
    style: enabled ? { x, y } : undefined,
    handlers: enabled
      ? { onPointerMove, onPointerLeave }
      : {},
  };
}
