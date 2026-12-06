import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { HERO_SPRING } from '../../lib/motion';

export interface LineRevealProps {
  readonly lines: readonly string[];
  readonly as?: 'h2' | 'p';
  readonly id?: string;
  readonly className?: string;
}

export function LineReveal({
  lines,
  as = 'p',
  id,
  className = '',
}: LineRevealProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const Tag = as;

  return (
    <Tag ref={containerRef} id={id} className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '105%' }}
            animate={
              isInView
                ? prefersReducedMotion
                  ? { opacity: 1 }
                  : { y: '0%' }
                : undefined
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.2, delay: index * 0.05 }
                : { ...HERO_SPRING, delay: index * 0.07 }
            }
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
