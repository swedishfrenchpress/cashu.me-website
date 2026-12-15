"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { Section } from "@/components/section";
import {
  easeOutCubic,
  REVEAL_DURATION_LG,
  REVEAL_DURATION_MD,
  REVEAL_SHARP,
  REVEAL_STAGGER,
} from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

const isPageVisible = () => document.visibilityState === "visible";
const serverVisible = () => true;

export function TapToPay() {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mediaRef);
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    isPageVisible,
    serverVisible,
  );
  const { title, description, videoSrc } = siteConfig.tapToPay;
  // The clip sits below the fold; without this it starts downloading
  // immediately on page load (muted autoplay is allowed to fetch off-screen)
  // and competes with the hero's LCP images. Defer the src until the section
  // is about to scroll into view, reusing the reveal animation's own trigger.
  const [videoInView, setVideoInView] = useState(false);

  useEffect(() => {
    if (reduceMotion) videoRef.current?.pause();
  }, [reduceMotion]);

  return (
    <Section
      id="tap-to-pay"
      variant="editorial"
      hideHeader
      className="container-page px-6 py-[var(--section-y-base)] lg:px-10"
    >
      {/* Centered "specimen plate": the video is the only motion asset of the
          three value props, so it earns the middle of the trio as a deliberate
          breakout. The artifact reveals first, its caption settles in beneath. */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <m.div
          ref={mediaRef}
          initial={
            reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(8px)" }
          }
          whileInView={{ opacity: 1, y: 0, ...REVEAL_SHARP }}
          viewport={{ once: true, margin: "-100px" }}
          onViewportEnter={() => setVideoInView(true)}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: REVEAL_DURATION_LG, ease: easeOutCubic }
          }
          // The width is set here, not left to the video. Shrink-wrapping it
          // (`w-fit`) sized the box from the video's intrinsic width, which is
          // 300px until a source loads and 406px after; the source is
          // deferred until the clip scrolls in, so the box grew by a third in
          // view and pushed everything below it down 174px.
          className="motion-reveal relative w-full max-w-[380px] sm:max-w-[400px]"
        >
          {/* A faint lilac glow behind the clip, drawn as a radial gradient
              rather than a 150px-blurred disc, which the compositor re-ran on
              every frame the clip's rings moved. Kept inside the viewport. */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 size-[min(640px,100vw)] -translate-x-1/2 -translate-y-1/2"
            style={{
              backgroundImage:
                "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 8%, transparent) 0%, color-mix(in oklab, var(--primary) 5%, transparent) 50%, transparent 100%)",
            }}
          />
          {!reduceMotion && inView && pageVisible && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {[0, 1].map((i) => (
                // A CSS animation, not a Motion one: Motion ran these two
                // rings on the main thread every frame (its JS easing can't
                // be handed to the compositor), which was most of the page's
                // idle CPU while this section was on screen.
                <span
                  key={i}
                  className="absolute inset-0 rounded-[2rem] border border-primary/25 animate-pulse-ring"
                  style={{ animationDelay: `${i * 1.3}s` }}
                />
              ))}
            </div>
          )}
          <video
            ref={videoRef}
            src={videoInView ? videoSrc : undefined}
            preload="none"
            width={406}
            height={720}
            autoPlay={!reduceMotion}
            loop={!reduceMotion}
            muted
            playsInline
            aria-hidden="true"
            className="relative h-auto w-full rounded-[2rem] border border-foreground/15 drop-shadow-2xl"
          />
        </m.div>

        <m.h2
          initial={
            reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(8px)" }
          }
          whileInView={{ opacity: 1, y: 0, ...REVEAL_SHARP }}
          viewport={{ once: true, margin: "-100px" }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: REVEAL_DURATION_MD,
                  ease: easeOutCubic,
                  delay: REVEAL_STAGGER,
                }
          }
          className="motion-reveal mt-10 type-display-2 text-balance text-foreground"
        >
          {title}
        </m.h2>

        <m.p
          initial={
            reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(8px)" }
          }
          whileInView={{ opacity: 1, y: 0, ...REVEAL_SHARP }}
          viewport={{ once: true, margin: "-100px" }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: REVEAL_DURATION_MD,
                  ease: easeOutCubic,
                  delay: REVEAL_STAGGER * 2,
                }
          }
          className="motion-reveal mt-5 max-w-[42ch] type-lead text-balance text-foreground/75"
        >
          {description}
        </m.p>
      </div>
    </Section>
  );
}
