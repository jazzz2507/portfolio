import type { Variants } from 'framer-motion';

export const HERO_SPRING = {
  type: 'spring' as const,
  stiffness: 120,
  damping: 22,
  mass: 1,
};

export const MAGNETIC_SPRING = {
  stiffness: 240,
  damping: 24,
  mass: 0.6,
};

export const HERO_STAGGER_DELAY = 0.055;

export const SCROLL_VIEWPORT = {
  once: true,
  margin: '-10%',
} as const;

export function createHeroItemVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 0 },
      visible: (index: number) => ({
        opacity: 1,
        transition: { duration: 0.18, delay: index * 0.04 },
      }),
    };
  }

  return {
    hidden: { opacity: 0, y: 12 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        ...HERO_SPRING,
        delay: index * HERO_STAGGER_DELAY,
      },
    }),
  };
}

export function createScrollRevealVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.2 },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: HERO_SPRING,
    },
  };
}
