import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { siteConfig } from "@/lib/config";

import { FeatureHighlight } from "@/components/sections/feature-highlight";
import { HonestPart } from "@/components/sections/honest-part";
import { MovesLikeText } from "@/components/sections/moves-like-text";
import { NoAccount } from "@/components/sections/no-account";
import { Start } from "@/components/sections/start";
import { TapToPay } from "@/components/sections/tap-to-pay";

// The page is a story in four acts: what it is (hero), why it's different
// (no account, tap to pay, moves like text), why it's safe to try (the honest
// part, backup), and how to start (FAQ, then the closer).
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NoAccount />
        <TapToPay />
        <MovesLikeText />
        <HonestPart />
        <FeatureHighlight
          id="backup"
          feature={siteConfig.backup}
          layoutIndex={1}
          className="pt-0 pb-[var(--section-y-tight)]"
        />
        <FAQ />
        <Start />
      </main>
      <Footer />
    </>
  );
}
