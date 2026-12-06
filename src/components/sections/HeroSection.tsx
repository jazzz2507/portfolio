import { memo, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { CONTACT, IDENTITY } from '../../data/content';
import { useSmoothScroll } from '../../hooks/useLenis';
import { createHeroItemVariants } from '../../lib/motion';
import { BlueprintGrid } from '../effects/BlueprintGrid';
import { CrosshairMarks } from '../effects/CrosshairMarks';
import { ScrollTargetBridge } from '../effects/ScrollTargetBridge';
import { SplitHeadline } from '../effects/SplitHeadline';
import { Container } from '../ui/Container';
import { EditorialLink } from '../ui/EditorialLink';
import { Portrait } from '../ui/Portrait';
import { TelemetryStrip } from './TelemetryStrip';

export const HeroSection = memo(function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const itemVariants = createHeroItemVariants(prefersReducedMotion);
  const heroProgress = useMotionValue(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-12 pb-24 lg:pt-16 lg:pb-40"
    >
      <BlueprintGrid />

      {mounted && !prefersReducedMotion && (
        <ScrollTargetBridge
          targetRef={heroRef}
          offset={['start start', 'end start']}
          progress={heroProgress}
        />
      )}

      <Container className="relative">
        <div className="relative">
          <CrosshairMarks variant="rule" />
          <SplitHeadline
            fullName={IDENTITY.fullName}
            scrollProgress={heroProgress}
            headingId="hero-heading"
          />
        </div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
        >
          <TelemetryStrip />
        </motion.div>

        <div className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6 items-start">
          <div className="col-span-12 md:col-span-7">
            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="text-lead text-fg max-w-measure mb-4"
            >
              {IDENTITY.headline} {IDENTITY.positioning}
            </motion.p>

            <motion.p
              custom={3}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="font-mono-spec mono-numerals text-mono-sm text-fg-2 mb-8"
            >
              {IDENTITY.subline}
            </motion.p>

            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono-spec text-mono-label uppercase"
            >
              <EditorialLink
                href="#work"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo('#work');
                }}
              >
                SCROLL TO WORK ↓
              </EditorialLink>
              <EditorialLink href={`mailto:${CONTACT.email}`}>
                EMAIL ↗
              </EditorialLink>
            </motion.div>
          </div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="col-span-12 max-w-portrait-sm md:col-start-9 md:col-span-4 md:max-w-portrait-md lg:max-w-portrait-lg w-full"
          >
            <Portrait scrollProgress={heroProgress} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
});
