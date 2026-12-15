import type { Variants } from "framer-motion";

export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const clipRevealDiagonal: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
    scale: 1.06,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
    scale: 1,
    transition: {
      duration: 0.9,
      delay,
      ease: CINEMATIC_EASE,
    },
  }),
};

export const pageTransitionVariant: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.36, ease: CINEMATIC_EASE },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};
