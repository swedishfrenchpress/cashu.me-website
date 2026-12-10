"use client";

import {
  easeOutCubic,
  REVEAL_SHARP,
  REVEAL_STAGGER,
} from "@/lib/animation";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * The shared blur reveal for content that enters as it scrolls into view:
 * fade, rise and sharpen, once. Call the returned function per element and
 * spread the result onto an `m.*` component; `step` staggers elements down a
 * group and `duration` is one of the REVEAL_DURATION presets.
 *
 * The element also needs the `motion-reveal` class, which keeps it readable
 * before Motion attaches and under reduced motion.
 */
export function useBlurReveal() {
  const reduceMotion = useReducedMotion();
  return (step: number, duration: number) => ({
    initial: reduceMotion
      ? (false as const)
      : { opacity: 0, y: 16, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, ...REVEAL_SHARP },
    viewport: { once: true, margin: "-100px" },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration, ease: easeOutCubic, delay: REVEAL_STAGGER * step },
  });
}
