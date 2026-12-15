import type { ReactNode } from "react";

// A text-and-media section's content. `title` is one line, or the two-tone
// pair (statement, then consequence). The media is a theme-swapped still, or
// a theme-swapped clip with its posters.
export type Feature = {
  title: string | [string, string];
  description: string;
} & (
  | { imageSrc: string; imageSrcDark?: string }
  | {
      videoSrc: string;
      videoSrcDark?: string;
      posterSrc?: string;
      posterSrcDark?: string;
    }
);

// One way ecash moves, with the screen that shows it. `media` picks how
// moves-like-text.tsx frames that screen: a whole phone screen, or a bottom
// sheet shown at its own size. A way with `video` plays that clip instead of
// the still, and the tour holds on it for the clip's `seconds`; the still is
// its poster.
export type Way = {
  id: string;
  title: string;
  content: string;
  media: "screen" | "sheet";
  imageSrc: string;
  imageSrcDark: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  video?: { src: string; srcDark: string; seconds: number };
};

const links = {
  wallet: "https://wallet.cashu.me",
  spec: "https://github.com/cashubtc/nuts",
  repo: "https://github.com/cashubtc/wallet",
  docs: "https://docs.cashu.space",
  nostr:
    "https://primal.net/p/nprofile1qqs0y3tvskgs9gpgxxu5ahgz3fmms3rzmxt504qceqtz4a6pdgfwlkghwl6j8",
  twitter: "https://x.com/CashuBTC",
  opencash: "http://opencash.dev/",
  // Both native builds are in public beta. Google Play uses its testing page
  // on the web and the app listing on mobile devices.
  testflight: "https://testflight.apple.com/join/DT1xF1y4",
  googlePlayMobile:
    "https://play.google.com/store/apps/details?id=com.cashu.me",
  googlePlayWeb: "https://play.google.com/apps/testing/com.cashu.me",
};

export const siteConfig = {
  name: "cashu.me",
  description: "A Cashu Wallet.",
  tagline:
    "A native wallet for iPhone and Android. Hold bearer ecash on your device, send with a tap, redeem to any Lightning address. No account.",
  url: "https://cashu.me",
  cta: "Open wallet",
  // Hero stage copy. `lead` sits under the headline on the first screen, so
  // it is one short line (the longer `tagline` above stays the metadata
  // description). `closing` is the two-tone line that lands under the hand
  // once the stage has played: the statement, then its consequence.
  hero: {
    lead: "The first one. Bearer ecash on iPhone, Android and the web. No account.",
    closing: ["In your hand.", "Not in an account."],
  },
  // The section straight after the hero: what "not in an account" means.
  // `title` is the same two-tone device as the hero's closing line, the
  // statement and then its counterpart. The second sentence of `description`
  // makes the same claim the privacy FAQ opens with, on purpose.
  noAccount: {
    title: ["Custodians see everything.", "A mint signs blind."],
    description:
      "A custodian logs every payment against your name. A mint signs your ecash blind, so it can't connect what you withdraw to what you spend.",
  },
  keywords: [
    "Cashu",
    "ecash",
    "bitcoin",
    "lightning",
    "privacy",
    "wallet",
    "open source",
  ],
  links,
  // The section that says the uncomfortable part out loud, after the ways
  // ecash moves. `title` is the two-tone device: the catch, then the exit.
  // `statement` is one short paragraph that lights up as it is read. It makes
  // no claim the page didn't already make: what you hold, how you leave, and
  // what you lose if a mint goes away.
  honestPart: {
    title: ["The mint holds the bitcoin.", "You can leave any time."],
    statement: [
      "You hold ecash, a claim on that bitcoin, and you can cash it out to any Lightning wallet whenever you want. Nobody has to approve it.",
      "If a mint shuts down, its ecash goes with it.",
      "So carry what you'd carry in a wallet, not what you'd keep in a bank.",
    ],
  },
  // Backup, the one text-and-media feature section left on the page.
  backup: {
    title: ["Lose the phone.", "Keep the cash."],
    description:
      "Twelve words back up your whole wallet. Restore it on any device.",
    videoSrc: "/videos/restore-light-v2.mp4",
    videoSrcDark: "/videos/restore-dark-v2.mp4",
    posterSrc: "/images/restore-light-poster-v2.jpg",
    posterSrcDark: "/images/restore-dark-poster-v2.jpg",
  } as Feature,
  // The closing section: the install paths again, and what makes starting
  // cheap. Each `proof` is a sentence that links to where it can be checked.
  start: {
    title: ["Three ways in.", "Nothing to sign up for."],
    proof: [
      { text: "Open source under MIT.", href: links.repo },
      { text: "Built on the Cashu NUTs spec.", href: links.spec },
    ],
  },
  tapToPay: {
    title: "Tap to pay.",
    description:
      "Hold your phone to theirs. The ecash moves over NFC in seconds, with no card network in between.",
    videoSrc: "/videos/tap-to-pay.mp4",
  },
  // The section after tap to pay: the other ways ecash moves. `title` is the
  // two-tone device again, statement then consequence. Its first half used to
  // open the first way's paragraph; it leads the section now, so it is said
  // once.
  movesLikeText: {
    title: ["Ecash is just text.", "Paste it anywhere."],
    ways: [
      {
        id: "message",
        title: "iMessage, SMS, Bluetooth, your group chat.",
        content:
          "If you can paste text there, you can send money there.",
        media: "screen",
        imageSrc: "/images/screen-imessage-light-v2.png",
        imageSrcDark: "/images/screen-imessage-dark-v2.png",
        imageWidth: 603,
        imageHeight: 1311,
        imageAlt:
          "iMessage thread: 'My share of dinner', then a Cashu token sent as a blue bubble, Delivered",
      },
      {
        id: "address",
        title: "Lightning, or a Bitcoin address.",
        content:
          "Request an exact amount, or hand out a Lightning address and get paid while you're offline.",
        media: "screen",
        imageSrc: "/images/receive-bitcoin-light-poster.jpg",
        imageSrcDark: "/images/receive-bitcoin-dark-poster.jpg",
        imageWidth: 720,
        imageHeight: 1566,
        imageAlt:
          "Receiving Bitcoin: 2,100 sats typed in, a Lightning invoice, then Payment Received",
        video: {
          src: "/videos/receive-bitcoin-light.mp4",
          srcDark: "/videos/receive-bitcoin-dark.mp4",
          seconds: 8,
        },
      },
    ] as Way[],
  },
  faqs: [
    {
      question: "How private is this?",
      answer:
        "The mint signs your ecash blind, so it can't link a withdrawal to a later spend. Ecash you send straight to someone never touches the mint. Moving money in or out over Lightning does show the mint the amount and the time.",
    },
    // Two questions used to sit here: what happens if a mint disappears, and
    // how this differs from a custodial wallet. Both are answered in the page
    // itself now (the honest part, and the no-account section), so the FAQ
    // keeps only what the sections above don't say.
    {
      question: "Can I back it up?",
      answer:
        "Yes. Your wallet comes from a 12-word seed, like a Bitcoin wallet, and restores on any device. Your mints and settings export as an encrypted file. There's also an iCloud backup, but it's new, so don't rely on it alone. Whoever has your backup has your money: store it safely.",
    },
  ] as { question: string; answer: ReactNode }[],
  footer: {
    tagline: "Bearer cash for the web.",
    attribution: "Open source under MIT.",
    copyright: "© 2026 cashu.me",
    columns: [
      {
        label: "Wallet",
        links: [
          { label: "iOS (TestFlight)", href: links.testflight },
          {
            label: "Android (Google Play)",
            href: links.googlePlayWeb,
            mobileHref: links.googlePlayMobile,
          },
          { label: "Browser", href: links.wallet },
        ],
      },
      {
        label: "Protocol",
        links: [
          { label: "Spec (NUTs)", href: links.spec },
          { label: "Source", href: links.repo },
          { label: "Docs", href: links.docs },
        ],
      },
      {
        label: "Community",
        links: [
          { label: "Nostr", href: links.nostr },
          { label: "X", href: links.twitter },
          { label: "Opencash", href: links.opencash },
        ],
      },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
