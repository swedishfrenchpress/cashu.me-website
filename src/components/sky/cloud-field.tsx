"use client";

import { CLOUD_ASSETS, DRIFT_RANGE, RISE_RANGE, TIERS } from "@/lib/clouds";
import type { CloudPlacement, SectionClouds } from "@/lib/clouds";
import { cn } from "@/lib/utils";
import {
  m,
  useInView,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { useSky } from "./sky-provider";

function cloudProps(placement: CloudPlacement) {
  const tier = TIERS[placement.tier];
  return {
    className: cn(
      "absolute w-[var(--cloud-w-mobile)] md:w-[var(--cloud-w)]",
      !placement.mobile && "hidden md:block",
    ),
    style: {
      top: placement.top,
      left: placement.left,
      right: placement.right,
      "--cloud-w": `${placement.width}px`,
      "--cloud-w-mobile": `${placement.mobileWidth ?? placement.width}px`,
      opacity: tier.opacity,
      filter: tier.blur ? `blur(${tier.blur}px)` : undefined,
    } as CSSProperties,
  };
}

function CloudImage({ placement }: { placement: CloudPlacement }) {
  const asset = CLOUD_ASSETS[placement.variant];
  const widths = [128, 256, 384, 512, asset.w].filter(
    (width, index, all) => width <= asset.w && all.indexOf(width) === index,
  );
  return (
    <picture>
      {/* Pre-generated lossless assets retain soft alpha; never run these
          through next/image's lossy optimizer. The PNG remains a fallback. */}
      <source
        type="image/webp"
        srcSet={widths
          .map(
            (width) =>
              `/images/clouds/${placement.variant}-${width}.webp ${width}w`,
          )
          .join(", ")}
        sizes={`(min-width: 768px) ${placement.width}px, ${placement.mobileWidth ?? placement.width}px`}
      />
      <Image
        src={asset.src}
        alt=""
        width={asset.w}
        height={asset.h}
        unoptimized
        className={cn(
          "h-auto w-full select-none [filter:var(--cloud-filter)]",
          placement.flip && "-scale-x-100",
        )}
        draggable={false}
      />
    </picture>
  );
}

function DriftingCloud({
  placement,
  anchor,
  progress,
}: {
  placement: CloudPlacement;
  anchor: number;
  progress: MotionValue<number>;
}) {
  const tier = TIERS[placement.tier];
  const x = useTransform(
    progress,
    (p) => (p - anchor) * DRIFT_RANGE * tier.depth,
  );
  const y = useTransform(
    progress,
    (p) => -(p - anchor) * RISE_RANGE * tier.depth,
  );
  const props = cloudProps(placement);
  return (
    // Its own layer: Motion writes a fresh transform every scroll frame, and
    // without one the cloud was repainted each time.
    <m.div
      className={cn(props.className, "will-change-transform")}
      style={{ ...props.style, x, y }}
    >
      <CloudImage placement={placement} />
    </m.div>
  );
}

/**
 * The page's scroll progress, passed on only while this section is within a
 * screen of the viewport. Every cloud used to follow every scroll frame, all
 * 22 of them, wherever they were; off screen that was work for nothing. A
 * section's clouds catch up to the current value a screen before they show,
 * so the jump never shows.
 */
function useNearProgress(progress: MotionValue<number> | undefined) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "100% 0px 100% 0px" });
  const local = useMotionValue(progress?.get() ?? 0);
  useEffect(() => {
    if (!progress || !near) return;
    local.set(progress.get());
    return progress.on("change", (v) => local.set(v));
  }, [progress, near, local]);
  return { ref, local };
}

/** Static mobile/reduced-motion clouds never subscribe to scroll progress. */
export function CloudField({ section }: { section?: SectionClouds }) {
  const sky = useSky();
  const { ref, local } = useNearProgress(sky?.drift ? sky.progress : undefined);
  if (!section || section.clouds.length === 0 || !sky) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {section.clouds.map((placement, i) =>
        sky.drift ? (
          <DriftingCloud
            key={i}
            placement={placement}
            anchor={section.anchor}
            progress={local}
          />
        ) : (
          <div key={i} {...cloudProps(placement)}>
            <CloudImage placement={placement} />
          </div>
        ),
      )}
    </div>
  );
}
