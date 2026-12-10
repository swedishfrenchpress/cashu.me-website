"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { Section } from "@/components/section";
import { Haze } from "@/components/sky/haze";
import {
  easeOutCubic,
  REVEAL_DURATION_LG,
  REVEAL_STAGGER,
} from "@/lib/animation";
import { siteConfig, type Way } from "@/lib/config";
import { useBlurReveal } from "@/lib/use-blur-reveal";
import { cn } from "@/lib/utils";
import { m, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";

/**
 * The other ways ecash moves, after tap to pay: pasted into a message, or
 * sent to an address you hand out. A two-tone statement, then the ways as a
 * list on the left with the matching screen on the right.
 *
 * The list tours itself: each way holds for a few seconds while a hairline
 * fills along its top rule, then the next takes over. The tour pauses while
 * the pointer or keyboard focus is on the list, runs only while the section
 * is on screen, and stops for good the moment someone picks a way themselves.
 * Under reduced motion it never starts; the list is just a list you can press.
 *
 * Both ways keep their paragraph visible the whole time. Only emphasis moves,
 * so nothing changes height and nothing below shifts.
 */

// How long a way holds before the tour moves on.
const DWELL = "6s";

/** One way's screen. Both stay mounted and cross-fade, so a swap never waits
    on an image. */
function WayMedia({ way, active }: { way: Way; active: boolean }) {
  // A whole phone screen fills the stage's height; a bottom sheet is shown at
  // its own size. Both get the feature sections' screen treatment.
  const frame =
    way.media === "screen"
      ? "h-full w-auto rounded-[2rem] border border-foreground/15"
      : "h-auto w-[min(340px,100%)] rounded-[1.75rem] border border-foreground/10";
  const sizes = way.media === "screen" ? "300px" : "340px";

  return (
    <div
      aria-hidden={!active}
      className={cn(
        "absolute inset-0 flex items-center justify-center transition-[opacity,translate] duration-300 ease-out-quart motion-reduce:transition-none",
        active ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <Image
        src={way.imageSrc}
        alt={way.imageAlt}
        width={way.imageWidth}
        height={way.imageHeight}
        sizes={sizes}
        className={cn(frame, "select-none drop-shadow-2xl dark:hidden")}
        draggable={false}
      />
      <Image
        src={way.imageSrcDark}
        alt={way.imageAlt}
        width={way.imageWidth}
        height={way.imageHeight}
        sizes={sizes}
        className={cn(frame, "hidden select-none drop-shadow-2xl dark:block")}
        draggable={false}
      />
    </div>
  );
}

export function MovesLikeText() {
  const reduceMotion = useReducedMotion();
  const reveal = useBlurReveal();
  const { title, ways } = siteConfig.movesLikeText;
  const [statement, consequence] = title;

  const [active, setActive] = useState(0);
  // True until someone picks a way themselves; then the tour is over.
  const [touring, setTouring] = useState(true);
  // Pointer or keyboard focus is on the list: hold the tour so it can be read.
  const [held, setHeld] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bodyRef, { margin: "-25% 0px" });

  const tour = touring && !reduceMotion;

  const pick = (index: number) => {
    setActive(index);
    setTouring(false);
  };

  return (
    <Section
      id="moves-like-text"
      variant="editorial"
      hideHeader
      className="container-page px-6 pb-[var(--section-y-base)] lg:px-10"
    >
      <m.h2
        {...reveal(0, REVEAL_DURATION_LG)}
        className="motion-reveal type-display-2"
      >
        <span className="block text-foreground">{statement}</span>
        <span className="block text-foreground/45">{consequence}</span>
      </m.h2>

      <m.div
        ref={bodyRef}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: REVEAL_DURATION_LG,
                ease: easeOutCubic,
                delay: REVEAL_STAGGER,
              }
        }
        className="motion-reveal mt-12 grid grid-cols-12 items-center gap-x-6 gap-y-12 lg:mt-16 lg:gap-x-10"
      >
        <ul
          className="col-span-12 lg:col-span-5"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          {ways.map((way, index) => {
            const isActive = index === active;
            return (
              <li
                key={way.id}
                className="relative border-t border-foreground/15 last:border-b"
              >
                {/* The active way's rule, drawn over the hairline. While the
                    tour runs it fills over DWELL and its end hands over to the
                    next way; once the tour is over it is simply solid. */}
                {isActive &&
                  (tour ? (
                    <span
                      key={`tour-${index}`}
                      aria-hidden
                      className="absolute inset-x-0 -top-px h-px bg-foreground animate-dwell"
                      style={
                        {
                          "--dwell": DWELL,
                          animationPlayState:
                            inView && !held ? "running" : "paused",
                        } as CSSProperties
                      }
                      onAnimationEnd={() =>
                        setActive((current) => (current + 1) % ways.length)
                      }
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -top-px h-px bg-foreground"
                    />
                  ))}

                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => pick(index)}
                  className="group block w-full cursor-pointer py-7 text-left sm:py-8"
                >
                  <span
                    className={cn(
                      "block type-display-3 transition-colors duration-200 ease-out",
                      isActive
                        ? "text-foreground"
                        : "text-foreground/50 group-hover:text-foreground/75",
                    )}
                  >
                    {way.title}
                  </span>
                  {/* Never dimmed below the muted token: an unselected way is
                      still content to read, not a disabled control. */}
                  <span
                    className={cn(
                      "mt-4 block max-w-[46ch] type-body-lg transition-colors duration-200 ease-out",
                      isActive ? "text-foreground/80" : "text-muted-foreground",
                    )}
                  >
                    {way.content}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="relative col-span-12 h-[clamp(440px,62svh,620px)] lg:col-span-6 lg:col-start-7">
          {/* Kept inside the stage on both axes: anything wider would poke
              past a phone's viewport and widen the page. */}
          <Haze className="inset-0" />
          {ways.map((way, index) => (
            <WayMedia key={way.id} way={way} active={index === active} />
          ))}
        </div>
      </m.div>
    </Section>
  );
}
