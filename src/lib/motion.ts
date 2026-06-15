import type { Transition, Variants } from "framer-motion";

/**
 * Goon Client uses a small, consistent set of easing curves and durations so
 * every surface in the product feels like it belongs to the same premium system.
 */
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  fast: 0.12,
  base: 0.18,
  slow: 0.25,
} as const;

export const transition = {
  fast: { duration: DURATION.fast, ease: easeOutQuart },
  base: { duration: DURATION.base, ease: easeOutQuart },
  slow: { duration: DURATION.slow, ease: easeOutExpo },
} satisfies Record<string, Transition>;

/** Fade + scale entrance used across panels, menus and dialogs. */
export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0, transition: transition.slow },
  exit: { opacity: 0, scale: 0.97, y: 6, transition: transition.fast },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.slow },
  exit: { opacity: 0, transition: transition.base },
};

export const staggerChildren: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.06 } },
};

export const listItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: transition.base },
};
