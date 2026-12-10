import { cn } from "@/lib/utils";

/**
 * Sun-through-cloud haze: a soft bright patch that lifts a device off the sky.
 *
 * Drawn as a radial gradient, not a blurred disc. A large blur filter is
 * re-run by the compositor on every frame anything over it moves; a gradient
 * that falls off the same way costs nothing extra. The stops follow a disc
 * under a wide blur and reach zero at the element's edge, so size it to the
 * space it may fill and nothing clips it.
 *
 * Position and size it with `className` (it is absolutely positioned).
 */
export function Haze({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute [--haze:1] dark:[--haze:0.22]",
        className,
      )}
      style={{
        backgroundImage:
          "radial-gradient(closest-side, rgb(255 255 255 / calc(var(--haze) * 0.4)) 0%, rgb(255 255 255 / calc(var(--haze) * 0.36)) 35%, rgb(255 255 255 / calc(var(--haze) * 0.22)) 55%, rgb(255 255 255 / calc(var(--haze) * 0.1)) 72%, rgb(255 255 255 / calc(var(--haze) * 0.025)) 88%, transparent 100%)",
      }}
    />
  );
}
