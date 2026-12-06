import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { HERO_SPRING } from '../../lib/motion';

export interface SplitHeadlineProps {
  readonly fullName: string;
  readonly scrollProgress: MotionValue<number>;
  readonly headingId: string;
}

export function SplitHeadline({
  fullName,
  scrollProgress,
  headingId,
}: SplitHeadlineProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const parallaxY = useTransform(scrollProgress, [0, 1], [0, -40]);
  const tightenedTracking = useTransform(
    scrollProgress,
    [0, 1],
    ['-0.035em', '-0.055em'],
  );

  const upperName = fullName.toUpperCase();
  const letters = upperName.split('');

  return (
    <motion.h1
      id={headingId}
      aria-label={upperName}
      style={
        prefersReducedMotion
          ? undefined
          : { y: parallaxY, letterSpacing: tightenedTracking }
      }
      className="font-display font-extrabold uppercase text-hero-mobile md:text-hero text-fg will-change-transform"
    >
      <span aria-hidden="true" className="inline-block whitespace-nowrap">
        {letters.map((char, index) => (
          <span key={`ch-${index}`} className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: '0%' }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.2, delay: index * 0.015 }
                  : { ...HERO_SPRING, delay: index * 0.025 }
              }
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.h1>
  );
}
