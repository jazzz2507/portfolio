import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { ProjectItem } from '../../data/content';
import { ScrollTargetBridge } from '../effects/ScrollTargetBridge';
import { ProjectPanel } from './ProjectPanel';

interface StickyCardProps {
  readonly project: ProjectItem;
  readonly index: number;
  readonly cardRef: RefObject<HTMLDivElement>;
  readonly nextTriggerRef: RefObject<HTMLDivElement> | null;
  readonly mounted: boolean;
}

const Z_LAYER_CLASSES = ['z-0', 'z-10', 'z-20', 'z-30'] as const;

function StickyCard({
  project,
  index,
  cardRef,
  nextTriggerRef,
  mounted,
}: StickyCardProps) {
  const progress = useMotionValue(0);
  const scale = useTransform(progress, [0, 1], [1, 0.96]);
  const opacity = useTransform(progress, [0, 1], [1, 0.5]);
  const zClass = Z_LAYER_CLASSES[index] ?? 'z-30';

  return (
    <div
      ref={cardRef}
      className={`${
        nextTriggerRef ? 'min-h-screen sticky top-12' : 'relative'
      } ${zClass} bg-bg border-t border-rule`}
    >
      {mounted && nextTriggerRef && (
        <ScrollTargetBridge
          targetRef={nextTriggerRef}
          offset={['start end', 'start 48px']}
          progress={progress}
        />
      )}
      <motion.div
        style={nextTriggerRef ? { scale, opacity } : undefined}
        className="origin-top will-change-transform"
      >
        <ProjectPanel project={project} isPinned />
      </motion.div>
    </div>
  );
}

export interface PinnedProjectStackProps {
  readonly projects: readonly ProjectItem[];
}

export function PinnedProjectStack({ projects }: PinnedProjectStackProps) {
  const [mounted, setMounted] = useState(false);
  const ref0 = useRef<HTMLDivElement | null>(null);
  const ref1 = useRef<HTMLDivElement | null>(null);
  const ref2 = useRef<HTMLDivElement | null>(null);
  const ref3 = useRef<HTMLDivElement | null>(null);
  const slotRefs = [ref0, ref1, ref2, ref3];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative border-b border-rule">
      {projects.map((project, index) => {
        const nextRef = index < projects.length - 1 ? slotRefs[index + 1] : null;
        return (
          <StickyCard
            key={project.index}
            project={project}
            index={index}
            cardRef={slotRefs[index]}
            nextTriggerRef={nextRef}
            mounted={mounted}
          />
        );
      })}
    </div>
  );
}
