"use client";

import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Two-state light/dark switch. Until first use the site follows
 * prefers-color-scheme (next-themes "system" default, nothing persisted);
 * a click stores an explicit override. The icon shows the active theme.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The active theme is unknowable server-side; render a blank icon slot
  // until hydrated so SSR and the first client render agree.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";
  const Icon = isDark ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={() => {
        const next = isDark ? "light" : "dark";
        // A light/dark switch is a full-screen brightness jump: cross-fade
        // it where the browser can, and cut it where motion is reduced.
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduce && document.startViewTransition) {
          // The new theme has to be on the page before the callback
          // returns, so the transition captures it; next-themes applies it a
          // render later, so set it here too.
          document.startViewTransition(() => {
            document.documentElement.setAttribute("data-theme", next);
            document.documentElement.style.colorScheme = next;
            setTheme(next);
          });
        } else {
          setTheme(next);
        }
      }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      className={cn(
        "text-foreground/70 transition-[color,scale] duration-200 ease-out-quart hover:text-foreground active:scale-[0.92] active:duration-100 motion-reduce:active:scale-100",
        className
      )}
    >
      {mounted ? (
        <Icon className="size-6" aria-hidden="true" />
      ) : (
        <span className="block size-6" aria-hidden="true" />
      )}
    </button>
  );
}
