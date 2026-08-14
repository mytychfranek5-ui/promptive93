import type { DesignStyleSpec } from "./types";

export const minimalism: DesignStyleSpec = {
  slug: "minimalism",
  displayName: "Editorial Minimalism",
  tagline: "Extreme Swiss-editorial restraint where type IS the design",
  oneLineDNA:
    "One typeface in two weights, one accent color, 90% whitespace, massive tight-tracked headlines, zero decoration — everything else is subtracted until nothing more can be removed without losing meaning.",
  immediateRecognitionCues: [
    "Massive display headlines (96-200px) in a Neue Haas Grotesk / Söhne / Inter Tight",
    "Pure white #FFFFFF or pure near-black #0A0A0A background — nothing else",
    "Exactly ONE accent color used only for primary CTA and ONE highlighted phrase per page",
    "90%+ negative space — content fills 5-8 of 12 grid columns",
    "Numbered section labels (01 / 02 / 03) beside every major section",
    "Zero shadows, zero gradients, zero rounded corners over 4px",
    "Text buttons with hairline underlines that grow on hover",
    "Persistent metadata (timestamp, location, coordinates) in header/footer corners",
    "Kinetic typography — hero letters animate in one-by-one",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Rauno Freiberg",
        url: "rauno.me",
        why: "Reference-grade editorial minimal portfolio",
      },
      {
        name: "Kanye Yeezy site (Balenciaga era)",
        url: "yeezy.com",
        why: "Ultra-minimal single-image landing",
      },
      {
        name: "Apple product pages",
        url: "apple.com/iphone",
        why: "Pro minimalism with massive type",
      },
      {
        name: "Studio Feixen",
        url: "studiofeixen.ch",
        why: "Swiss editorial minimalism master class",
      },
      {
        name: "Weblium minimalist showcase",
        url: "weblium.com",
        why: "Multiple minimal templates",
      },
    ],
    searchTerms: [
      "Awwwards: minimal portfolio 2025",
      "Land-book: minimalist landing",
      "Godly: swiss minimal",
      "Dribbble: editorial typography site",
      "Behance: brutalist minimal",
      "SiteInspire: minimalist",
    ],
  },

  colorSystem: {
    philosophy:
      "Three colors, total. Background + text + accent. The accent is used sparingly — once or twice on the page maximum. Every additional color is a failure of restraint.",
    tokens: [
      {
        name: "--min-bg",
        hex: "#FFFFFF",
        role: "canvas",
        usage: "body background (or #0A0A0A for dark)",
      },
      {
        name: "--min-text",
        hex: "#0A0A0A",
        role: "primary text",
        usage: "all body and heading text (or #F5F5F5 for dark)",
      },
      {
        name: "--min-muted",
        hex: "#6B6B6B",
        role: "meta text only",
        usage: "section numbers, captions, footer meta — sparingly",
      },
      {
        name: "--min-hairline",
        hex: "#E5E5E5",
        role: "divider",
        usage: "1px lines only when semantically needed (or #262626 dark)",
      },
      {
        name: "--min-accent",
        hex: "#FF5A47",
        role: "the ONE accent",
        usage: "primary CTA fill + one highlighted phrase per page — never anywhere else",
      },
    ],
    palettesDontUse: [
      "Any secondary accent",
      "Gradients",
      "Muted variants of the accent (only one hex for accent, no lighter/darker)",
      "Colored borders",
      "Colored shadows",
    ],
  },

  typography: {
    philosophy:
      "Type IS the design. One family, two weights. Massive display, generous leading, tight tracking on headlines.",
    display: {
      family: "'Inter Tight', 'Söhne', 'Neue Haas Grotesk', system-ui, sans-serif",
      weight: 500,
      tracking: "-0.035em",
    },
    body: {
      family: "'Inter Tight', 'Söhne', system-ui, sans-serif",
      weight: 400,
      size: "17px",
      leading: 1.65,
    },
    rules: [
      "H1 minimum 96px on desktop, use clamp(56px, 10vw, 160px)",
      "H2 clamp(40px, 6vw, 88px), tracking -0.025em",
      "Body 17px, leading 1.65 — never smaller",
      "Only TWO weights total on the page (Regular 400 + Medium 500) — no bold, no light",
      "Meta labels (section numbers, footer meta) at 13px weight 500",
      "No italics anywhere except for genuine editorial emphasis",
      "No small-caps, no all-caps except tiny meta labels",
    ],
  },

  spacing: {
    philosophy:
      "Extreme. Whitespace is the primary design element. Sections separated by whitespace, never by dividers.",
    unit: "8px baseline but sections operate at 160px+",
    sectionPadding: "160-240px vertical desktop, 96-120px mobile",
    density: "Extreme restraint — 90%+ negative space.",
    rules: [
      "Content fills 5-8 of 12 grid columns — never full-width text blocks (line length matters)",
      "Section gap minimum 160px",
      "No card padding under 40px",
      "Hero has 40vh of empty space above the headline",
      "Never fill horizontal viewport edge-to-edge with content (except full-bleed editorial images)",
    ],
  },

  layout: {
    philosophy:
      "Left-aligned or dramatically asymmetric. Strict 12-column grid, deliberately under-filled.",
    heroPattern:
      "Left-aligned headline dropping down from a large top margin. Section number (01) above. Meta text (year, category) in the opposite corner. No hero image OR one full-bleed editorial image below the fold.",
    sectionCompositionRules: [
      "Every section prefixed with a section number (01 / 02 / 03) at 13px weight 500 muted",
      "Two-column layouts use dramatic asymmetric proportions (7:5, 8:4)",
      "Images are full-bleed OR live in a specific column, never centered thumbnails",
      "Feature lists as text blocks, never card grids",
      "Testimonials as pull quotes with hairline dividers above and below",
    ],
  },

  components: {
    button:
      "TWO styles only. Style A: text with hairline 1px underline that grows on hover + trailing → arrow that slides right. Style B: rectangular solid accent-color block, sharp corners (0-2px radius), medium weight, uppercase optional. No third style.",
    card: "No cards. Use text blocks with hairline dividers instead. If a card is truly required, it's a bordered rectangle with 1px hairline border, 40-64px padding, no shadow, no radius (or 2-4px max).",
    input:
      "Bare text input with a hairline bottom border only. Focus: border thickens to 2px. No fill, no radius, no chrome.",
    nav: "Text links spaced generously with 32-48px gap. No chrome, no background, no borders. Active link gets a hairline underline. No hamburger unless mobile.",
    hero: "Left-aligned massive headline with generous top space. Section 01 label above. One-line supporting text under headline. One text-button CTA with hairline underline. Optional: a stat or timestamp in the opposite corner.",
    footer:
      "Sparse — column of text links + persistent metadata (year, city, coordinates). Hairline top border. No newsletter form, or if present, bare input with hairline border.",
  },

  iconography:
    "Almost none. If used, thin-line 1px stroke, single accent color or currentColor, at 16-20px. Never decorative — only when the icon carries meaning (external link, arrow, download).",
  illustrations:
    "None. Editorial photography only — full-bleed, high-contrast, monochromatic or duotone treatment. If no photography, the page carries itself on type alone.",
  imageTreatment:
    "Full-bleed edge-to-edge OR strictly gridded (occupies specific columns). Monochromatic or duotone. Never framed in a card. Never with a caption overlay — captions are separate meta text below.",
  backgroundTreatment:
    "Pure white #FFFFFF (or pure #0A0A0A dark). NO textures, NO patterns, NO gradients, NO images behind content. The background is a canvas, not a design element.",

  animation: {
    philosophy: "Purposeful and rare. Kinetic type on entrance. Everything else is calm.",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    duration: "240-400ms, occasional 600-800ms for entrance",
    signatureMotions: [
      "Hero headline: each word/letter enters with a staggered fade + slight translateY(20px), 80-120ms stagger",
      "Text buttons: underline grows from left → right on hover (transform-origin: left; scale-x)",
      "Text buttons with arrows: arrow slides right on hover (gap increases from 8px → 16px)",
      "Section entrance: fade + slight translateY(30px), triggered when 20% visible",
      "Horizontal scroll section: for one gallery or index only, using scroll-snap",
      "No parallax, no floating elements, no continuous animations except a slowly-ticking timestamp",
    ],
  },

  interactions: {
    cursor:
      "Default cursor. Or a bespoke thin crosshair on canvas-heavy sections. Never a large custom cursor.",
    hover: "Underlines grow. Arrows slide. Text darkens by ~5% opacity change. Nothing else.",
    scroll:
      "Content reveals on scroll with fade + small y-offset. One horizontal-scroll section maximum.",
    micro: [
      "A live-updating timestamp in the header (updates every second)",
      "Word count / read-time indicators for long-form content",
      "Section indicator on the left rail (numbered dots)",
      "Cursor-hover reveals hidden meta on specific words (link previews)",
    ],
  },

  dontDo: [
    "❌ NEVER add decoration for its own sake — every pixel earns its place",
    "❌ NEVER use more than ONE accent color",
    "❌ NEVER use more than TWO font weights on the page",
    "❌ NEVER use shadows",
    "❌ NEVER use gradients",
    "❌ NEVER use radius > 4px (except intentional single element like a rounded button on a serious brand)",
    "❌ NEVER use illustrations, stock photography, emoji icons, or graphic ornaments",
    "❌ NEVER center-align long text blocks (line length matters)",
    "❌ NEVER a hero with 'get started' + 'learn more' CTA pattern",
    "❌ NEVER a three-column feature grid",
    "❌ NEVER a card with a shadow",
    "❌ NEVER card grids for testimonials — use pull quotes with hairlines",
    "❌ NEVER hero background image with dark overlay — the page has no hero image OR one full-bleed editorial one",
    "❌ NEVER 'let's chat!' friendly language — editorial-serious voice only",
    "❌ NEVER Tailwind default palette or shadcn defaults",
  ],
  mustDo: [
    "✓ Body background pure #FFFFFF (or pure #0A0A0A)",
    "✓ ONE typeface in exactly TWO weights",
    "✓ ONE accent color used exactly twice on the page (primary CTA + one highlighted phrase)",
    "✓ Every major section prefixed with a section number label (01, 02, 03) at 13px weight 500 muted",
    "✓ H1 minimum 96px on desktop, tracking -0.035em, leading 0.95",
    "✓ Hero has 40vh of empty space above the headline",
    "✓ At least one persistent metadata element in a corner (timestamp, coordinates, city, year)",
    "✓ Kinetic-type entrance on the hero headline (staggered word/letter fade-in)",
    "✓ Text buttons with hairline underlines that grow on hover",
    "✓ One horizontal-scroll gallery or index section",
  ],
  commonAIMistakes: [
    {
      mistake: "Adds shadows, gradients, or rounded cards for 'polish'",
      fix: "REMOVE all shadows, gradients, radius over 4px. Restraint IS the polish.",
    },
    {
      mistake: "Uses multiple accent colors + gray borders + hover color-shifts",
      fix: "Strip to one accent, one text color, one background. Nothing else.",
    },
    {
      mistake: "Puts hero text at a normal size like 48px",
      fix: "Hero MUST be 96px+ on desktop. Use clamp(56px, 10vw, 160px).",
    },
    {
      mistake: "Fills the page with content edge-to-edge",
      fix: "Content fills 5-8 of 12 grid columns. Whitespace is the design.",
    },
    {
      mistake: "Adds decorative icons or illustrations",
      fix: "Remove all decoration. Type carries the page.",
    },
    {
      mistake: "Creates a card grid for features/testimonials",
      fix: "Use text blocks with hairline dividers, or pull quotes. No cards.",
    },
    {
      mistake: "Skips the section numbers",
      fix: "Every major section needs 01 / 02 / 03 label at 13px weight 500 muted — this is the editorial tell.",
    },
  ],

  starterCSS: `/* ═══ EDITORIAL MINIMALISM DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  --min-bg: #FFFFFF;
  --min-text: #0A0A0A;
  --min-muted: #6B6B6B;
  --min-hairline: #E5E5E5;
  --min-accent: #FF5A47;
  --min-space-section: 200px;
  --min-space-hero-top: 40vh;
}
@media (prefers-color-scheme: dark) {
  :root { --min-bg: #0A0A0A; --min-text: #F5F5F5; --min-muted: #999; --min-hairline: #262626; }
}

* { box-sizing: border-box; -webkit-font-smoothing: antialiased; }

body {
  margin: 0;
  background: var(--min-bg);
  color: var(--min-text);
  font-family: 'Inter Tight', 'Söhne', 'Neue Haas Grotesk', system-ui, sans-serif;
  font-weight: 400;
  font-size: 17px;
  line-height: 1.65;
  font-feature-settings: "ss01", "cv11";
}

h1, h2, h3, h4 {
  font-family: inherit;
  font-weight: 500;
  color: var(--min-text);
  margin: 0;
}
h1 {
  font-size: clamp(56px, 10vw, 160px);
  letter-spacing: -0.035em;
  line-height: 0.95;
}
h2 {
  font-size: clamp(40px, 6vw, 88px);
  letter-spacing: -0.025em;
  line-height: 1.0;
}
h3 { font-size: clamp(24px, 3vw, 40px); letter-spacing: -0.02em; line-height: 1.15; }

/* Section — huge padding and left-aligned max-width */
.section {
  padding: var(--min-space-section) 6vw;
  max-width: 1600px;
  margin: 0 auto;
}
.section-num {
  display: block;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--min-muted);
  margin-bottom: 32px;
}
.section-num::before { content: attr(data-n) " / "; }

.hero {
  min-height: 100vh;
  padding: var(--min-space-hero-top) 6vw 120px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

/* THE accent — used sparingly */
.accent { color: var(--min-accent); }

/* Hairline divider */
.hairline { border: 0; border-top: 1px solid var(--min-hairline); margin: 64px 0; }

/* Text buttons — hairline underline that grows */
.btn {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  padding: 0 0 4px;
  border: 0;
  background: none;
  color: var(--min-text);
  font-family: inherit;
  font-size: 17px;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  transition: gap 300ms cubic-bezier(0.4,0,0.2,1);
}
.btn::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: var(--min-text);
  transform: scaleX(1);
  transform-origin: left;
  transition: transform 400ms cubic-bezier(0.4,0,0.2,1);
}
.btn:hover { gap: 18px; }

.btn--arrow::before { content: ''; }
.btn--arrow { padding-right: 24px; }
.btn--arrow::after { right: 24px; }
.btn::before {
  content: '→';
  position: absolute;
  right: 0;
  transition: transform 400ms cubic-bezier(0.4,0,0.2,1);
}
.btn:hover::before { transform: translateX(6px); }

/* Solid accent button (used max ONCE per page) */
.btn--solid {
  display: inline-block;
  padding: 18px 32px;
  background: var(--min-accent);
  color: white;
  border: 0;
  border-radius: 0;
  font-weight: 500;
  font-family: inherit;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 200ms ease;
}
.btn--solid::after, .btn--solid::before { display: none; }
.btn--solid:hover { opacity: 0.85; }

/* Bare-line input */
.input {
  width: 100%;
  padding: 12px 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--min-hairline);
  color: var(--min-text);
  font-family: inherit;
  font-size: 17px;
  outline: none;
  transition: border-bottom-color 200ms ease, border-bottom-width 200ms ease;
}
.input:focus { border-bottom-color: var(--min-text); }

/* Nav — bare text links */
.nav {
  display: flex; align-items: center;
  gap: 40px;
  padding: 32px 6vw;
}
.nav-item {
  color: var(--min-text);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  position: relative;
}
.nav-item::after {
  content: ''; position: absolute;
  left: 0; right: 0; bottom: -4px;
  height: 1px; background: var(--min-text);
  transform: scaleX(0); transform-origin: left;
  transition: transform 300ms cubic-bezier(0.4,0,0.2,1);
}
.nav-item:hover::after, .nav-item.active::after { transform: scaleX(1); }

/* Persistent meta corners */
.meta {
  font-size: 12px;
  font-weight: 500;
  color: var(--min-muted);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-feature-settings: "tnum";
}

/* Kinetic hero — hero word entrance */
.kinetic-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(24px);
  animation: kinetic-in 700ms cubic-bezier(0.4,0,0.2,1) forwards;
}
.kinetic-word:nth-child(1) { animation-delay: 0ms; }
.kinetic-word:nth-child(2) { animation-delay: 80ms; }
.kinetic-word:nth-child(3) { animation-delay: 160ms; }
.kinetic-word:nth-child(4) { animation-delay: 240ms; }
.kinetic-word:nth-child(5) { animation-delay: 320ms; }
.kinetic-word:nth-child(6) { animation-delay: 400ms; }
.kinetic-word:nth-child(7) { animation-delay: 480ms; }
.kinetic-word:nth-child(8) { animation-delay: 560ms; }
@keyframes kinetic-in { to { opacity: 1; transform: none; } }

/* Full-bleed editorial image */
.editorial-image {
  width: 100vw;
  margin-left: 50%;
  transform: translateX(-50%);
  filter: contrast(1.05) saturate(0.9);
}`,

  mandatoryOrnaments: [
    "Every major section prefixed with a section number label (01 / 02 / 03) at 13px weight 500 muted",
    "Hero headline uses .kinetic-word spans for staggered entrance animation",
    "Hero has minimum 40vh of empty space above the headline",
    "Persistent metadata element in a header corner (live timestamp or city / coordinates)",
    "One full-bleed editorial image (.editorial-image) between sections — or nothing at all if no photography",
    "Text buttons use .btn with hairline underline + arrow that slides on hover",
    "Nav uses bare text links (.nav-item) with underline that grows on hover — no chrome",
    "Exactly ONE .btn--solid accent-color button on the entire page (primary conversion)",
    "One horizontal-scroll-snap section for a gallery or work index",
    "Footer contains persistent metadata (year, city, coordinates) in .meta style",
  ],

  designQualityRequirements: [
    "The page looks equally good with 90% of its content deleted — that's the test",
    "Every element carries meaning — nothing is decoration",
    "The type sets the mood; you don't need imagery to convey brand",
    "Whitespace between sections is INTENTIONAL — you can feel the breathing room",
    "Nothing on the page distracts from the text",
    "If a designer reviews it and calls it 'safe', you've failed — this is bold via subtraction",
    "The page could be printed on newsprint and lose nothing",
  ],
};
