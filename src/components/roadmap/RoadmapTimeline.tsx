import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';
import type { RoadmapEntry } from '../../data/roadmap';
import { ScrollTargetBridge } from '../effects/ScrollTargetBridge';
import { RoadmapItem } from './RoadmapItem';

export interface RoadmapTimelineProps {
  readonly entries: readonly RoadmapEntry[];
}

export function RoadmapTimeline({ entries }: RoadmapTimelineProps) {
  const solidTrackRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const lineProgress = useMotionValue(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    setMounted(true);
    if (prefersReducedMotion) {
      lineProgress.set(1);
    }
  }, [prefersReducedMotion, lineProgress]);

  const solidEntries = entries.filter((entry) => entry.status !== 'next');
  const nextEntries = entries.filter((entry) => entry.status === 'next');
  const solidCount = Math.max(1, solidEntries.length);

  return (
    <div className="relative mt-12">
      <div ref={solidTrackRef} className="relative">
        {mounted && !prefersReducedMotion && (
          <ScrollTargetBridge
            targetRef={solidTrackRef}
            offset={['start 75%', 'end 65%']}
            progress={lineProgress}
          />
        )}

        <span
          aria-hidden="true"
          className="roadmap-spine-pos pointer-events-none absolute top-2 bottom-0 w-px bg-fg-3"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: prefersReducedMotion ? 1 : lineProgress }}
          className="roadmap-spine-pos pointer-events-none absolute top-2 bottom-0 w-px origin-top bg-fg will-change-transform"
        />

        <ol className="list-none p-0 m-0">
          {solidEntries.map((entry, index) => (
            <RoadmapItem
              key={`${entry.phase}-${entry.title}`}
              entry={entry}
              threshold={index / solidCount}
              lineProgress={lineProgress}
              isLast={false}
            />
          ))}
        </ol>
      </div>

      {nextEntries.length > 0 && (
        <ol className="list-none p-0 m-0">
          {nextEntries.map((entry, index) => (
            <RoadmapItem
              key={`${entry.phase}-${entry.title}`}
              entry={entry}
              threshold={1}
              lineProgress={lineProgress}
              isLast={index === nextEntries.length - 1}
            />
          ))}
        </ol>
      )}
    </div>
  );
}
