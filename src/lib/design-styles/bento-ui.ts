import type { DesignStyleSpec } from "./types";

export const bentoUi: DesignStyleSpec = {
  slug: "bento-ui",
  displayName: "Bento UI",
  tagline: "Modular asymmetric widget grid inspired by iOS 17 and Apple's product pages",
  oneLineDNA:
    "An asymmetric puzzle-piece grid of rounded-rectangle tiles at 3+ different span sizes, each showing exactly ONE focused thing (a stat, a chart, an avatar stack, a code snippet), on a soft warm neutral canvas with one purple accent — information-dense but breathing.",
  immediateRecognitionCues: [
    "Asymmetric grid — tiles span different sizes (1x1, 2x1, 2x2, 3x1) — never a uniform 3-column grid",
    "Each tile shows ONE focused thing — never multiple messages per tile",
    "Big numbers (48-72px weight 700) with tiny uppercase muted labels above",
    "Progress rings, sparkline charts, avatar stacks with ring borders, mini calendars, code snippets",
    "Rounded 20-28px tile radius, soft 1px inner border, gentle shadow",
    "Warm off-white canvas (#F7F5F1) or near-black (#0B0B0F) with one purple accent (#7C3AED)",
    "Small line icons top-left of tiles + trend indicators (↑ +12% green, ↓ -3% red)",
    "Feels like an Apple product page × Linear changelog × Notion dashboard hybrid",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Apple iPhone product page (Bento section)",
        url: "apple.com/iphone-16-pro",
        why: "The reference implementation of bento composition",
      },
      {
        name: "Linear features page",
        url: "linear.app",
        why: "Modern bento of product features with variable spans",
      },
      {
        name: "Vercel product grid",
        url: "vercel.com",
        why: "Multiple tile sizes showing dense feature information",
      },
      { name: "Raycast homepage", url: "raycast.com", why: "Bento-composed feature showcase" },
      {
        name: "Arc browser homepage",
        url: "arc.net",
        why: "Playful bento with product screenshots and interactive tiles",
      },
    ],
    searchTerms: [
      "Dribbble: bento grid landing",
      "Dribbble: iOS 17 widgets",
      "Awwwards: bento product page",
      "Land-book: bento",
      "Godly: bento grid",
      "Behance: modular dashboard grid",
    ],
  },

  colorSystem: {
    philosophy:
      "Neutral warm canvas + neutral tiles + ONE vibrant accent for progress/badges/CTAs. Tiny color chips inside tiles add variety without breaking the neutral system.",
    tokens: [
      {
        name: "--bn-bg",
        hex: "#F7F5F1",
        role: "canvas warm off-white",
        usage: "body background (light)",
      },
      {
        name: "--bn-bg-dark",
        hex: "#0B0B0F",
        role: "canvas near-black",
        usage: "body background (dark)",
      },
      { name: "--bn-tile", hex: "#FFFFFF", role: "tile fill", usage: "tile background (light)" },
      {
        name: "--bn-tile-dark",
        hex: "#17171C",
        role: "tile fill dark",
        usage: "tile background (dark)",
      },
      {
        name: "--bn-text",
        hex: "#0B0B0F",
        role: "primary text",
        usage: "headings and stat numbers",
      },
      { name: "--bn-text-muted", hex: "#6B6B72", role: "muted text", usage: "labels, captions" },
      {
        name: "--bn-border",
        hex: "rgba(0,0,0,0.04)",
        role: "tile inner border",
        usage: "1px inset border on tiles",
      },
      {
        name: "--bn-accent",
        hex: "#7C3AED",
        role: "the accent",
        usage: "primary CTA fill, progress rings, badges, links",
      },
      {
        name: "--bn-accent-soft",
        hex: "rgba(124,58,237,0.1)",
        role: "accent tint",
        usage: "soft backgrounds for accent chips",
      },
      { name: "--bn-success", hex: "#10B981", role: "positive trend", usage: "↑ trend indicators" },
      { name: "--bn-danger", hex: "#EF4444", role: "negative trend", usage: "↓ trend indicators" },
    ],
    palettesDontUse: [
      "Multiple saturated accent colors together",
      "Loud gradient backgrounds",
      "Corporate navy",
      "Vivid pop-color pages",
    ],
  },

  typography: {
    philosophy:
      "Inter or SF Pro. Big numbers dominate tiles. Tiny uppercase muted labels. Body text minimal.",
    display: {
      family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      weight: 700,
      tracking: "-0.02em",
    },
    body: {
      family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      weight: 400,
      size: "15px",
      leading: 1.5,
    },
    rules: [
      "Tile stat number: 48-72px weight 700 tracking -0.02em line-height 1",
      "Tile label: 12px weight 500 uppercase tracking 0.06em muted color, placed ABOVE the stat/content",
      "Body text 14-15px",
      "Numbers use tabular-nums for alignment across tiles",
      "Never all-caps body text",
    ],
  },

  spacing: {
    philosophy: "Generous internal tile padding, tight tile gaps.",
    unit: "8px baseline",
    sectionPadding: "80-120px vertical",
    density: "Dense but calm — packed information in an organized grid.",
    rules: [
      "Tile internal padding 24-32px",
      "Grid gap 16-20px",
      "Section padding 80-120px",
      "Never uniform equal-height tiles — variable spans are required",
    ],
  },

  layout: {
    philosophy:
      "Asymmetric puzzle-piece grid. Hero can BE the bento grid, or bento is the feature section.",
    heroPattern:
      "Option A: hero itself is a bento grid where the largest tile holds the headline and the smaller tiles show product proof. Option B: standard hero followed by a bento feature grid immediately below.",
    sectionCompositionRules: [
      "Bento grid must have tiles at AT LEAST 3 different span sizes",
      "Feature hierarchy comes from tile SCALE — the most important feature is the biggest tile",
      "Never equal-height tiles — variable heights create the puzzle-piece feel",
      "Testimonials can be individual bento tiles with quote + avatar",
      "Pricing tiers as bento tiles with the recommended plan spanning bigger",
    ],
  },

  components: {
    button:
      "Pill or rounded rectangle (radius 8-12px), solid accent fill (--bn-accent) for primary, ghost border for secondary. Compact size — Apple-style, not chunky. Hover: darkens by 5%.",
    card: "Rounded 20-28px tile with white/near-black fill, 1px inset border, subtle two-layer shadow (0 1px 3px + 0 8px 24px very low opacity). Hover: translateY(-2px) + shadow deepens.",
    input:
      "Rounded 8-10px, subtle border, white fill, compact padding. Focus: accent-color border + soft accent ring.",
    nav: "Compact top bar OR a sticky floating pill. Never chunky. Uses same tile styling shrunk down.",
    hero: "See heroPattern — bento grid IS the hero OR bento grid follows a compact hero.",
    footer:
      "Wide bordered footer with column groups, small newsletter input, muted metadata. Optional: last row of small bento tiles for social/latest posts.",
  },

  iconography:
    "Small (16-20px) line icons top-left of tiles (Lucide, Phosphor, Radix). Stroke 1.5-2px. Muted color, occasionally accent for emphasis. Never large decorative icons.",
  illustrations:
    "Product screenshots inside tiles. Data-viz elements: sparklines, donut charts, progress rings, mini calendars, avatar stacks. Occasionally small 3D primitives for a single feature tile.",
  imageTreatment:
    "Product screenshots frame tightly inside tiles with matching rounded corners. Optionally with a subtle browser chrome header. Never full-bleed at the hero level unless intentional.",
  backgroundTreatment:
    "Warm off-white #F7F5F1 (light) or true near-black #0B0B0F (dark). Optionally a very subtle radial gradient behind hero for depth. Never busy backgrounds.",

  animation: {
    philosophy:
      "Calm, functional. Tiles lift on hover. Data animates when in view. Never over-animated.",
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    duration: "200-400ms",
    signatureMotions: [
      "Tile hover: translateY(-2px) + shadow deepens, 300ms",
      "Numbers count up when tile enters viewport (0 → target, 800ms ease-out)",
      "Progress rings draw from 0 to target percentage on scroll-into-view",
      "Sparkline charts stroke-dashoffset animate on scroll-into-view",
      "Tile entrance: fade + translateY(20px) staggered by 50ms per tile",
      "Chart tooltip: subtle scale + fade on hover",
    ],
  },

  interactions: {
    cursor: "Default cursor. Interactive tiles get subtle hover lift.",
    hover: "Tiles lift 2px + shadow deepens. Buttons darken slightly. Nothing dramatic.",
    scroll: "Tiles fade + lift into view. Data-viz elements animate their values on entry.",
    micro: [
      "Trend arrows pulse briefly when tile enters viewport",
      "Avatar stack rings pulse when hovered",
      "Progress ring completes with a subtle celebration if 100%",
      "Sparkline dots reveal one-by-one on hover",
      "Tile with a copy-code snippet has a copy-to-clipboard button that shows a checkmark on click",
    ],
  },

  dontDo: [
    "❌ NEVER uniform equal-height 3-column grid — bento REQUIRES variable spans",
    "❌ NEVER cram multiple messages into one tile — ONE focused thing per tile",
    "❌ NEVER loud saturated backgrounds — canvas stays neutral",
    "❌ NEVER Tailwind default `shadow-lg` — use the exact two-layer soft shadow",
    "❌ NEVER omit the small uppercase muted label above each stat/content — that's the tell",
    "❌ NEVER sharp corners (min radius 12px, prefer 20-28px)",
    "❌ NEVER heavy borders — max 1px inset border at low opacity",
    "❌ NEVER chunky Apple-not buttons — bento buttons stay compact",
    "❌ NEVER static data-viz — sparklines, rings, numbers all animate on entry",
    "❌ NEVER a monochrome page without the ONE accent (--bn-accent) present",
    "❌ NEVER heavy motion — calm and functional",
  ],
  mustDo: [
    "✓ Warm off-white #F7F5F1 (or near-black dark) canvas",
    "✓ Bento grid with AT LEAST 3 different tile span sizes",
    "✓ Every tile shows ONE focused thing",
    "✓ Big-number stat tiles with 12px muted uppercase label ABOVE",
    "✓ At least ONE tile with an animated progress ring OR sparkline",
    "✓ At least ONE tile with an avatar stack (ring-bordered avatars)",
    "✓ At least ONE tile with a code snippet + copy-to-clipboard button",
    "✓ Trend indicators (↑ +12% green / ↓ -3% red) where relevant",
    "✓ Tiles lift on hover with shadow deepening",
    "✓ Numbers count up when tiles enter viewport",
  ],
  commonAIMistakes: [
    {
      mistake: "Ships a uniform 3-column grid of same-sized cards — 'this is bento'",
      fix: "MUST use variable tile spans. At least 3 sizes. Bento without asymmetry isn't bento.",
    },
    {
      mistake: "Puts multiple stats/messages inside one tile",
      fix: "ONE focused thing per tile. Split into more tiles.",
    },
    {
      mistake: "Skips the tiny uppercase muted label above stats",
      fix: "MUST add a .tile-label (12px, weight 500, uppercase, tracking 0.06em, muted color) above every stat/content. This is the tell.",
    },
    {
      mistake: "Uses generic shadow-2xl on tiles",
      fix: "MUST use the exact 0 1px 3px + 0 8px 24px two-layer soft shadow. Not chunky shadows.",
    },
    {
      mistake: "Numbers are static — don't count up on scroll",
      fix: "MUST animate numbers from 0 → target with 800ms ease-out when in view. This is what makes bento feel alive.",
    },
    {
      mistake: "Uses multiple accent colors",
      fix: "ONE accent (--bn-accent #7C3AED). Trend arrows use green/red but those are semantic, not accent.",
    },
    {
      mistake: "Skips the progress rings / sparklines / avatar stacks — tiles are just text",
      fix: "Bento REQUIRES visual variety. At least one ring, one sparkline, one avatar stack somewhere in the grid.",
    },
  ],

  starterCSS: `/* ═══ BENTO UI DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  --bn-bg: #F7F5F1;
  --bn-tile: #FFFFFF;
  --bn-text: #0B0B0F;
  --bn-text-muted: #6B6B72;
  --bn-border: rgba(0,0,0,0.04);
  --bn-accent: #7C3AED;
  --bn-accent-soft: rgba(124,58,237,0.10);
  --bn-success: #10B981;
  --bn-danger: #EF4444;

  --bn-r-tile: 24px;
  --bn-r-btn: 10px;
  --bn-gap: 20px;

  --bn-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04);
  --bn-shadow-hover: 0 4px 8px rgba(0,0,0,0.06), 0 16px 40px rgba(0,0,0,0.06);
}
@media (prefers-color-scheme: dark) {
  :root {
    --bn-bg: #0B0B0F;
    --bn-tile: #17171C;
    --bn-text: #F5F5F7;
    --bn-text-muted: #999;
    --bn-border: rgba(255,255,255,0.06);
    --bn-shadow: 0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.2);
    --bn-shadow-hover: 0 4px 8px rgba(0,0,0,0.5), 0 16px 40px rgba(0,0,0,0.3);
  }
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bn-bg);
  color: var(--bn-text);
  font-family: 'Inter', 'SF Pro Display', system-ui, sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.55;
  font-feature-settings: "cv11", "ss01";
}

h1, h2, h3 {
  font-family: inherit;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--bn-text);
  margin: 0;
  line-height: 1.05;
}
h1 { font-size: clamp(48px, 7vw, 96px); }
h2 { font-size: clamp(36px, 5vw, 64px); }
h3 { font-size: clamp(22px, 3vw, 32px); }

/* THE bento grid — 6 columns, variable spans */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: minmax(140px, auto);
  gap: var(--bn-gap);
  padding: 0 24px;
}
@media (max-width: 900px) {
  .bento-grid { grid-template-columns: repeat(2, 1fr); }
}

/* THE tile — every bento cell */
.tile {
  padding: 28px;
  background: var(--bn-tile);
  border-radius: var(--bn-r-tile);
  box-shadow: var(--bn-shadow);
  border: 1px solid var(--bn-border);
  transition: transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1);
  display: flex; flex-direction: column;
  position: relative;
  overflow: hidden;
}
.tile:hover {
  transform: translateY(-2px);
  box-shadow: var(--bn-shadow-hover);
}

/* Tile spans — MUST use at least 3 different sizes */
.tile--1x1 { grid-column: span 2; grid-row: span 1; }
.tile--2x1 { grid-column: span 3; grid-row: span 1; }
.tile--wide { grid-column: span 4; grid-row: span 1; }
.tile--tall { grid-column: span 2; grid-row: span 2; }
.tile--big { grid-column: span 4; grid-row: span 2; }
.tile--hero { grid-column: span 6; grid-row: span 2; }
@media (max-width: 900px) {
  .tile--1x1, .tile--2x1, .tile--wide, .tile--tall, .tile--big, .tile--hero {
    grid-column: span 2; grid-row: auto;
  }
}

/* Tile label — REQUIRED above every stat/content */
.tile-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--bn-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}

/* Big stat number */
.tile-stat {
  font-size: clamp(48px, 5vw, 72px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
  font-feature-settings: "tnum";
  color: var(--bn-text);
}
.tile-caption {
  font-size: 14px;
  color: var(--bn-text-muted);
  margin-top: 8px;
}

/* Trend chips */
.trend {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  font-feature-settings: "tnum";
}
.trend--up { background: rgba(16,185,129,0.1); color: var(--bn-success); }
.trend--down { background: rgba(239,68,68,0.1); color: var(--bn-danger); }

/* Accent chip / badge */
.chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--bn-accent-soft);
  color: var(--bn-accent);
  font-size: 12px;
  font-weight: 500;
}

/* Buttons */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 20px;
  background: var(--bn-accent);
  color: white;
  border: none;
  border-radius: var(--bn-r-btn);
  font-family: inherit;
  font-weight: 500;
  font-size: 15px;
  cursor: pointer;
  transition: opacity 200ms ease, transform 200ms ease;
}
.btn:hover { opacity: 0.9; transform: translateY(-1px); }
.btn--ghost {
  background: transparent;
  color: var(--bn-text);
  border: 1px solid var(--bn-border);
}

/* Inputs */
.input {
  width: 100%;
  padding: 10px 14px;
  background: var(--bn-tile);
  border: 1px solid var(--bn-border);
  border-radius: 10px;
  font-family: inherit;
  font-size: 15px;
  color: var(--bn-text);
  outline: none;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}
.input:focus {
  border-color: var(--bn-accent);
  box-shadow: 0 0 0 3px var(--bn-accent-soft);
}

/* Nav */
.nav {
  display: flex; align-items: center; gap: 32px;
  padding: 16px 24px;
}
.nav-item {
  color: var(--bn-text);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 6px;
  transition: background 200ms ease;
}
.nav-item:hover { background: var(--bn-accent-soft); color: var(--bn-accent); }

/* Icon top-left of tile */
.tile-icon {
  width: 32px; height: 32px;
  display: grid; place-items: center;
  border-radius: 8px;
  background: var(--bn-accent-soft);
  color: var(--bn-accent);
  margin-bottom: 16px;
}

/* Avatar stack with ring borders */
.avatar-stack { display: inline-flex; }
.avatar-stack .avatar {
  width: 36px; height: 36px;
  border-radius: 999px;
  border: 2px solid var(--bn-tile);
  margin-left: -10px;
}
.avatar-stack .avatar:first-child { margin-left: 0; }

/* Progress ring — SVG */
.progress-ring circle {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: center;
}
.progress-ring .track { stroke: var(--bn-border); }
.progress-ring .fill { stroke: var(--bn-accent); stroke-dasharray: 251; stroke-dashoffset: 251; animation: bn-ring 1.4s cubic-bezier(0.4,0,0.2,1) forwards; }
@keyframes bn-ring { to { stroke-dashoffset: var(--ring-offset, 75); } }

/* Sparkline SVG — animate the path draw */
.sparkline path {
  fill: none;
  stroke: var(--bn-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 500;
  stroke-dashoffset: 500;
  animation: bn-spark 1.6s cubic-bezier(0.4,0,0.2,1) forwards;
}
@keyframes bn-spark { to { stroke-dashoffset: 0; } }

/* Code snippet tile */
.tile-code {
  background: var(--bn-text);
  color: var(--bn-tile);
  padding: 20px;
  border-radius: 12px;
  font-family: 'JetBrains Mono', 'SF Mono', monospace;
  font-size: 13px;
  line-height: 1.6;
  overflow: auto;
}
.copy-btn {
  position: absolute; top: 12px; right: 12px;
  background: rgba(255,255,255,0.1);
  color: inherit;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

/* Count-up trigger: JS reveals number when tile scrolls into view.
   In a real project use IntersectionObserver + easing. Example snippet:
   <script>
   const io = new IntersectionObserver(entries => {
     entries.forEach(e => {
       if (e.isIntersecting) {
         const el = e.target;
         const target = +el.dataset.count;
         const start = performance.now();
         const duration = 800;
         const tick = now => {
           const p = Math.min(1, (now - start) / duration);
           el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
           if (p < 1) requestAnimationFrame(tick);
         };
         requestAnimationFrame(tick);
         io.unobserve(el);
       }
     });
   }, { threshold: 0.3 });
   document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
   </script>
*/`,

  mandatoryOrnaments: [
    "Warm off-white body (--bn-bg #F7F5F1), NOT pure white or gray",
    "A .bento-grid with tiles of AT LEAST 3 DIFFERENT span sizes (e.g. .tile--1x1, .tile--2x1, .tile--big)",
    "Every stat tile has a .tile-label (uppercase muted) ABOVE the .tile-stat number",
    "At least ONE tile with a progress ring (SVG with .progress-ring animation)",
    "At least ONE tile with a sparkline SVG (.sparkline with draw-in animation)",
    "At least ONE tile with an .avatar-stack (ring-bordered avatars)",
    "At least ONE tile with a code snippet + copy-to-clipboard button",
    "Numbers count up when tiles enter viewport (data-count JS pattern in starter)",
    "Every tile has small line-icon in a .tile-icon (top-left)",
    "Trend indicators use .trend--up (green ↑) / .trend--down (red ↓) where relevant",
  ],

  designQualityRequirements: [
    "The page reads like a modern Apple product page or Linear/Vercel feature grid",
    "Content hierarchy emerges from TILE SIZE — biggest tile = most important feature",
    "The grid feels like a puzzle, not a table",
    "Data visualizations animate on entry — the page feels alive when scrolled",
    "Every tile answers one question — you never wonder 'what am I looking at'",
    "Neutral palette dominates, accent used sparingly for emphasis",
    "The page could be an admin dashboard or a marketing site — bento works for both",
  ],
};
