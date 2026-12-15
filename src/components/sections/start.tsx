"use client";

import { Section } from "@/components/section";
import { Haze } from "@/components/sky/haze";
import { AppStoreBadge } from "@/components/ui/app-store-badge";
import { BrowserBadge } from "@/components/ui/browser-badge";
import { GooglePlayBadge } from "@/components/ui/google-play-badge";
import {
  REVEAL_DURATION_LG,
  REVEAL_DURATION_MD,
  REVEAL_DURATION_SM,
} from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { useBlurReveal } from "@/lib/use-blur-reveal";
import { m } from "framer-motion";

/**
 * The closing section: the three ways in again, and why starting costs
 * nothing. The page ends where it began, on the install paths.
 */
export function Start() {
  const reveal = useBlurReveal();
  const { title, proof } = siteConfig.start;
  const [statement, consequence] = title;

  return (
    <Section
      id="start"
      variant="editorial"
      hideHeader
      className="relative py-[var(--section-y-base)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Haze className="left-1/2 top-1/2 size-[min(900px,100%)] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container-page relative px-6 text-center lg:px-10">
        <m.h2
          {...reveal(0, REVEAL_DURATION_LG)}
          className="motion-reveal type-display-2"
        >
          <span className="block text-foreground">{statement}</span>
          <span className="block text-foreground/45">{consequence}</span>
        </m.h2>

        <m.div
          {...reveal(1, REVEAL_DURATION_SM)}
          className="motion-reveal mx-auto mt-12 flex w-full max-w-xs flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4"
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

        {/* Each claim links to where it can be checked. Plain sentences with
            an underline, nothing more. */}
        <m.p
          {...reveal(2, REVEAL_DURATION_MD)}
          className="motion-reveal mx-auto mt-10 flex max-w-[60ch] flex-col items-center gap-2 type-body-lg text-foreground/75 sm:flex-row sm:justify-center sm:gap-6"
        >
          {proof.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
            >
              {item.text}
            </a>
          ))}
        </m.p>
      </div>
    </Section>
  );
}
