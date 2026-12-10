"use client";

import { cn } from "@/lib/utils";
import { m, useTransform, type MotionValue } from "framer-motion";
import type { CSSProperties } from "react";

/**
 * One oversized row of ecash as what it literally is, a long string of text,
 * travelling sideways as something scrolls. The page's recurring motif: three
 * of them pass behind the hand in the hero, and two frame the closing section.
 *
 * The text is decoration shaped like a real V4 token (the cashuB prefix, then
 * base64url); it is not a spendable one, the body is made up.
 *
 * Size the type with `--row-size` on the row or an ancestor. Position and
 * anything else come in through `className` / `style`.
 *
 * Performance notes, the first measured on a 120Hz display (8.3ms a frame)
 * with a scripted scroll:
 *
 * - The row is its own compositor layer (`will-change: transform`). Motion
 *   writes a plain 2D transform each scroll frame, which the browser does not
 *   promote on its own, so without this a row of 10svh type about 3,700px wide
 *   was re-rasterised on every frame: with three of them, 18 main-thread
 *   stalls of 30 to 40ms across three scroll passes, 3 with the layers.
 * - The edge fade is a mask on this row's own strip, not one mask over a
 *   whole frame, so the masked surface the GPU rebuilds each frame is small.
 */

export const TOKEN_PREFIX = "cashuB";

const TOKEN_BODY =
  "o2FteCJodHRwczovL3Rlc3RudXQuY2FzaHUuc3BhY2VhdWNzYXRhdIGiYWlIAK0mjE0fWCZhcISkYWEYQGFzeEA5YTNmYzQxZTc3YjAyZDVlOGYxMGFiNmQ0YzJlNzM5MWI1ZDhmMDZhNGM3ZTkyYjNkMWY1YTg0YzZlMGI3ZDJhYWNYIQKrR9xP2mK7dVb0c3sT1uGfWq8yNnE4hLxZa5Rk2JvCtXoYXNYIEb7mD1sQ9xVnR3pKc8uWz6yA0fLhJ2tGiO5eMdN4rSwYXJYIH3kPq9ZtB6mXc1vL8sYw2nDfUoG5jRaI7hKeT0gWuMx";

/** A run of the filler token, so different rows show different text. */
export function tokenText(offset: number, length: number) {
  return TOKEN_BODY.slice(offset, offset + length);
}

const EDGE_FADE =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

export function TokenRow({
  progress,
  text,
  lead = false,
  from,
  to,
  className,
  style,
}: {
  /** 0 to 1: whatever scroll this row travels with */
  progress: MotionValue<number>;
  text: string;
  /** shows the token prefix in the accent colour at the head of the row */
  lead?: boolean;
  /** horizontal travel across that progress, as a share of the row's width */
  from: string;
  to: string;
  className?: string;
  style?: CSSProperties;
}) {
  const x = useTransform(progress, [0, 1], [from, to]);
  return (
    // The strip is 1.4 rows tall with the type inset by 0.2, so the mask's box
    // never crops an ascender or a descender.
    <div
      aria-hidden
      className={cn(
        "pointer-events-none h-[calc(var(--row-size)*1.4)] select-none",
        className,
      )}
      style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE, ...style }}
    >
      <m.p
        className="absolute left-0 top-[calc(var(--row-size)*0.2)] whitespace-nowrap font-mono text-[length:var(--row-size)] leading-none text-foreground/[0.11] will-change-transform"
        style={{ x }}
      >
        {lead && <span className="text-primary/75">{TOKEN_PREFIX}</span>}
        {text}
      </m.p>
    </div>
  );
}
