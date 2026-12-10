"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { CloudField } from "@/components/sky/cloud-field";
import { AppStoreBadge } from "@/components/ui/app-store-badge";
import { BrowserBadge } from "@/components/ui/browser-badge";
import { GooglePlayBadge } from "@/components/ui/google-play-badge";
import {
  easeOutCubic,
  easeOutQuart,
  REVEAL_DURATION_LG,
  REVEAL_DURATION_MD,
  REVEAL_DURATION_SM,
  REVEAL_STAGGER,
} from "@/lib/animation";
import { SECTION_CLOUDS } from "@/lib/clouds";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { m, useMotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { HeroTokenRows } from "./hero-token-rows";

/**
 * The hero is a scroll stage.
 *
 * A tall track holds a sticky, viewport-high frame. Scrolling the track drives
 * one progress value (0 at the top of the page, 1 when the frame is about to
 * release), and everything in the frame is a pure function of that value:
 *
 *   0.00 to 0.20  the headline, lead and install badges lift away
 *   0.00 to 0.50  the hand rises from its peek at the fold to centre stage
 *   0.10 to 0.40  the token text arrives behind it, and keeps travelling
 *   0.62 to 0.80  the closing two-tone line lands under the hand
 *
 * The first screen carries the whole pitch on its own (what it is, one line
 * of why, three ways to install); the scroll is the payoff, not a gate.
 *
 * Reduced motion gets no pinning and no scroll link: the headline sits in
 * normal flow and the frame below it shows the finished composition.
 */

// The track's length. 260svh leaves 160svh of scroll for the timeline above.
const TRACK_HEIGHT = "260svh";

const STAGE_VARS = {
  // The photo's width: as tall as the frame allows, capped by the viewport.
  "--hand-w": "min(67svh, 94vw)",
  // How much of the photo is still visible at rest, once its bottom has
  // dissolved (see HAND_MASK).
  "--hand-h": "calc(var(--hand-w) * 0.99)",
  // Where the hand comes to rest. On a wide screen that is just under the
  // nav; on a tall narrow one the hand and its closing line are centred as a
  // group instead of hugging the top.
  "--hand-top": "max(13svh, calc(50svh - var(--hand-h) * 0.5 - 6svh))",
} as CSSProperties;

// Directly under the hand, but never lower than the frame's bottom margin
// (2em is the line's own two rows of type).
const CLOSING_TOP =
  "min(calc(var(--hand-top) + var(--hand-h) + 1.5svh), calc(100svh - max(4svh, 2rem) - 2em))";

// Dissolve the photo into the sky on two edges at once: the bottom fade melts
// the forearm before the closing line, and the right fade removes the hard
// vertical line where the source render was clipped at its right frame edge
// (the forearm reaches x=100% only in the bottom ~10%; the phone and fingers
// stay left of ~76%, so they're untouched). Two alpha-gradient layers combined
// with `intersect`: a pixel is shown only where BOTH keep it.
const HAND_MASK = {
  maskImage:
    "linear-gradient(to bottom, black 0%, black 66%, transparent 94%), linear-gradient(to right, black 0%, black 80%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, black 0%, black 66%, transparent 94%), linear-gradient(to right, black 0%, black 80%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as CSSProperties;

const HAND_ALT =
  "A hand holding a phone showing the cashu.me wallet balance and recent activity";
// The photo is --hand-w wide; `vh` because `svh` is not safe in `sizes`.
const HAND_SIZES = "min(67vh, 94vw)";

// Where every blur-reveal entrance ends. The filter is removed outright once
// the animation finishes: left at `blur(0px)` it looks identical but keeps a
// filter surface alive for the life of the page, and one of the elements that
// had it is the hand photo, which then moves on every scroll frame.
const SHARP = {
  filter: "blur(0px)",
  transitionEnd: { filter: "none" },
};

/** The first screen: what it is, one line of why, three ways to install. */
function HeroIntro() {
  const reduceMotion = useReducedMotion();
  const reveal = (step: number, duration: number) =>
    reduceMotion
      ? { duration: 0 }
      : { duration, ease: easeOutCubic, delay: REVEAL_STAGGER * step };

  return (
    <div className="container-page px-6 text-center lg:px-10">
      {/* Opacity stays at 1 throughout: this is the LCP candidate, and an
          opacity-0 initial state would keep it unpainted (and CWV-invisible)
          until the delayed fade resolves. Blur still reads as a reveal
          without gating the first paint.

          Display 2, uppercase, with one addition: the size is also capped by
          the viewport's height, so the headline can never push the lead and
          the install badges off a short first screen. */}
      <m.h1
        initial={reduceMotion ? false : { filter: "blur(10px)" }}
        animate={SHARP}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: REVEAL_DURATION_LG, ease: easeOutQuart }
        }
        className="motion-reveal type-display-2 uppercase tracking-[-0.015em] text-foreground"
        style={{ fontSize: "clamp(2.5rem, min(6.2vw, 11svh), 6.25rem)" }}
      >
        {siteConfig.description}
      </m.h1>
      <m.p
        initial={reduceMotion ? false : { y: 16, filter: "blur(8px)" }}
        animate={{ y: 0, ...SHARP }}
        transition={reveal(1, REVEAL_DURATION_MD)}
        className="motion-reveal mx-auto mt-5 max-w-[62ch] type-lead text-foreground/75"
      >
        {siteConfig.hero.lead}
      </m.p>
      <m.div
        initial={reduceMotion ? false : { y: 16, filter: "blur(8px)" }}
        animate={{ y: 0, ...SHARP }}
        transition={reveal(2, REVEAL_DURATION_SM)}
        className="motion-reveal mx-auto mt-8 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4"
      >
        <AppStoreBadge
          href={siteConfig.links.testflight}
          className="w-full justify-center sm:w-auto"
        />
        <GooglePlayBadge className="w-full justify-center sm:w-auto" />
        <BrowserBadge
          href={siteConfig.links.wallet}
          className="w-full justify-center sm:w-auto"
        />
      </m.div>
    </div>
  );
}

/** The hero device: a hand holding the wallet, not an abstracted screenshot. */
function HeroHand() {
  const reduceMotion = useReducedMotion();
  return (
    <m.div
      initial={reduceMotion ? false : { y: 24, filter: "blur(8px)" }}
      animate={{ y: 0, ...SHARP }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: REVEAL_DURATION_LG,
              ease: easeOutCubic,
              delay: REVEAL_STAGGER * 3,
            }
      }
      className="motion-reveal relative w-[var(--hand-w)]"
    >
      {/* Theme-swapped pair. Both variants are `priority` (eager + preload)
          so the browser discovers the image at HTML-parse time instead of
          after the client JS parses. next/image's docs steer theme pairs
          toward lazy to load only one variant, but the two are near-identical
          in weight and the manual `data-theme` override (a white vs.
          pure-black phone screen) must stay authoritative, so preloading the
          hidden variant is the right trade for a correct, fast hero. The
          `dark:hidden`/`hidden dark:block` pair still paints only the active
          theme. */}
      <Image
        src="/images/hand-wallet-light-v3.png"
        alt={HAND_ALT}
        width={1530}
        height={1612}
        priority
        fetchPriority="high"
        sizes={HAND_SIZES}
        className="h-auto w-full select-none dark:hidden"
        style={HAND_MASK}
        draggable={false}
      />
      <Image
        src="/images/hand-wallet-dark-v3.png"
        alt={HAND_ALT}
        width={1530}
        height={1612}
        priority
        fetchPriority="high"
        sizes={HAND_SIZES}
        className="hidden h-auto w-full select-none dark:block"
        style={HAND_MASK}
        draggable={false}
      />
    </m.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  // Under reduced motion nothing follows the scroll: every value below reads
  // a progress that is simply held at the end of the timeline.
  const settled = useMotionValue(1);
  const progress = reduceMotion ? settled : scrollYProgress;

  const introOpacity = useTransform(progress, [0, 0.2], [1, 0]);
  const introY = useTransform(progress, [0, 0.2], [0, -56]);
  const introEvents = useTransform(progress, (v) => (v > 0.08 ? "none" : "auto"));
  // Once it has faded, take the intro out of rendering altogether. Its three
  // install badges each carry a backdrop blur, which is too costly to leave
  // composited under an invisible parent, and invisible links should not stay
  // reachable by keyboard either.
  const introVisibility = useTransform(progress, (v) =>
    v >= 0.2 ? "hidden" : "visible",
  );
  const handRise = useTransform(progress, [0, 0.5], ["50svh", "0svh"], {
    ease: easeOutCubic,
  });
  const closingOpacity = useTransform(progress, [0.62, 0.8], [0, 1]);
  const closingY = useTransform(progress, [0.62, 0.8], [28, 0], {
    ease: easeOutCubic,
  });

  const [statement, consequence] = siteConfig.hero.closing;

  return (
    <section
      ref={trackRef}
      id="hero"
      className="relative w-full"
      style={{
        height: reduceMotion ? undefined : TRACK_HEIGHT,
        // The nav pill sits in flow above the hero. Pull the track up by the
        // pill's height so the sticky frame starts at the very top of the
        // page and the pill floats over it.
        marginTop: "calc(var(--header-height) * -1)",
        ...STAGE_VARS,
      }}
    >
      {reduceMotion && (
        <div className="relative z-10 pt-[18svh]">
          <HeroIntro />
        </div>
      )}

      <div
        className={cn(
          "h-[100svh] w-full overflow-hidden",
          reduceMotion ? "relative" : "sticky top-0",
        )}
      >
        <CloudField section={SECTION_CLOUDS.hero} />

        {/* Sun-through-cloud haze that lifts the hand off the sky. Drawn as a
            radial gradient, not a blurred disc: a large blur filter is re-run
            by the compositor on every frame anything in the stage moves, and
            a gradient that falls off the same way costs nothing extra. Stops
            follow a 32svh disc under a wide blur. It is exactly as tall as
            the frame, so it reaches zero at the frame's edge: any wider and
            the frame's clip would cut it, leaving a faint line across the
            night sky where the stage hands over to the next section. */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 size-[100svh] -translate-x-1/2 -translate-y-1/2 [--haze:1] dark:[--haze:0.22]"
          style={{
            backgroundImage:
              "radial-gradient(closest-side, rgb(255 255 255 / calc(var(--haze) * 0.4)) 0%, rgb(255 255 255 / calc(var(--haze) * 0.36)) 35%, rgb(255 255 255 / calc(var(--haze) * 0.22)) 55%, rgb(255 255 255 / calc(var(--haze) * 0.1)) 72%, rgb(255 255 255 / calc(var(--haze) * 0.025)) 88%, transparent 100%)",
          }}
        />

        <HeroTokenRows progress={progress} />

        {!reduceMotion && (
          <m.div
            className="absolute inset-x-0 top-[15svh] z-30"
            style={{
              opacity: introOpacity,
              y: introY,
              pointerEvents: introEvents,
              visibility: introVisibility,
            }}
          >
            <HeroIntro />
          </m.div>
        )}

        <div className="absolute inset-x-0 top-[var(--hand-top)] z-10 flex justify-center">
          {/* The photo is a large image under a two-layer mask, moved every
              scroll frame. On its own layer it is drawn once and then only
              repositioned; the layer is the photo's size, not the frame's,
              because the full-width centring wrapper stays outside it. */}
          <m.div className="will-change-transform" style={{ y: handRise }}>
            <HeroHand />
          </m.div>
        </div>

        <m.p
          className="pointer-events-none absolute inset-x-0 z-30 px-6 text-center type-display-3"
          style={{ top: CLOSING_TOP, opacity: closingOpacity, y: closingY }}
        >
          <span className="block text-foreground">{statement}</span>
          <span className="block text-foreground/45">{consequence}</span>
        </m.p>
      </div>
    </section>
  );
}
