import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function CursorLabel() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const labelRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    if (!pointerFine.matches || !desktopQuery.matches) return;

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let isActive = false;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (isActive) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX + 14;
      targetY = event.clientY + 14;
      const targetEl = event.target as HTMLElement | null;
      const onProjectLink = Boolean(targetEl?.closest('[data-project-link="true"]'));

      if (onProjectLink !== isActive) {
        isActive = onProjectLink;
        setVisible(onProjectLink);
        if (onProjectLink) {
          currentX = targetX;
          currentY = targetY;
          if (labelRef.current) {
            labelRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
          }
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(animate);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      }
    };

    const onPointerLeave = () => {
      isActive = false;
      setVisible(false);
      window.cancelAnimationFrame(rafId);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={labelRef}
      aria-hidden="true"
      className={`hidden lg:flex fixed top-0 left-0 z-50 pointer-events-none px-2 py-1 bg-fg text-bg font-mono-spec text-mono-label uppercase tracking-wider transition-opacity duration-150 ease-out will-change-transform ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      VIEW ↗
    </div>
  );
}
