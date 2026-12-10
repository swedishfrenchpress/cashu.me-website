"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { Section } from "@/components/section";
import { REVEAL_DURATION_LG } from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { useBlurReveal } from "@/lib/use-blur-reveal";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * The uncomfortable part, said out loud: the mint holds the bitcoin, and here
 * is what that does and does not mean. The quiet section of the page. No
 * media, no diagram, one statement and one paragraph.
 *
 * The paragraph fills with ink as it is read. It is set once in the dim tone,
 * and an identical copy in full ink sits exactly on top of it, uncovered from
 * the top down as the paragraph rises through the reading zone, with a soft
 * edge so lines come up rather than switch on.
 *
 * How the uncovering works, and why: the ink copy lives in a clipping box the
 * same size as the paragraph (plus the height of the soft edge). The box
 * slides up by some amount and the copy inside it slides down by exactly the
 * same amount, so the text never moves; only the box's bottom edge does. That
 * makes the whole effect two transforms on two layers that are each drawn
 * once. Animating a mask or the colour of each word would repaint the text on
 * every scroll frame instead.
 *
 * Reduced motion: no second copy at all, the paragraph is simply in full ink.
 */

// The height of the soft edge where ink fades into the dim tone.
const SOFT_EDGE = "4rem";
const EDGE_MASK = `linear-gradient(to bottom, black calc(100% - ${SOFT_EDGE}), transparent 100%)`;

// A paragraph at statement size: between Subhead and Display 3, with enough
// leading to be read as running text. One-off, like the hero headline's cap.
const STATEMENT_TYPE =
  "font-display font-medium tracking-[-0.02em] text-[clamp(1.375rem,2.3vw,2.125rem)] leading-[1.32] text-pretty";

export function HonestPart() {
  const reduceMotion = useReducedMotion();
  const reveal = useBlurReveal();
  const { title, statement } = siteConfig.honestPart;
  const [catchLine, exitLine] = title;
  const text = statement.join(" ");

  const paragraphRef = useRef<HTMLDivElement>(null);
  // 0 when the paragraph's top reaches the reading zone (80% down the
  // viewport), 1 when its bottom has risen to the middle.
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.8", "end 0.5"],
  });
  const boxY = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);
  const inkY = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <Section
      id="honest-part"
      variant="editorial"
      hideHeader
      className="container-page px-6 pb-[var(--section-y-base)] lg:px-10"
    >
      <m.h2
        {...reveal(0, REVEAL_DURATION_LG)}
        className="motion-reveal type-display-2"
      >
        <span className="block text-foreground">{catchLine}</span>
        <span className="block text-foreground/45">{exitLine}</span>
      </m.h2>

      {/* The paragraph hangs off the right of the grid, under a statement
          that starts at the left: the editorial split, with nothing else in
          the section to compete with it. */}
      <div className="mt-12 grid grid-cols-12 gap-x-6 lg:mt-16 lg:gap-x-10">
        <div
          ref={paragraphRef}
          className="relative col-span-12 lg:col-span-8 lg:col-start-5"
        >
          {reduceMotion ? (
            <p className={`${STATEMENT_TYPE} text-foreground`}>{text}</p>
          ) : (
            <>
              {/* The real paragraph: in the page for everyone, in the dim
                  tone until the ink copy covers it. */}
              <p className={`${STATEMENT_TYPE} text-foreground/45`}>{text}</p>
              <m.div
                aria-hidden
                className="absolute inset-x-0 top-0 overflow-hidden will-change-transform"
                style={{
                  height: `calc(100% + ${SOFT_EDGE})`,
                  y: boxY,
                  maskImage: EDGE_MASK,
                  WebkitMaskImage: EDGE_MASK,
                }}
              >
                <m.div className="h-full will-change-transform" style={{ y: inkY }}>
                  <p className={`${STATEMENT_TYPE} text-foreground`}>{text}</p>
                </m.div>
              </m.div>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
