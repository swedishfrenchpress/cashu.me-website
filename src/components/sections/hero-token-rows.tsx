"use client";

import { TokenRow, tokenText } from "@/components/token-row";
import { m, useTransform, type MotionValue } from "framer-motion";

/**
 * The ecash itself as the hero's backdrop: three oversized rows of token text
 * that travel against each other as the stage scrolls, passing behind the
 * hand. They share the headline's ground, so they only arrive as it leaves.
 *
 * The group never reaches opacity 0. At exactly 0 the browser skips
 * rasterising it, then has to draw all three rows for the first time
 * mid-scroll, which measured as a 30ms stall on every pass. At 0.01 the text
 * (itself 11% ink) is far below one step of an 8-bit channel, so it is still
 * invisible, but its layers are ready during page load instead.
 */

interface RowSpec {
  text: string;
  lead?: boolean;
  /** where the row's strip starts in the frame */
  top: string;
  from: string;
  to: string;
}

const ROWS: RowSpec[] = [
  { text: tokenText(0, 58), lead: true, top: "17svh", from: "-28%", to: "5%" },
  { text: tokenText(58, 64), top: "34svh", from: "0%", to: "-18%" },
  { text: tokenText(122, 64), top: "51svh", from: "-34%", to: "-8%" },
];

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
      className="pointer-events-none absolute inset-0 z-0 select-none [--row-size:10svh]"
      style={{ opacity }}
    >
      {ROWS.map((row) => (
        <TokenRow
          key={row.top}
          progress={progress}
          text={row.text}
          lead={row.lead}
          from={row.from}
          to={row.to}
          className="absolute inset-x-0"
          style={{ top: row.top }}
        />
      ))}
    </m.div>
  );
}
