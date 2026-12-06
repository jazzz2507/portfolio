import { memo, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROJECTS, WORK_INTRO } from '../../data/content';
import { createScrollRevealVariants, SCROLL_VIEWPORT } from '../../lib/motion';
import { BlueprintGrid } from '../effects/BlueprintGrid';
import { CrosshairMarks } from '../effects/CrosshairMarks';
import { ScrubbedParagraph } from '../effects/ScrubbedParagraph';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { PinnedProjectStack } from '../work/PinnedProjectStack';
import { ProjectPanel } from '../work/ProjectPanel';

export const WorkSection = memo(function WorkSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const revealVariants = createScrollRevealVariants(prefersReducedMotion);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : false,
  );

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const useStickyDesktop = isDesktop && !prefersReducedMotion;

  return (
    <section id="work" aria-labelledby="work-heading" className="relative pt-24 pb-12 lg:pt-40 lg:pb-16">
      <BlueprintGrid />

      <Container className="relative">
        <div className="relative">
          <CrosshairMarks variant="rule" />
          <SectionHeader
            index="02"
            label="SELECTED WORK"
            title="Selected Work"
            headingId="work-heading"
          />
        </div>

        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 pb-12 md:pb-16">
          <div className="col-span-12 md:col-start-4 md:col-span-8">
            <ScrubbedParagraph
              text={WORK_INTRO}
              className="text-lead max-w-measure"
            />
          </div>
        </div>

        {useStickyDesktop ? (
          <PinnedProjectStack projects={PROJECTS} />
        ) : (
          <div className="border-b border-rule">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.index}
                initial="hidden"
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                variants={revealVariants}
              >
                <ProjectPanel project={project} />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
});
