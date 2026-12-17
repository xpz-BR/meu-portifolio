import type { Transition, Variants } from 'framer-motion';

export const EASE_EDITORIAL: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const transitionFast: Transition = {
  duration: 0.3,
  ease: EASE_EDITORIAL,
};

export const transitionBase: Transition = {
  duration: 0.65,
  ease: EASE_EDITORIAL,
};

export const springTactile: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 32,
  mass: 0.8,
};

export const viewportConfig = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionBase,
  },
};

export const editorialMaskVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    clipPath: 'inset(0 0 100% 0)',
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: 0.75,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};
