"use client";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Custodian against Cashu, as one day of payments. Both sides get the
 * same four payments at the same moment. The custodian logs who and how
 * much under Alice's login, and what it learns piles up: a web of everyone Alice
 * pays, every line running back to "Alice". The mint logs a time and "Valid";
 * its tokens stay loose dots that nothing joins.
 *
 * The mint's side keeps the time: a mint does see when a token is checked.
 * It does not see who sent it, or that four tokens came from one person.
 *
 * One payment's beat, in order: the row lands (0ms), its line draws out to
 * the person (0 to 400ms; an incoming payment draws from them in to "Alice"),
 * the person appears at the line's end (320ms), and the fact learned lands
 * (400ms). After the fourth, "Alice" swells once. The loop ends by fading the
 * whole picture out and starting again from empty, never by playing back.
 *
 * Under reduced motion it never loops: the finished day, all at once.
 */

const DAY = [
  { time: "08:14", who: "Corner Café", dir: "out", sats: "4,200" },
  { time: "10:42", who: "@maya", dir: "out", sats: "50,000" },
  { time: "13:05", who: "@bob", dir: "in", sats: "18,400" },
  { time: "19:31", who: "@dan", dir: "out", sats: "12,000" },
] as const;

// What the custodian knows after each payment.
const KNOWS = [
  [
    { text: "It's alice@mail.com" },
    { text: "Coffee at Corner Café, around 8" },
  ],
  [{ text: "Pays @maya" }],
  [{ text: "Gets paid by @bob" }],
  [
    { text: "Pays @dan" },
    { text: "Spent 66,200 sats today" },
  ],
];

// Steps: 0 empty, 1 to 4 a payment each, then the full day held, a fade
// out (5), and an invisible reset (6) before the loop starts over.
const DELAYS = [0.7, 1.3, 1.3, 1.3, 3.6, 0.25, 0.05];
const FADING = 5;
const RESET = 6;

function useDay() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || !visible) return;
    const t = setTimeout(
      () => setStep((s) => (s + 1) % DELAYS.length),
      DELAYS[step] * 1000,
    );
    return () => clearTimeout(t);
  }, [step, visible, reduceMotion]);

  // How many payments have landed.
  const landed = reduceMotion ? 4 : step === RESET ? 0 : Math.min(step, 4);
  return { ref, step: reduceMotion ? 4 : step, landed };
}

const OUT =
  "transition-[opacity,translate] duration-[260ms] ease-out-quart motion-reduce:transition-none";

function In({
  shown,
  delay = 0,
  className,
  children,
}: {
  shown: boolean;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(OUT, shown ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0", className)}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function Fact({
  shown,
  delay,
  muted,
  children,
}: {
  shown: boolean;
  delay?: number;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <In shown={shown} delay={delay}>
      <p className={cn("text-sm", muted ? "text-muted-foreground" : "text-foreground/80")}>
        {children}
      </p>
    </In>
  );
}

/** A redaction bar: the room the text would take, in ink at low alpha. */
function Bar({ w }: { w: string }) {
  return (
    <span
      className="inline-block h-[0.5em] rounded-full bg-foreground/10"
      style={{ width: w, maxWidth: "100%" }}
    />
  );
}

const NODES = [
  { x: 52, y: 40, label: "Corner Café" },
  { x: 232, y: 34, label: "@maya" },
  { x: 60, y: 132, label: "@bob" },
  { x: 228, y: 128, label: "@dan" },
];
const CX = 142;
const CY = 84;

function Web({ landed, mint }: { landed: number; mint?: boolean }) {
  const draw: CSSProperties = { transitionTimingFunction: "var(--ease-out-quart)" };
  return (
    <svg
      viewBox="0 0 284 168"
      className="mt-3 w-full max-w-[320px] overflow-visible"
      aria-hidden
    >
      {!mint &&
        NODES.map((n, i) => {
          // An incoming payment draws from the person to "Alice".
          const inbound = DAY[i].dir === "in";
          const [a, b] = inbound
            ? [{ x: n.x, y: n.y }, { x: CX, y: CY }]
            : [{ x: CX, y: CY }, { x: n.x, y: n.y }];
          return (
            <line
              key={n.label}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={landed > i ? 0 : 1}
              strokeWidth={1}
              className="stroke-foreground/20 transition-[stroke-dashoffset] duration-[400ms] motion-reduce:transition-none"
              style={draw}
            />
          );
        })}
      {!mint && (
        <g>
          <circle
            cx={CX}
            cy={CY}
            r={17}
            className={cn(
              "fill-foreground motion-reduce:animate-none",
              landed === 4 && "animate-nudge [animation-delay:400ms]",
            )}
          />
          <text
            x={CX}
            y={CY + 4}
            textAnchor="middle"
            className="fill-background text-[10px] font-medium"
          >
            Alice
          </text>
        </g>
      )}
      {NODES.map((n, i) => {
        const shown = landed > i;
        return (
          <g
            key={n.label}
            className={cn(
              "transition-[opacity,scale] duration-[260ms] ease-out-quart [transform-box:fill-box] [transform-origin:center] motion-reduce:transition-none",
              shown ? "scale-100 opacity-100" : "scale-90 opacity-0",
            )}
            style={{ transitionDelay: shown && !mint ? "320ms" : "0ms" }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={mint ? 3.5 : 4.5}
              className={mint ? "fill-foreground/15" : "fill-foreground/50"}
            />
            <text
              x={n.x}
              y={n.y + (n.y < CY ? -11 : 19)}
              textAnchor="middle"
              className={cn(
                "text-[10.5px]",
                mint ? "fill-foreground/40" : "fill-foreground/70",
              )}
            >
              {mint ? "token" : n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Side({ landed, mint }: { landed: number; mint?: boolean }) {
  return (
    <section>
      <p className="type-subhead">{mint ? "Cashu" : "Custodian"}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {mint ? "No account, no sign-in" : "Signed in as alice@mail.com"}
      </p>

      <ul className="mt-5 border-b border-foreground/10 tabular-nums">
        {DAY.map((p, i) => (
          <li key={p.time} className="border-t border-foreground/10">
            <In
              shown={landed > i}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 py-3"
            >
              <span className="text-sm text-muted-foreground">{p.time}</span>
              {mint ? (
                <span>
                  <Bar w={`${4.5 + (i % 3) * 1.25}rem`} />
                </span>
              ) : (
                <span>{p.dir === "in" ? `From ${p.who}` : `To ${p.who}`}</span>
              )}
              {mint ? (
                <span className="text-sm text-muted-foreground">Valid</span>
              ) : (
                <span>
                  {p.dir === "in" ? "+" : ""}
                  {p.sats} sats
                </span>
              )}
            </In>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-muted-foreground">What it knows about you</p>
      <Web landed={landed} mint={mint} />
      <div className="mt-2 flex min-h-[9.5rem] flex-col gap-1.5">
        {mint ? (
          <>
            <Fact shown={landed >= 1} muted>
              {`${Math.max(1, landed)} valid ${landed > 1 ? "tokens" : "token"}`}
            </Fact>
            <Fact shown={landed >= 4} delay={400} muted>
              Not who sent them
            </Fact>
            <Fact shown={landed >= 4} delay={460} muted>
              Not that they&apos;re one person
            </Fact>
          </>
        ) : (
          KNOWS.flatMap((facts, i) =>
            facts.map((f, j) => (
              <Fact
                key={f.text}
                shown={landed > i}
                delay={400 + j * 60}
              >
                {f.text}
              </Fact>
            )),
          )
        )}
      </div>
    </section>
  );
}

export function CustodyComparison() {
  const { ref, step, landed } = useDay();
  // The end of a loop is one fade of the whole picture; the reset behind it
  // happens with every transition off, so nothing visibly plays back.
  const hidden = step === FADING || step === RESET;

  return (
    <figure
      ref={ref}
      aria-label="One day of payments. A custodian logs who Alice paid, who paid Alice and how much, all under Alice's login. A Cashu mint logs only the time and that each token was valid, and can't tell the tokens came from one person."
      className={cn(
        "grid w-full max-w-4xl gap-12 text-left transition-opacity duration-200 ease-out motion-reduce:transition-none sm:grid-cols-2",
        hidden ? "opacity-0" : "opacity-100",
        step === RESET && "[&_*]:!transition-none",
      )}
    >
      <div aria-hidden className="contents">
        <Side landed={landed} />
        <Side landed={landed} mint />
      </div>
    </figure>
  );
}
