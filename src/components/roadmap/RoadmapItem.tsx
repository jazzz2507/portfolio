import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import type { RoadmapEntry } from '../../data/roadmap';
import { createScrollRevealVariants, SCROLL_VIEWPORT } from '../../lib/motion';

export interface RoadmapItemProps {
  readonly entry: RoadmapEntry;
  readonly threshold: number;
  readonly lineProgress: MotionValue<number>;
  readonly isLast: boolean;
}

export function RoadmapItem({
  entry,
  threshold,
  lineProgress,
  isLast,
}: RoadmapItemProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const revealVariants = createScrollRevealVariants(prefersReducedMotion);
  const fillOpacity = useTransform(
    lineProgress,
    [Math.max(0, threshold - 0.04), threshold],
    [0, 1],
  );

  const isNext = entry.status === 'next';
  const isNow = entry.status === 'now';

  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      variants={revealVariants}
      className="relative grid grid-cols-12 gap-x-4 md:gap-x-6 pb-12 last:pb-0"
    >
      {!isLast && isNext && (
        <span
          aria-hidden="true"
          className="roadmap-spine-pos pointer-events-none absolute top-0 bottom-0 w-px border-l border-dashed border-fg-3"
        />
      )}

      <span
        aria-hidden="true"
        className="roadmap-spine-pos absolute top-2 -translate-x-1/2 z-10 h-2 w-2"
      >
        {isNow ? (
          <span className="status-dot block h-2 w-2 bg-accent" />
        ) : isNext ? (
          <span className="block h-2 w-2 border border-fg bg-bg" />
        ) : (
          <span className="relative block h-2 w-2 border border-fg-3 bg-bg">
            <motion.span
              style={{ opacity: prefersReducedMotion ? 1 : fillOpacity }}
              className="absolute inset-0 block bg-fg"
            />
          </span>
        )}
      </span>

      <div className="col-span-12 pl-8 md:pl-0 md:col-span-3 md:pr-6">
        <span className="font-mono-spec text-mono-label uppercase text-fg-2">
          {entry.phase}
        </span>
      </div>

      <div className="col-span-12 pl-8 md:col-start-4 md:col-span-7 md:pl-8 mt-2 md:mt-0">
        <h3 className="font-display font-bold uppercase text-h3 text-fg">
          {entry.title}
        </h3>
        <p className="mt-2 text-body text-fg-2 max-w-measure">
          {entry.body}
        </p>
      </div>
    </motion.li>
  );
}
