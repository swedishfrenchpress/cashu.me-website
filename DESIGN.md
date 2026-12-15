---
name: cashu.me
description: Bearer cash for the web — an open-source ecash wallet marketing site.
colors:
  sky-top: "#c9e2f5"
  sky-bottom: "#dcedf9"
  sky-mid: "#cfe5f7"
  ink: "#14181f"
  cashu-lilac-cta: "#5b46d4"
  scan: "#16a34a"
  inkwell: "#0a0a0a"
  specimen-cream: "#ffffff"
  paper: "#fafafa"
  ash-light: "#8a8a93"
  ash-dark: "#6b6b73"
  rule-dark: "#1f1f22"
  rule-light: "#e5e5e5"
  cashu-lilac: "#b4a7f5"
  cashu-lilac-deep: "#7a66e8"
typography:
  display-1:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 10vw, 10.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  display-2:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.2vw, 6.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.035em"
  display-3:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 3rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
  subhead:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.4vw + 0.5rem, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.3vw + 0.7rem, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.008em"
  body:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Azeret Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.1em"
  button:
    fontFamily: "Azeret Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.06em"
  badge-kicker:
    fontFamily: "Azeret Mono, ui-monospace, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.06em"
rounded:
  none: "0"
  focus: "2px"
  md: "8px"
  pill: "9999px"
spacing:
  gutter-sm: "1.5rem"
  gutter-md: "2.5rem"
  section-y-tight: "clamp(4rem, 8vw, 6rem)"
  section-y-base: "clamp(6rem, 12vw, 10rem)"
  section-y-wide: "clamp(8rem, 16vw, 14rem)"
  container-max: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.sky-mid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    typography: "{typography.button}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    typography: "{typography.button}"
  nav-bar:
    backgroundColor: "{colors.sky-mid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  chip:
    backgroundColor: "{colors.sky-mid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
    typography: "{typography.label}"
---

# Design System: cashu.me

## 1. Overview

**Creative North Star: "The Bearer Specimen"**

cashu.me is a specimen page for a piece of digital cash. Type is the artifact. The page reads like a museum caption: dispassionate, precise, large, asking the viewer to look without selling them anything. The visitor moves down the page the way you move down a printed broadsheet, not the way you scroll a feed.

The surface is a single continuous daylight sky: a near-flat blue gradient (`sky-top` → `sky-bottom`, deeper at the top of the page, palest behind the FAQ/footer) with a small library of photographic cloud cutouts instanced at small sizes as ambient decoration. Interactive surfaces — buttons, the nav, a handful of named illustration and card elements — carry a soft frosted-glass material: translucent, blurred, hairline-bordered. Everything else stays flat: type on sky, hairline rules, no ambient shadows. The specimen posture holds throughout: ink on sky, glass reserved for things you touch.

The aesthetic is editorial and committed, not enterprise. Restraint is the voice: generous whitespace, oversize display, mono labels for structural chrome. The single chromatic note is a soft lilac reserved for emphasis. The page rejects the dominant crypto-site reflexes: no neon-on-black, no chart-heavy dashboards, no consumer-fintech pastels, no bank navy-and-gold. Its one material departure from a flat, glassmorphism-free web is the frosted-glass recipe below, which is scoped to two named surfaces, not applied ambiently.

**Key Characteristics:**

- Editorial scale (hero headline up to 6.25rem, held to one line so the first screen also carries the lead and the install badges), tight tracking (`-0.035em` in mixed case), short leading (1 on every Display tier).
- One continuous daylight-sky surface page-wide; clouds are photographic cutouts, small, ambient, never the subject.
- Lilac accent used sparingly: CTA hover, link underlines, `::selection`. Never large fields.
- One shared frosted-glass recipe (§5 Buttons), reused verbatim on buttons and the nav bar: two named surfaces, one recipe, not two inventions.
- Native `<details>` accordion, native `<a>` rectangular buttons. No bespoke widgets where the platform suffices.
- Phone placeholders maintain device proportions (9:19.5); no skeuomorphic chrome.

**Retired ideas, not gaps to fill:** an earlier draft called for `[N]` bracketed index marks as protocol-citation eyebrows on every enumerating section, and a separate single glass-pill badge above the hero headline carrying the wordmark as an eyebrow. Neither shipped, and neither should be resurrected — see The No-Eyebrows Rule (§3) and Navigation (§5) for what actually ships in their place.

## 2. Colors

A single sky surface anchored by ink type and one chromatic accent. The palette is dispassionate; the lilac and the frosted-glass fills are the only places voice enters.

### The Sky Surface

- **Sky Top** (`#c9e2f5`) → **Sky Bottom** (`#dcedf9`): the page background is one near-flat vertical gradient across the whole document, deeper at the top (zenith) and palest at the bottom (horizon, behind the dense FAQ/footer). No photographic backdrop, no tiling imagery: the sky surface is a flat color field; the photography lives only in the small cloud cutouts.
- **Sky Mid** (`#cfe5f7`): the `--background` token — the fill color inside every frosted-glass surface (at partial opacity plus blur), and anywhere a single solid surface color is needed.
- **Ink** (`oklch(16% 0.015 260)` ≈ `#14181f`): foreground type on sky. 15.9:1 on Sky Bottom, 14.8:1 on Sky Top (AAA).
- Muted text: `oklch(42% 0.03 255)` ≥6.5:1 on sky (AA+). Hairlines/borders: `oklch(78% 0.035 240)`.

**The Ambient Sky Rule.** The sky is ambient, not the subject. Clouds are photographic cutouts (never cartoon/illustrated shapes) — a 7-shape library sourced *only* from Resource Boy's cloud textures (`/public/images/clouds`, placements in `src/lib/clouds.ts`; served `unoptimized` — next/image's AVIF/WebP re-encoding visibly destroys soft alpha edges at these sizes, the same reason the logo is served `unoptimized` too, see §5 Navigation). Sized larger on desktop (~80–380px) than on the small mobile subset (~50–200px, via each placement's `mobileWidth`). At most ~3 clouds visible per viewport-height; they live in gutters, beside headings, and at section seams — never behind running text or interactive targets; always `aria-hidden` + `pointer-events: none`. Motion is a single global scroll-progress value driving transform-only X drift and Y parallax; reduced-motion renders them static at their resting position (never removes them); below `md` only a small flagged subset renders, without drift. If a section reads "cloudy," the rule is broken.

**The Night Sky.** The dark theme follows the system preference (next-themes on `data-theme`, pre-paint script, no flash of the wrong theme) with a persistent manual override; nothing stored always means follow the OS. At night the sky collapses to one flat near-black field: `--sky-top` = `--sky-bottom` = `--background` = `oklch(13% 0.003 280)` (≈ `#070708`, lilac-tinted per the No-Pure-Black rule). The cloud library is theme-invariant: the cutouts are pure white + alpha, so the same PNGs serve both skies, dimmed to moonlit gray via `--cloud-filter: brightness(0.42)`. That value is a contrast ceiling, not taste: foreground over the densest cloud core (max alpha 242/255) is 5.4:1 at 0.42 and falls to 4.05:1 at 0.5 — never raise it past 0.45. On the night field: foreground 19.0:1, muted 7.5:1, Cashu Lilac 9.4:1, scan green 14.3:1. Theme switching flips CSS custom properties only — same image assets, no layout, no network.

### Primary

- **Cashu Lilac CTA** (`#5b46d4`): the accent for small text and interactive emphasis on the sky surface — ≥4.5:1 (AA) against both gradient ends.
- **Cashu Lilac Deep** (`#7a66e8`): 3.45:1 on sky — display-scale/graphic use only (≥24px), never small text on sky.
- **Cashu Lilac** (`#b4a7f5`): the dark-surface voice; the night theme's `--primary`/`--ring` (9.4:1 on the night field). Reserved for link underlines, CTA hover, and `::selection` on dark. Never used as a large color field.

### Neutral

- **Inkwell** (`#0a0a0a`): legacy dark-theme background from before the sky redesign, kept for documentation reference. The live night theme uses the lilac-tinted `oklch(13% 0.003 280)` set in `globals.css` (see The Night Sky).
- **Specimen Cream** (`#ffffff`) / **Paper** (`#fafafa`) / **Ash Light** (`#8a8a93`) / **Ash Dark** (`#6b6b73`) / **Rule Dark** (`#1f1f22`) / **Rule Light** (`#e5e5e5`): legacy dark-theme neutrals, kept for documentation reference alongside the token architecture.

### Named Rules

**The One Voice Rule.** Cashu Lilac is the sole chromatic note in the system. It appears on no more than ~5% of any given screen. Its rarity is the point.

**The Scan Color Exemption.** The `--scan` token (`#16a34a` on light / `#86efac` on dark) is the one sanctioned non-lilac chromatic. Nothing uses it at the moment: the custody comparison went to ink only. Keep it for a future "valid" or success mark, and nowhere decorative.

**The No-Pure-Black, No-Pure-White Rule.** Every surface and neutral tints toward a hue. The reference hue for neutrals is the sky's (~240–260): ink is `oklch(16% 0.015 260)`, muted/borders sit at hue 240–255. The dark set keeps its lilac-tinted values (`oklch(13% 0.003 280)` etc.).

## 3. Typography

**Display Font:** Manrope (Google Fonts, self-hosted at build time via `next/font/google`, weights 500/600). Fallback: `ui-sans-serif, system-ui, -apple-system`.
**Body Font:** Geist Sans (loaded via `geist/font/sans`). Distinct from the display face; weight and size still do the hierarchy work within it.
**Label/Mono Font:** Azeret Mono (loaded via `next/font/google`). Fallback: `ui-monospace, Menlo, monospace`.

**Character:** Manrope is a geometric sans with a clean, slightly rounded grotesque structure — legible and current without tipping into a technical or novelty register. It carries the editorial / specimen voice at large sizes through scale and tight tracking rather than an unusual letterform. Geist Sans carries body copy for its neutrality and readability at small sizes. Azeret Mono carries the protocol register without competing with either.

### Hierarchy

- **Display 1** (Manrope 500, `clamp(3.5rem, 10vw, 10.5rem)`, line-height 1, tracking -0.035em): The largest statement tier. Currently unused: the hero headline stepped down to Display 2 when the hero became a scroll stage (see Hero Stage, §5). The utility stays defined; if it is used again it stays mixed-case at this tracking, one per page.
- **Display 2** (Manrope 500, `clamp(2.5rem, 6.2vw, 6.25rem)`, line-height 1, tracking -0.035em): Section headings ("What's different.", "Who holds the bitcoin."), and the hero `<h1>`. The hero runs it uppercase with loosened tracking (`-0.015em`) and one extra cap, `min(6.2vw, 11svh)`, so a short viewport can't let the headline push the lead and the install badges off the first screen. Both are one-off overrides at that call site, not changes to the shared tier.
- **Display 3** (Manrope 500, `clamp(1.75rem, 3vw, 3rem)`, line-height 1, tracking -0.03em): Sub-section / smaller display moments, including the hero's closing line and the titles in the Moves Like Text list.
- **Lead** (Geist Sans 400, `clamp(1.25rem, 1.3vw + 0.7rem, 1.625rem)`, line-height 1.5, tracking -0.008em): Standalone introductory paragraphs after a Display heading. Capped at 48-55ch.
- **Subhead** (Manrope 500, `clamp(1.125rem, 1.4vw + 0.5rem, 1.5rem)`, line-height 1.3, tracking -0.015em): The one display-face step below Display 3 — section sub-headings that need Manrope's voice at body-adjacent scale.
- **Body** (Geist Sans 400, 1.0625rem, line-height 1.6): Pillar / column / accordion prose. Capped at 65ch. Shipped as `type-body-lg`.
- **Label** (Azeret Mono 400, 0.75rem, letter-spacing 0.1em, uppercase): Structural labels — footer column headers (WALLET / PROTOCOL / COMMUNITY), the footer copyright line, and chip/badge text.
- **Button** (Azeret Mono 500, letter-spacing 0.06em, uppercase): The label face for every CTA, outline button, and the two label rows inside the App Store / Play Store / Browser badges. Sized by the consuming component, not by the utility.

### Named Rules

**The Specimen Scale Rule.** The opening hero headline (currently "A Cashu Wallet.", `siteConfig.description`) is the page's apex statement, and it is uppercase: no other heading on the page is. It is set at Display 2, sharing the section headings' size on purpose, because the first screen has to hold the whole pitch (what it is, one line of why, three ways to install) above the fold. Display 1 is held in reserve above it and no element in the body of the page reaches that size.

**The Wordmark Tier.** Retired. The giant "cashu.me" sign-off in the footer was removed; the footer ends on its one-line tagline. `type-wordmark` stays in `globals.css` unused (it is no longer a documented token), and nothing on the page sits above Display 1.

**The Balanced Wrap Rule.** All headings carry `text-wrap: balance`. All long-form prose carries `text-wrap: pretty`. The page never ships a heading with an orphaned single word on the last line if the browser can prevent it.

**The Mono-as-Structure Rule.** Mono is structural, not decorative. It appears on button labels, the install badges, and the footer's column heads and copyright line. It does NOT appear on body prose or headings. Decorative mono is costume.

**The Button-Label Rule.** Azeret Mono carries every button label on the page: the header CTA, the mobile-drawer wallet link, and the App Store / Play Store / Browser badges. Tracking is `0.06em` (looser than `type-label`'s `0.1em` so labels feel tappable rather than read as eyebrows), at weight 500 versus the label rule's 400.

**The No-Eyebrows Rule.** No `[N]` bracketed index marks, and no tiny uppercase tracked kicker above every section. `Section.tsx` supports an `index` prop for exactly this pattern; no live section passes one. This is a settled preference, not an oversight — do not add index marks or eyebrows to "finish" a section that doesn't have one.

**The Fallback Rule.** While Azeret Mono loads, mono text renders in "Azeret Mono Fallback": a local monospace (Menlo, DejaVu Sans Mono or Courier New) scaled to Azeret's advance width, so labels and badges keep their exact width when the real font swaps in. It is a loading stand-in, not part of the type system.

## 4. Elevation

Two elevation languages coexist deliberately: flat-by-default for structural surfaces, and one shared frosted-glass recipe for interactive/illustrative ones.

**Flat surfaces**: sections, prose, hairline rules — no shadow, no blur. Depth comes from surface inversion (dark vs light section, where used) and 1px hairline rules, never from ambient shadow.

**Glass surfaces**: buttons and the nav bar. See §5 Buttons for the exact recipe. This is the one sanctioned elevation exception beyond physical-object mockups.

**Physical-object surfaces**: the hero photograph (a hand holding the phone) carries a deep ambient shadow because it depicts a physical object, not a UI surface. Used at most once per section.

### Named Rules

**The Flat-by-Default Rule.** Sections, prose, and hairline rules are flat at rest. Shadows are reserved for the frosted-glass recipe (interactive/illustrative surfaces) and for physical-object depictions (phones, banknote-style mockups). Never decorative elsewhere.

## 5. Components

### Buttons

Buttons carry a soft, slightly-rounded (`rounded-lg`, 8px) frosted-glass surface: translucent `background/55` fill, `backdrop-blur-lg` (16px), a soft hairline border (`border-glass-border`: white/50 on daylight, white/14 on night), an inset top highlight plus a diffuse drop shadow (`shadow-[var(--glass-shadow)]`: sky-blue-tinted on daylight, black on night), `--foreground` text. Hover deepens the fill (`background/75`) and brightens the border (`glass-border-strong`: white/70 daylight, white/22 night). Three roles, distinguished by surface treatment, not shape:

- **CTA (primary)**: The frosted-glass treatment above. Used at most once per section for the primary action (header nav CTA, mobile drawer CTA).
- **Outline**: Transparent fill, hairline border in `--border`, hover lifts border to `foreground/40` and tints background to `foreground/5`. Used adjacent to CTAs for secondary actions ("View source").
- **Ghost / Link**: Text-only affordances. Ghost picks up a subtle background tint on hover; Link underlines.

Press feedback is on press, not release: every button and badge settles to `scale(0.97)` in 100ms and springs back over 250ms; header icons and the theme switch go to `0.92` the same way. None of it under reduced motion.

The glass gives way when it hurts reading: under `prefers-reduced-transparency` every glass surface drops its blur and turns solid sky; under `prefers-contrast: more` its hairline becomes a real ink border. Switching light and dark cross-fades the whole page over 280ms (a view transition) instead of jumping, and cuts straight over under reduced motion.

Touch target: 44px minimum height on every button (`h-11`); the App Store / APK / Browser badges run taller at `h-16` since they carry a two-line label. Padding varies by size.

This is the site's one shared glass recipe — reused verbatim, not reinvented per surface, by:
- The header nav bar (see Navigation) — the one surface that extends it, with a full-pill radius and a navbar-only `--glass-sheen` highlight.

### Chips

Tag chips are cosmetic enumerations, never state-bearing. The facts in custody-comparison ("What it knows about you") are not chips at all: plain small lines of text.

### Cards / Containers

The system avoids cards: section bodies are not cards, pillar items are not cards, they're vertical compositions separated by 1px hairline rules. There is no card container on the page. The bento grid that once held three frosted-glass cards is gone: its custody comparison became the No Account section and its two screenshot cards became the Moves Like Text list (both below). Any card-like container added later must be flat, hairline-bordered, and never nested; the glass recipe does not extend to containers.

### Inputs

No input components exist yet. When they arrive: stroke-only (hairline border), no fill, focus state inverts the stroke to Cashu Lilac.

### Focus

One uniform keyboard-focus treatment across every interactive element (`a`, `button`, `[role="button"]`, `summary`, Radix collection items): a 2px `--ring` outline at `outline-offset: 4px`, with a 2px corner radius (`rounded.focus`) so the ring reads as a rounded rectangle rather than a hard box. The 2px radius is deliberate and sits outside the surface radius scale — it belongs to the ring, not to any surface. Keyboard users never see a browser-blue default.

### Navigation

The header is a floating glass bar, a fully-round pill (`rounded-full`), not an edge-to-edge strip: inset from the top and sides (1rem, plus the safe-area inset on notched phones; capped at `max-w-5xl`, centered), carrying the frosted-glass recipe from Buttons above **plus** a navbar-only glossy sheen. The sheen is a fixed diagonal light band (`--glass-sheen`, defined per theme in `globals.css`) drawn over the frosted surface via a `::before` overlay, so more of the frosting reads — brighter on daylight, subtler on the night surface. This is the one place the shared recipe is intentionally extended: the navbar is the distinguished chrome. The sheen stays navbar-only — do not spread it to buttons, badges, cards, or chips. It's present from first paint — not scroll-gated — and past 20px of scroll it intensifies slightly (`background/55`→`/75`, border `glass-border`→`glass-border-strong`), reusing the button's own hover tokens rather than inventing new ones. The brand lockup is a 28px monogram square (the transparent pixel-art Cashu mark, served `unoptimized` via next/image — see The Ambient Sky Rule) next to the wordmark "cashu.me" in Manrope 500, uppercase, tracking `0.14em`. Links are foreground/70%, hover full foreground. The right-aligned CTA sits inside the nav pill at all times; below `lg` it collapses to a `MobileDrawer` trigger. The theme toggle (a sun/moon icon button switching light ↔ dark, see The Night Sky) sits with the external icon links on desktop and beside the drawer trigger below `lg`; until first use the site follows the system preference.

### Hero Stage

The hero (`hero.tsx`) is a scroll stage: a 260svh track holding a sticky, viewport-high frame. One scroll-progress value (0 at the top of the page, 1 as the frame releases) drives everything in it, in this order:

- **0 to 0.2**: the first screen lifts away. It is complete on its own: the headline, one line of lead (`siteConfig.hero.lead`), and the three install badges, with the hand photograph peeking at the fold. The scroll is the payoff, never a gate in front of the pitch or the install paths.
- **0 to 0.5**: the hand rises to centre stage.
- **0.1 to 0.4, then continuing**: three rows of oversized token text (`hero-token-rows.tsx`, Azeret Mono at 10svh, foreground at 5%, the `cashuB` prefix in lilac at 30%, kept faint so it reads as texture) arrive behind the hand and travel against each other. The hand is holding the thing the text is. The text is decoration shaped like a token, not a spendable one.
- **0.62 to 0.8**: the closing two-tone line (`siteConfig.hero.closing`) lands under the hand: the statement in foreground, its consequence at 45%. Currently "In your hand. / Not in an account."

The track pulls itself up by `--header-height`, which the header is pinned to, so the frame starts at the very top of the page with the nav pill floating over it. Reduced motion gets no pinning and no scroll link: the first screen sits in normal flow and the frame below it shows the finished composition. Below `lg` nothing changes structurally; sizes come from `svh` and `vw` clamps.

**The Stage Layer Rule.** Anything in the stage that moves with the scroll is drawn once and then only repositioned. Motion writes a plain 2D transform per frame, which the browser does not promote by itself, so each moving element that is large (the token rows, the hand photo) carries `will-change: transform` on a wrapper its own size. Nothing in the stage uses a large `blur()` (the haze behind the hand is a radial gradient), no element is left with `filter: blur(0px)` after its entrance (the reveal ends with the filter removed), a group that fades in never starts at exactly opacity 0 (0.01, so its layers exist before they are needed), and the first screen is set to `visibility: hidden` once it has faded. The budget is 8.3ms a frame (120Hz), measured with a scripted scroll; the reasons for each line are in the comments beside it.

### No Account

The section straight after the hero (`no-account.tsx`). The hero closes on "not in an account"; this says what that means. A centred column: a Display 2 statement in the hero's two-tone device (statement in foreground, counterpart at 45%, each half its own block so neither wraps into the other; currently "Custodians see everything. / A mint signs blind."), one Lead paragraph capped at 52ch, then the custody comparison: one day of payments, side by side. The custodian ("Custodian" against "Cashu") logs who and how much under Alice's login, and a web of everyone Alice pays builds up under it in fine ink lines, every line ending at "Alice"; the mint logs a time and a muted "Valid", and its tokens stay loose dots. Everything is ink at low alpha: no accent colour, no pills. Each payment's beat runs row, line, person, fact; the loop ends with one fade of the whole picture, never by playing back. The section is flat: no card, no border. The comparison is the page's argument, so it has the page's width to itself. It is centred on purpose: it continues the hero's centred closing line, and the section after it is a left-text, right-media pair, so the same layout never appears twice in a row. The second sentence of its paragraph makes the same claim the privacy FAQ opens with; keep the two in step.

### Moves Like Text

The section after tap to pay (`moves-like-text.tsx`): the other ways ecash moves. A left-aligned Display 2 statement in the two-tone device (currently "Ecash is just text. / Paste it anywhere."), then a two-column body: the ways as a list on the left, each a Display 3 title over a Body paragraph, with no dividers between them, and the matching screen on the right (a whole phone screen, or a bottom sheet at its own size), cross-fading on opacity and a small rise.

The list tours itself. Only the active way has a rule, so the one line on the list is the timer. It fills left to right over six seconds, or over the clip's length when the way plays one (`animate-dwell`, transform only) and the end of that fill is what advances the list, so the line and the timing cannot disagree. The tour runs only while the section is on screen, pauses while the pointer or keyboard focus is on the list, and stops for good the first time someone picks a way; from then on the active rule is simply solid. Under reduced motion it never starts. Both paragraphs stay visible at all times and only emphasis moves (an unselected title drops to 50%, its paragraph to the muted token and never lower, because it is still content to read), so nothing changes height and nothing below shifts. Each way is a real `<button aria-pressed>`.

### The Honest Part

The quiet section (`honest-part.tsx`), after Moves Like Text: the mint holds the bitcoin, and what that does and does not mean. A left-aligned Display 2 statement in the two-tone device (currently "The mint holds the bitcoin. / You can leave any time."), then one paragraph hung off the right of the grid (columns 5 to 12) at a one-off statement size between Subhead and Display 3. No media. Every sentence in it is re-cut from copy the page already carried; it makes no new claim, and it carries the custodial-honesty rule from PRODUCT.md.

The paragraph fills with ink as it is read: set once at 45%, with an identical full-ink copy on top uncovered from the top down by scroll, through a soft 4rem edge. The uncovering is two counter-moving transforms (a clipping box slides up while the copy inside slides down by the same amount), never a per-frame mask or colour change, so the text is drawn once. Under reduced motion there is no second copy and the paragraph is simply in full ink.

### Start

The closer (`start.tsx`), after the FAQ and before the footer. A centred Display 2 two-tone statement (currently "Three ways in. / Nothing to sign up for."), the three install badges, and two proof sentences that each link to where they can be checked, as plain underlined links. No token text behind it: the motif stays in the hero.

### The Page Arc

The page is a story in four acts, in this order: what it is (Hero Stage), why it's different (No Account, tap to pay, Moves Like Text), why it's safe to try (The Honest Part, backup), and how to start (FAQ, Start). Every section heading except the FAQ's uses the two-tone device: a statement in foreground, its consequence or counterpart at 45%. The FAQ keeps only questions the sections don't already answer.

### Store Badges

The hero, the closing section and the mobile drawer use monochrome icon + two-line-label chips for TestFlight, Google Play, and the browser (`<AppStoreBadge>`, `<GooglePlayBadge>`, `<BrowserBadge>`). All three are sized at `h-16`, use the frosted-glass recipe from the button system (see Buttons above), and nudge up on hover (`-translate-y-0.5`).

The custom badges use a fixed label pair: an 11px muted kicker (`badge-kicker`) over an 18px store name, both Azeret Mono 500 at `0.06em`, both uppercased by `type-button`. The kicker names the action and the second row names the destination — "DOWNLOAD BETA ON / TESTFLIGHT" and "NO INSTALL / BROWSER". Neither size is on the display type ramp; they belong to this component. Google Play links to the app listing on mobile devices and the testing opt-in page on the web.

### Accordion

Native `<details>` / `<summary>`. Each item is separated by a 1px top hairline. A `+` icon on the right rotates 90° and collapses vertically into a `−` on open. No animated height; the open/close transition is purely the icon rotation. Body text appears below the summary at body size, capped at 65ch.

## 6. Do's and Don'ts

### Do

- **Do** keep Cashu Lilac at ≤5% of any screen. Its rarity is the point.
- **Do** keep the frosted-glass recipe to its two named surfaces (buttons, nav pill): one recipe, reused verbatim, not reinvented per component. The lone sanctioned extension is the nav pill: fully-round plus a navbar-only `--glass-sheen` highlight (see §5 Navigation). Buttons stay plain.
- **Do** use native `<details>` for accordions, `<a>` for buttons, `<section data-theme>` for theme scope. Lean on the platform.
- **Do** cap body lines at 65ch using `max-w-[65ch]`. Cap lead lines at 48–55ch.
- **Do** use `text-wrap: balance` on headings and `text-wrap: pretty` on prose.
- **Do** keep the navbar a floating glass bar (see §5 Navigation), a fully-round pill carrying the shared recipe plus its own `--glass-sheen` highlight, inset from the viewport edges, not edge-to-edge.
- **Do** serve any transparent pixel-art or soft-alpha PNG (logo, clouds) via next/image with `unoptimized` — its optimizer flattens alpha to black otherwise.

### Don't

- **Don't** use neon-on-black crypto colors. No electric green/blue/orange neon, no 3D rendered logos, no futurist UI.
- **Don't** use consumer-fintech pastels, friendly mascots, or gradient illustrations à la Cash App / Venmo / Revolut. The single page-wide sky gradient and its photographic cloud cutouts are the one sanctioned pastel-field exception — no additional pastel fields, no illustrated/cartoon clouds, no further gradients.
- **Don't** lean on bank navy + gold institutional gravitas. Wrong register entirely.
- **Don't** use Web3 / DeFi maximalism: rainbow accents, dashboard-heavy charts, chart-driven hero treatments, or glass used decoratively/everywhere. The one shared frosted-glass recipe on its two named surfaces is the scoped exception, not license for ambient glass.
- **Don't** use card grids with icon + heading + subtitle templates. Sections are typographic compositions, not cards, with no exception: the bento grid that used to be one has been retired.
- **Don't** use em dashes (`—` or `--`) in user-facing copy. Use commas, colons, semicolons, periods, or parentheses.
- **Don't** use `background-clip: text` gradient text or border-left side stripes.
- **Don't** use display fonts other than Manrope. No Switzer, no Satoshi, no Inter for display. Geist Sans is the body face; it does not appear on display or label runs. Azeret Mono is permitted only on labels and button labels, never on display or body.
- **Don't** use Cashu Lilac (`#b4a7f5`) for text on white. Switch to Cashu Lilac Deep (`#7a66e8`) when on Specimen Cream.
- **Don't** apply ambient shadows to flat surfaces. The only sanctioned exceptions are the frosted-glass recipe and physical-object mockups (phones, banknote-style), used at most once per section for the latter.
- **Don't** ship a heading without `text-wrap: balance` or prose without `text-wrap: pretty`.
- **Don't** redefine tokens at the call site. New utilities go through the `@theme inline` block in `globals.css`.
- **Don't** add `[N]` index marks or a tiny uppercase kicker above a section to "finish" it. See The No-Eyebrows Rule (§3) — their absence is deliberate.
- **Don't** claim "self-custodial" or "no custodian." Cashu is custodial: mints hold the underlying bitcoin. The accurate framing is bearer ecash plus unconditional withdrawal to any Lightning address. Candor is the brand; overclaiming corrodes it.
