import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { siteConfig } from "@/lib/config";

import { FeatureHighlight } from "@/components/sections/feature-highlight";
import { MovesLikeText } from "@/components/sections/moves-like-text";
import { NoAccount } from "@/components/sections/no-account";
import { TapToPay } from "@/components/sections/tap-to-pay";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NoAccount />
        <FeatureHighlight
          id="features"
          feature={siteConfig.featureHighlight[0]}
          layoutIndex={0}
          className="pt-[var(--section-y-wide)] pb-0"
        />
        <TapToPay />
        <MovesLikeText />
        <FeatureHighlight
          id="feature-2"
          feature={siteConfig.featureHighlight[1]}
          layoutIndex={1}
          className="pt-0 pb-[var(--section-y-tight)]"
        />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
