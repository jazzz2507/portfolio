import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import portraitJpg from '../../assets/portrait.jpg';
import portraitWebp from '../../assets/portrait.webp';
import { CrosshairMarks } from '../effects/CrosshairMarks';

export interface PortraitProps {
  readonly scrollProgress?: MotionValue<number>;
  readonly className?: string;
}

export function Portrait({ scrollProgress, className = '' }: PortraitProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const fallbackProgress = useMotionValue(0);
  const parallaxY = useTransform(
    scrollProgress ?? fallbackProgress,
    [0, 1],
    [0, -24],
  );

  return (
    <motion.figure
      tabIndex={0}
      style={!prefersReducedMotion && scrollProgress ? { y: parallaxY } : undefined}
      className={`portrait-frame group relative will-change-transform ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="hidden lg:block absolute top-0 -left-12 w-12 h-px bg-accent pointer-events-none"
      />
      <div className="relative aspect-portrait w-full border border-rule rounded-none bg-surface">
        <CrosshairMarks variant="rule" />
        <div className="h-full w-full overflow-hidden">
          <picture>
            <source srcSet={portraitWebp} type="image/webp" />
            <img
              src={portraitJpg}
              alt="Portrait of Jashwanth S"
              width={512}
              height={640}
              decoding="async"
              loading="eager"
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              className="portrait-img block h-full w-full"
            />
          </picture>
        </div>
      </div>
      <div aria-hidden="true" className="mt-3 h-px w-8 bg-accent" />
      <figcaption className="mt-2 font-mono-spec text-mono-label uppercase text-fg-2">
        FIG. 01 — JASHWANTH S, CHENNAI
      </figcaption>
    </motion.figure>
  );
}
