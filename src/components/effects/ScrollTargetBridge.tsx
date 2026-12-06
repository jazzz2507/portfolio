import { type RefObject } from 'react';
import {
  useMotionValueEvent,
  useScroll,
  type MotionValue,
} from 'framer-motion';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

export interface ScrollTargetBridgeProps {
  readonly targetRef: RefObject<HTMLElement>;
  readonly offset: ScrollOffset;
  readonly progress: MotionValue<number>;
}

export function ScrollTargetBridge({
  targetRef,
  offset,
  progress,
}: ScrollTargetBridgeProps) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    progress.set(latest);
  });

  return null;
}
