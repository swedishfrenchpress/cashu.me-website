"use client";

import { m, useTransform, type MotionValue } from "framer-motion";

/**
 * The ecash itself as the hero's backdrop: three oversized rows of token text
 * that travel against each other as the stage scrolls, passing behind the
 * hand. They share the headline's ground, so they only arrive as it leaves.
 *
 * Performance notes. The first two were measured on a 120Hz display (8.3ms a
 * frame) with a scripted scroll; the third follows from the first.
 *
 * - Every row is its own compositor layer (`will-change: transform`). Motion
 *   writes a plain 2D transform each scroll frame, which the browser does not
 *   promote on its own, so without this three rows of 10svh type, each about
 *   3,700px wide, were re-rasterised on every frame: 18 main-thread stalls of
 *   30 to 40ms across three scroll passes, 3 with the layers.
 * - The group never reaches opacity 0. At exactly 0 the browser skips
 *   rasterising it, then has to draw all three rows for the first time
 *   mid-scroll, which was the last stall per pass. At 0.01 the text (itself
 *   11% ink) is far below one step of an 8-bit channel, so it is still
 *   invisible, but its layers are ready during page load instead.
 * - The edge fade is a mask per row strip, not one mask over the whole
 *   frame, so the masked surface the GPU rebuilds each frame is under half
 *   the size.
 */

// Filler shaped like a real V4 token (the cashuB prefix, then base64url). It
// is decoration, not a spendable token: the body is made up.
const TOKEN_PREFIX = "cashuB";
const TOKEN_BODY =
  "o2FteCJodHRwczovL3Rlc3RudXQuY2FzaHUuc3BhY2VhdWNzYXRhdIGiYWlIAK0mjE0fWCZhcISkYWEYQGFzeEA5YTNmYzQxZTc3YjAyZDVlOGYxMGFiNmQ0YzJlNzM5MWI1ZDhmMDZhNGM3ZTkyYjNkMWY1YTg0YzZlMGI3ZDJhYWNYIQKrR9xP2mK7dVb0c3sT1uGfWq8yNnE4hLxZa5Rk2JvCtXoYXNYIEb7mD1sQ9xVnR3pKc8uWz6yA0fLhJ2tGiO5eMdN4rSwYXJYIH3kPq9ZtB6mXc1vL8sYw2nDfUoG5jRaI7hKeT0gWuMx";

interface RowSpec {
  text: string;
  /** shows the token prefix in the accent colour at the head of the row */
  lead?: boolean;
  /** where the row's type sits in the frame, in svh */
  top: number;
  /** horizontal travel across the whole stage, as a share of the row's width */
  from: string;
  to: string;
}

const ROWS: RowSpec[] = [
  { text: TOKEN_BODY.slice(0, 58), lead: true, top: 19, from: "-28%", to: "5%" },
  { text: TOKEN_BODY.slice(58, 122), top: 36, from: "0%", to: "-18%" },
  { text: TOKEN_BODY.slice(122, 186), top: 53, from: "-34%", to: "-8%" },
];

const EDGE_FADE =
  "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)";

// Room above and below the type inside each masked strip, so the mask's box
// never crops an ascender or a descender.
const STRIP_PAD = 2;

function TokenRow({ row, progress }: { row: RowSpec; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [row.from, row.to]);
  return (
    <div
      className="absolute inset-x-0"
      style={{
        top: `${row.top - STRIP_PAD}svh`,
        height: `${10 + STRIP_PAD * 2}svh`,
        maskImage: EDGE_FADE,
        WebkitMaskImage: EDGE_FADE,
      }}
    >
      <m.p
        className="absolute left-0 whitespace-nowrap font-mono leading-none text-foreground/[0.11] will-change-transform"
        style={{ top: `${STRIP_PAD}svh`, x, fontSize: "10svh" }}
      >
        {row.lead && <span className="text-primary/75">{TOKEN_PREFIX}</span>}
        {row.text}
      </m.p>
    </div>
  );
}

export function HeroTokenRows({
  progress,
}: {
  /** the hero stage's scroll progress, 0 to 1 */
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0.1, 0.4], [0.01, 1]);
  return (
    <m.div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 select-none"
      style={{ opacity }}
    >
      {ROWS.map((row) => (
        <TokenRow key={row.top} row={row} progress={progress} />
      ))}
    </m.div>
  );
}
