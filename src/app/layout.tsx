import type { Metadata, Viewport } from "next";
import { Azeret_Mono, Geist, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SkyProvider } from "@/components/sky/sky-provider";
import { ConsoleGreeting } from "@/components/console-greeting";
import { siteConfig } from "@/lib/config";
import "./globals.css";

// Geist comes from next/font/google, not the `geist` package: the package ships
// one unsubset variable woff2 (69.7KB, Cyrillic and Vietnamese included) and
// preloads it on the render path. The Google latin subset is 29.3KB for the
// same glyphs this site actually draws.
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

// next/font builds every fallback from Arial, which is proportional; for a
// monospace face that made the mono labels (badges, buttons) change width by
// up to 50px when the real font swapped in. The fallback is a metric-matched
// monospace instead: see "Azeret Mono Fallback" in globals.css.
const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-azeret-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Azeret Mono Fallback", "ui-monospace", "monospace"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const title = "Cashu Me";
const ogImageAlt = "Cashu Me — Privacy of a $20 bill. The speed of a tap.";
const ogImages = [
  { url: "/images/og-cashu-me-v2.jpg", width: 1200, height: 640, alt: ogImageAlt },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.tagline,
  keywords: siteConfig.keywords,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: ogImages,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.tagline,
    creator: "@CashuBTC",
    images: ogImages,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#c9e2f5" },
    { media: "(prefers-color-scheme: dark)", color: "#070708" },
  ],
  width: "device-width",
  initialScale: 1,
  // Paint edge to edge on notched phones; the header and the page gutters
  // pad themselves back in with env(safe-area-inset-*).
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${azeretMono.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
        >
          <SkyProvider>{children}</SkyProvider>
          <ConsoleGreeting />
        </ThemeProvider>
      </body>
    </html>
  );
}
