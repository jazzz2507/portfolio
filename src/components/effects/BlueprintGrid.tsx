import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function BlueprintGrid() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = activeRef.current;
    if (!el || prefersReducedMotion) return;

    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    if (!pointerFine.matches || !desktopQuery.matches) return;

    let rafId = 0;
    let clientX = -999;
    let clientY = -999;

    const updateMask = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${clientX - rect.left}px`);
      el.style.setProperty('--my', `${clientY - rect.top}px`);
    };

    const onPointerMove = (event: PointerEvent) => {
      clientX = event.clientX;
      clientY = event.clientY;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateMask);
      }
    };

    const onScroll = () => {
      if (clientX > -500 && rafId === 0) {
        rafId = window.requestAnimationFrame(updateMask);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="blueprint-grid-base absolute inset-0" />
      {!prefersReducedMotion && (
        <div
          ref={activeRef}
          className="blueprint-grid-active hidden lg:block absolute inset-0"
        />
      )}
    </div>
  );
}
