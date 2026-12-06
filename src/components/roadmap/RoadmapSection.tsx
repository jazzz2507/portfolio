import { memo, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ROADMAP_ENTRIES, ROADMAP_LEAD } from '../../data/roadmap';
import { CrosshairMarks } from '../effects/CrosshairMarks';
import { LineReveal } from '../effects/LineReveal';
import { ScrollTargetBridge } from '../effects/ScrollTargetBridge';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { RoadmapLegend } from './RoadmapLegend';
import { RoadmapTimeline } from './RoadmapTimeline';

export const RoadmapSection = memo(function RoadmapSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const progress = useMotionValue(0);
  const scrubX = useTransform(progress, [0, 1], [0, -64]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative py-24 lg:py-40 overflow-x-clip"
    >
      {mounted && !prefersReducedMotion && (
        <ScrollTargetBridge
          targetRef={sectionRef}
          offset={['start end', 'end start']}
          progress={progress}
        />
      )}

      <Container className="relative">
        <div className="relative">
          <CrosshairMarks variant="rule" />
          <SectionHeader
            index="03"
            label="ROADMAP"
            title="Roadmap"
            headingId="roadmap-heading"
          />
        </div>

        <div aria-hidden="true" className="overflow-hidden py-4 select-none">
          <motion.div
            style={prefersReducedMotion ? undefined : { x: scrubX }}
            className="font-display font-extrabold uppercase text-roadmap-bg text-stroke-fg3 whitespace-nowrap will-change-transform"
          >
            ROADMAP // TELEMETRY
          </motion.div>
        </div>

        <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 pb-8 border-b border-rule">
          <div className="col-span-12 md:col-start-4 md:col-span-8">
            <LineReveal
              as="p"
              lines={[ROADMAP_LEAD]}
              className="text-lead text-fg mb-6"
            />
            <RoadmapLegend />
          </div>
        </div>

        <RoadmapTimeline entries={ROADMAP_ENTRIES} />
      </Container>
    </section>
  );
});
