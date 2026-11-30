import type { Transition, Variants } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const editorialTransition: Transition = {
  duration: 0.48,
  ease: EDITORIAL_EASE,
};

export const fastTransition: Transition = {
  duration: 0.2,
  ease: EDITORIAL_EASE,
};

export const viewportConfig = {
  once: true,
  amount: 0.15 as const,
};

/* ==========================================================================
   Core Reusable Motion Foundation Variants
   ========================================================================== */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      ease: EDITORIAL_EASE,
    },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const textReveal: Variants = {
  hidden: { opacity: 0, y: '28%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.6,
      ease: EDITORIAL_EASE,
    },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.68,
      ease: EDITORIAL_EASE,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: EDITORIAL_EASE,
    },
  },
};

export const clipReveal: Variants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(10% 0% 0% 0%)',
    y: 14,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    y: 0,
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE,
    },
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, clipPath: 'inset(0% 0% 4% 0%)', y: 12 },
  animate: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    y: 0,
    transition: {
      duration: 0.44,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'inset(4% 0% 0% 0%)',
    y: -10,
    transition: {
      duration: 0.24,
      ease: EDITORIAL_EASE,
    },
  },
};

export const motionVariants = {
  'fade-up': fadeUp,
  'fade-in': fadeIn,
  'stagger-container': staggerContainer,
  'text-reveal': textReveal,
  'image-reveal': imageReveal,
  'scale-in': scaleIn,
  'clip-reveal': clipReveal,
  'page-transition': pageTransition,
} as const;

export type MotionPresetName = keyof typeof motionVariants;

/* ==========================================================================
   Modal, Drawer & Compatibility Aliases
   ========================================================================== */

export const sectionTransitionVariants = pageTransition;
export const fadeUpItem = fadeUp;
export const revealUp = fadeUp;

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.34,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: {
      duration: 0.2,
      ease: EDITORIAL_EASE,
    },
  },
};

export const mobileDrawerVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.18,
      ease: EDITORIAL_EASE,
    },
  },
};
