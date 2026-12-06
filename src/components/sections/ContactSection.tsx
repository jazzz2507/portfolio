import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../../data/content';
import { useCopy } from '../../hooks/useCopy';
import { useMagnetic } from '../../hooks/useMagnetic';
import { createScrollRevealVariants, SCROLL_VIEWPORT } from '../../lib/motion';
import { LineReveal } from '../effects/LineReveal';
import { Container } from '../ui/Container';
import { EditorialLink } from '../ui/EditorialLink';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';

interface MagneticProfileRowProps {
  readonly label: string;
  readonly displayValue: string;
  readonly href: string;
  readonly icon: 'github' | 'linkedin';
}

function MagneticProfileRow({
  label,
  displayValue,
  href,
  icon,
}: MagneticProfileRowProps) {
  const magnetic = useMagnetic<HTMLDivElement>(6);

  return (
    <div className="border-b border-rule py-4 flex flex-wrap items-center justify-between gap-4">
      <span className="inline-flex items-center gap-2 font-mono-spec text-mono-label uppercase text-fg">
        <Icon name={icon} className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </span>
      <motion.div
        ref={magnetic.ref}
        style={magnetic.style}
        {...magnetic.handlers}
        className="max-w-full"
      >
        <EditorialLink
          href={href}
          external
          arrow="up-right"
          className="font-mono-spec text-mono-sm break-words max-w-full"
        >
          {displayValue}
        </EditorialLink>
      </motion.div>
    </div>
  );
}

export const ContactSection = memo(function ContactSection() {
  const { status, announcement, copy } = useCopy();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const revealVariants = createScrollRevealVariants(prefersReducedMotion);
  const emailMagnetic = useMagnetic<HTMLButtonElement>(6);

  const visualActionLabel =
    status === 'copied'
      ? 'COPIED'
      : status === 'failed'
        ? 'COPY FAILED'
        : 'COPY EMAIL';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="min-h-screen flex flex-col justify-center py-24 lg:py-40"
    >
      <Container>
        <SectionHeader
          index="05"
          label="CONTACT"
          title="Contact"
          headingId="contact-heading"
        />

        <div className="mb-12">
          <LineReveal
            as="p"
            lines={[CONTACT.statement.toUpperCase()]}
            className="font-display font-extrabold uppercase text-contact text-fg"
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={revealVariants}
          className="grid grid-cols-12 gap-x-4 md:gap-x-6"
        >
          <div className="col-span-12 md:col-start-4 md:col-span-9">
            <div className="border-t border-b border-rule py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  ref={emailMagnetic.ref}
                  style={emailMagnetic.style}
                  {...emailMagnetic.handlers}
                  type="button"
                  onClick={() => void copy(CONTACT.email)}
                  className="group flex flex-1 flex-wrap items-center justify-between gap-4 text-left min-h-6 py-1 transition-colors duration-150 ease-out"
                >
                  <span className="inline-flex items-center gap-3 font-mono-spec text-mono-lg text-fg break-all">
                    <Icon name="mail" className="h-4 w-4 shrink-0 text-fg" />
                    <span>{CONTACT.email}</span>
                  </span>
                  <span className="font-mono-spec text-mono-label uppercase text-fg">
                    {visualActionLabel}
                  </span>
                </motion.button>
                <span role="status" aria-live="polite" className="visually-hidden">
                  {announcement}
                </span>
              </div>
            </div>

            <div>
              {CONTACT.profiles.map((profile) => (
                <MagneticProfileRow
                  key={profile.href}
                  label={profile.label}
                  displayValue={profile.displayValue}
                  href={profile.href}
                  icon={profile.icon}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
});
