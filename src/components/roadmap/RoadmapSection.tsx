import { memo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ROADMAP_ENTRIES, ROADMAP_LEAD } from '../../data/roadmap';
import { CrosshairMarks } from '../effects/CrosshairMarks';
import { LineReveal } from '../effects/LineReveal';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { RoadmapLegend } from './RoadmapLegend';
import { RoadmapTimeline } from './RoadmapTimeline';

const MARQUEE_PHRASE = 'SHIPPED / NOW / NEXT';
const MARQUEE_REPEATS = [0, 1, 2, 3] as const;

export const RoadmapSection = memo(function RoadmapSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative pt-12 pb-24 lg:pt-16 lg:pb-40 overflow-x-clip"
    >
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
      </Container>

      <div aria-hidden="true" className="w-full overflow-hidden py-6 select-none">
        {prefersReducedMotion ? (
          <Container>
            <div className="font-display font-extrabold uppercase text-roadmap-bg text-stroke-fg3 whitespace-nowrap">
              {MARQUEE_PHRASE}
            </div>
          </Container>
        ) : (
          <div className="roadmap-marquee-track font-display font-extrabold uppercase text-roadmap-bg text-stroke-fg3 whitespace-nowrap will-change-transform">
            {MARQUEE_REPEATS.map((idx) => (
              <span key={`a-${idx}`} className="pr-12">
                {MARQUEE_PHRASE}
              </span>
            ))}
            {MARQUEE_REPEATS.map((idx) => (
              <span key={`b-${idx}`} className="pr-12">
                {MARQUEE_PHRASE}
              </span>
            ))}
          </div>
        )}
      </div>

      <Container className="relative">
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
