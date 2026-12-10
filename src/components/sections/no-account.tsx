"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { CustodyComparison } from "@/components/illustrations/custody-comparison";
import { Section } from "@/components/section";
import {
  easeOutCubic,
  REVEAL_DURATION_LG,
  REVEAL_DURATION_MD,
  REVEAL_SHARP,
  REVEAL_STAGGER,
} from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { m } from "framer-motion";

/**
 * The section straight after the hero. The hero closes on "not in an
 * account"; this is what that means. A centred statement, one paragraph, and
 * the mint-versus-custodian diagram, which used to be a card in the bento grid
 * and is the page's argument, so it gets the width of the page instead.
 *
 * Centred on purpose: it continues the hero's centred closing line, and the
 * section after it is a left-text, right-media pair, so the two never read as
 * the same layout twice in a row.
 */
export function NoAccount() {
  const reduceMotion = useReducedMotion();
  const { title, description } = siteConfig.noAccount;
  const [statement, counterpart] = title;

  // The shared blur reveal, staggered down the column.
  const reveal = (step: number, duration: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(8px)" },
    whileInView: { opacity: 1, y: 0, ...REVEAL_SHARP },
    viewport: { once: true, margin: "-100px" },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration, ease: easeOutCubic, delay: REVEAL_STAGGER * step },
  });

  return (
    <Section
      id="no-account"
      variant="editorial"
      hideHeader
      className="container-page px-6 pt-[var(--section-y-base)] lg:px-10"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Statement in ink, counterpart at 45%: the hero's two-tone device,
            one tier up. Each half is its own block so neither can wrap into
            the other. */}
        <m.h2
          {...reveal(0, REVEAL_DURATION_LG)}
          className="motion-reveal type-display-2"
        >
          <span className="block text-foreground">{statement}</span>
          <span className="block text-foreground/45">{counterpart}</span>
        </m.h2>

        <m.p
          {...reveal(1, REVEAL_DURATION_MD)}
          className="motion-reveal mt-8 max-w-[52ch] type-lead text-foreground/75"
        >
          {description}
        </m.p>

        {/* The diagram runs its own loop once it is in view; this only brings
            it in. No filter here: it holds frosted-glass chips, and a blur
            over backdrop blurs is the costly way to fade something.

            It was drawn at card size (640px, fixed pixel parts). Under a
            Display 2 statement that reads small on a wide screen, so from lg
            up the whole thing is zoomed, which scales its layout and its
            motion together; a browser without `zoom` just shows it at 1x. */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: REVEAL_DURATION_LG,
                  ease: easeOutCubic,
                  delay: REVEAL_STAGGER * 2,
                }
          }
          className="motion-reveal mt-14 flex w-full justify-center text-left sm:mt-20 lg:[zoom:1.2]"
        >
          <CustodyComparison />
        </m.div>
      </div>
    </Section>
  );
}
