/**
 * The cloud library and every placement on the page, in one place.
 *
 * Assets are pre-cut cloud PNGs (Resource Boy cloud textures, see
 * public/images/clouds/) — the only source for cloud imagery on this site.
 * Served as responsive, pre-generated lossless WebP with PNG fallback.
 * next/image's lossy AVIF/WebP re-encoding visibly destroys
 * the soft alpha edges at these tiny display sizes (confirmed by decoding
 * the actual served AVIF bytes — same speckled-gray artifact users saw).
 * Keep the PNG masters; scripts/optimize-images.mjs generates the variants.
 *
 * Placement rules (the restraint that keeps this from becoming noise):
 *  - at most ~3 clouds visible per viewport-height on desktop
 *  - clouds live in gutters, beside headings, and at section seams —
 *    never behind running text or interactive targets
 *  - never the same variant twice within one viewport; flips add variety
 *  - `mobile: true` marks the small subset that renders below md
 *
 * Motion: one global scroll-progress value (0–1) drives two transforms per
 * instance, both keyed off (progress − anchor):
 *  - X drift: × DRIFT_RANGE × tier.depth — the original ambient horizontal wander.
 *  - Y parallax: × RISE_RANGE × tier.depth, sign-flipped — clouds rise up from
 *    below into their authored position as the page scrolls toward a section's
 *    anchor, then continue rising past/out as you scroll beyond it. Farther
 *    tiers travel less (smaller depth), nearer tiers travel more, same
 *    convention as the X drift.
 * `anchor` ≈ the page progress at which the section is centered.
 */

export type CloudVariant =
  | "cloud-01"
  | "cloud-02"
  | "cloud-03"
  | "cloud-04"
  | "cloud-05"
  | "cloud-06"
  | "cloud-07";

export type CloudTier = "far" | "mid" | "near";

export interface CloudPlacement {
  variant: CloudVariant;
  /** CSS offsets in % of the section box */
  top: string;
  left?: string;
  right?: string;
  /** display width in CSS px, at md and up */
  width: number;
  tier: CloudTier;
  flip?: boolean;
  /** render below md too (default: desktop only) */
  mobile?: boolean;
  /** width in CSS px below md, when mobile is true (default: same as width — set this whenever width is much larger than would fit a phone viewport) */
  mobileWidth?: number;
}

export interface SectionClouds {
  /** page scroll progress (0–1) at which this section is roughly centered */
  anchor: number;
  clouds: CloudPlacement[];
}

export const CLOUD_ASSETS: Record<
  CloudVariant,
  { src: string; w: number; h: number }
> = {
  // Source PNGs are pre-sized to ~2x each variant's largest on-page display
  // width (see public/images/clouds) and palette-quantized; kept `unoptimized`
  // so next/image's lossy AVIF/WebP transcode never touches the soft alpha.
  "cloud-01": { src: "/images/clouds/cloud-01.png", w: 760, h: 473 },
  "cloud-02": { src: "/images/clouds/cloud-02.png", w: 410, h: 194 },
  "cloud-03": { src: "/images/clouds/cloud-03.png", w: 520, h: 289 },
  "cloud-04": { src: "/images/clouds/cloud-04.png", w: 320, h: 182 },
  "cloud-05": { src: "/images/clouds/cloud-05.png", w: 320, h: 170 },
  "cloud-06": { src: "/images/clouds/cloud-06.png", w: 680, h: 441 },
  "cloud-07": { src: "/images/clouds/cloud-07.png", w: 440, h: 328 },
};

/** total X travel (px) of a depth-1 cloud across the full page scroll */
export const DRIFT_RANGE = 560;

/** total Y travel (px) of a depth-1 cloud per unit of scroll-progress delta */
export const RISE_RANGE = 1200;

export const TIERS: Record<
  CloudTier,
  { depth: number; opacity: number; blur: number }
> = {
  // No blur: a 0.6px blur on a cloud that moves every scroll frame made the
  // browser re-filter it every frame, for a softening nobody could see.
  far: { depth: 0.3, opacity: 0.68, blur: 0 },
  mid: { depth: 0.6, opacity: 0.85, blur: 0 },
  near: { depth: 1, opacity: 1, blur: 0 },
};

/** keyed by section id — <Section> and manual mounts look their sets up here */
export const SECTION_CLOUDS: Record<string, SectionClouds> = {
  // The hero is a pinned, viewport-high stage, so these offsets are shares of
  // one screen, not of a tall section: gutters only, clear of the centred
  // headline, the hand and the closing line. Because the stage stays pinned
  // while the page scrolls, the clouds keep rising through it.
  //
  // Anchors are absolute page progress, so they have to be re-derived whenever
  // a section above them is added, removed or resized. The rule: an anchor is
  // its section's centred progress (centre of the section at the centre of a
  // 1440 x 900 viewport, measured on the settled page) plus the lead its
  // clouds were authored with, which never changes: tap-to-pay +0.041,
  // backup +0.039, faq +0.009, and 0 for every section added in the story
  // redesign. Last re-derived when the page became the full four-act story.
  hero: {
    anchor: 0.04,
    clouds: [
      { variant: "cloud-03", top: "13%", left: "2%", width: 240, tier: "mid", mobile: true, mobileWidth: 96 },
      { variant: "cloud-05", top: "11%", right: "7%", width: 120, tier: "far", mobile: true, mobileWidth: 60 },
      { variant: "cloud-07", top: "60%", left: "5%", width: 200, tier: "mid" },
      // the signature: the large one, to the right of where the hand rests
      { variant: "cloud-01", top: "52%", right: "3%", width: 320, tier: "near", flip: true },
      { variant: "cloud-04", top: "84%", left: "21%", width: 95, tier: "far", flip: true },
    ],
  },
  // A centred column of copy with the diagram under it: both clouds stay out
  // in the gutters, one above the statement and one beside the diagram.
  // Neither renders below md, where the column fills the width and a cloud
  // would have nowhere to sit but behind the diagram's labels.
  "no-account": {
    anchor: 0.299,
    clouds: [
      { variant: "cloud-06", top: "4%", left: "5%", width: 150, tier: "far" },
      { variant: "cloud-02", top: "68%", right: "4%", width: 180, tier: "mid" },
    ],
  },
  "tap-to-pay": {
    anchor: 0.484,
    clouds: [
      { variant: "cloud-02", top: "2%", left: "5%", width: 205, tier: "far" },
      { variant: "cloud-01", top: "56%", left: "0.5%", width: 190, tier: "mid", flip: true, mobile: true, mobileWidth: 110 },
    ],
  },
  // A left-aligned statement over a list (left) and a screen (right). One
  // cloud takes the open sky to the right of the statement, the other sits
  // out in the left gutter below the list. Desktop only, like no-account.
  "moves-like-text": {
    anchor: 0.58,
    clouds: [
      { variant: "cloud-07", top: "1%", right: "5%", width: 190, tier: "mid" },
      { variant: "cloud-05", top: "80%", left: "0.5%", width: 95, tier: "far" },
    ],
  },
  // The quiet section: a statement at the left and a paragraph hung off the
  // right. One small cloud in the sky right of the statement, one in the
  // empty left column beside the paragraph. Desktop only.
  "honest-part": {
    anchor: 0.688,
    clouds: [
      { variant: "cloud-04", top: "2%", right: "6%", width: 120, tier: "far", flip: true },
      { variant: "cloud-06", top: "62%", left: "3%", width: 160, tier: "far" },
    ],
  },
  backup: {
    anchor: 0.822,
    clouds: [
      { variant: "cloud-03", top: "-5%", left: "1%", width: 140, tier: "mid", flip: true, mobile: true, mobileWidth: 80 },
      { variant: "cloud-06", top: "63%", right: "0.5%", width: 170, tier: "far" },
    ],
  },
  faq: {
    anchor: 0.867,
    clouds: [
      { variant: "cloud-04", top: "3%", right: "3%", width: 145, tier: "far", flip: true },
      { variant: "cloud-06", top: "68%", left: "4%", width: 82, tier: "far" },
    ],
  },
  // The closer is framed top and bottom by token rows, so its clouds sit in
  // the side gutters at mid height, level with the badges. Desktop only.
  start: {
    anchor: 0.93,
    clouds: [
      { variant: "cloud-07", top: "40%", left: "2%", width: 170, tier: "mid" },
      { variant: "cloud-05", top: "34%", right: "4%", width: 110, tier: "far" },
    ],
  },
  footer: {
    anchor: 1.0,
    clouds: [
      { variant: "cloud-02", top: "7%", right: "6%", width: 115, tier: "far" },
      { variant: "cloud-01", top: "38%", left: "2%", width: 205, tier: "mid", mobile: true, mobileWidth: 120 },
    ],
  },
};
