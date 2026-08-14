import type { DesignStyleSpec } from "./types";

export const claymorphism: DesignStyleSpec = {
  slug: "claymorphism",
  displayName: "Claymorphism",
  tagline: "Puffy, tactile, molded-from-clay interfaces you want to touch",
  oneLineDNA:
    "Every surface is a 3D puffy pastel object with directional lighting from top-left, sitting on a warm cream canvas dotted with playful floating shapes.",
  immediateRecognitionCues: [
    "Cream / off-white / dusky lavender canvas — NEVER pure white or gray",
    "Every card, button, input has a soft 3D puffy shadow with inset highlights AND outset drops (4 shadow layers)",
    "Chunky rounded corners: cards 28-36px, buttons 20-24px (often full pill)",
    "Saturated pastels (sunshine yellow, coral, mint, sky, lavender, peach) as flat-fill or diagonal gradients",
    "Floating 3D shape confetti (triangles, circles, squiggles, plus signs, stars) scattered around the hero",
    "Buttons visibly depress on :active — the shadow inverts",
    "Rounded friendly type (Nunito, Quicksand, Poppins) in weight 700-800",
    "Illustrations are 3D-rendered (Blender/Spline aesthetic) or hand-drawn line doodles with 2-3px black strokes",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Craftwork",
        url: "craftwork.design",
        why: "3D character-driven landing with clay illustrations",
      },
      {
        name: "Duolingo",
        url: "duolingo.com",
        why: "Playful puffy UI + character mascots + rounded everything",
      },
      {
        name: "Notion (marketing)",
        url: "notion.so",
        why: "Soft cream canvas with playful floating shapes",
      },
      {
        name: "Ranger Studio",
        url: "rangerstudio.io",
        why: "Puffy 3D UI kits with clay shadow language",
      },
    ],
    searchTerms: [
      "Dribbble: Michał Sambora claymorphism",
      "Dribbble: Craftwork 3D UI",
      "Behance: claymorphism app design",
      "Behance: 3D fintech app",
      "Awwwards: playful 3D landing page",
      "Land-book: clay style landing",
    ],
  },

  colorSystem: {
    philosophy:
      "Warm and joyful. Never neutral, never corporate. Use 4-6 pastel hues together — the more saturated variety the better. Text stays in warm dark plum, never black.",
    tokens: [
      {
        name: "--clay-bg",
        hex: "#FDF6E3",
        role: "canvas",
        usage: "body background — cream default; alt lavender #E5DEFF or peach #FFE8D6",
      },
      {
        name: "--clay-surface",
        hex: "#FFFFFF",
        role: "card fill top of gradient",
        usage: "card gradient starts here",
      },
      { name: "--clay-yellow", hex: "#FFD84D", role: "primary accent", usage: "primary CTA fill" },
      {
        name: "--clay-coral",
        hex: "#FF6B6B",
        role: "warm accent",
        usage: "highlight badges, hearts, alerts",
      },
      { name: "--clay-mint", hex: "#7FE7B6", role: "cool accent", usage: "success, icon tiles" },
      { name: "--clay-sky", hex: "#7BC8F6", role: "cool accent", usage: "info, icon tiles" },
      { name: "--clay-lavender", hex: "#B69EFF", role: "playful accent", usage: "avatars, tags" },
      { name: "--clay-peach", hex: "#FFB088", role: "warm accent", usage: "secondary CTA, tags" },
      {
        name: "--clay-ink",
        hex: "#2A2438",
        role: "text",
        usage: "warm-dark plum for all body text (never #000)",
      },
      {
        name: "--clay-muted",
        hex: "#6B6284",
        role: "muted text",
        usage: "captions, secondary labels",
      },
    ],
    palettesDontUse: [
      "Cold blues without warm counterweights",
      "Gray text",
      "Pure black anywhere",
      "Muted / desaturated palettes",
      "Corporate navy",
    ],
  },

  typography: {
    philosophy:
      "Rounded, friendly, chunky, high-weight. Sans-serif only. Body always weight 500+ to match the surface heaviness.",
    display: {
      family: "'Nunito', 'Quicksand', 'Poppins', system-ui, sans-serif",
      weight: 800,
      tracking: "-0.02em",
    },
    body: {
      family: "'Nunito', 'Quicksand', system-ui, sans-serif",
      weight: 500,
      size: "16-18px",
      leading: 1.6,
    },
    rules: [
      "Headings 800 weight, tracking -0.02em, size 48-96px on desktop",
      "Body min 500 weight — never 400",
      "Emphasized words get a hand-drawn wavy SVG underline in an accent color",
      "Never use serifs — kills the puffy vibe",
      "Never use monospace body (mono fine for tiny code chip badges only)",
    ],
  },

  spacing: {
    philosophy:
      "Generous but hug-tight around clay elements — the puffy shadow needs room to spread.",
    unit: "8px baseline",
    sectionPadding: "96-140px vertical on desktop, 64-80px on mobile",
    density: "Medium — cards breathe but page isn't sparse. Playful clustering allowed.",
    rules: [
      "Card padding minimum 24px so puffy shadow doesn't crop content",
      "Gap between clay surfaces minimum 20px to let both shadows show",
      "Section gap 96-140px on desktop",
      "Grid rhythm can be broken by floating decorative shapes",
    ],
  },

  layout: {
    philosophy:
      "Playful and slightly asymmetric. Elements can float off-grid. Feels like a kids' book layout.",
    heroPattern:
      "Off-center headline + 3D character/illustration on the opposite side + 6-10 floating decorative shapes scattered around. NEVER centered-hero-with-two-CTAs.",
    sectionCompositionRules: [
      "At least one section has a decorative shape breaking a card boundary",
      "Testimonials show as puffy pill quote-bubbles, not corporate cards",
      "Feature grids use icon tiles with accent-color gradient fills, not muted",
      "Pricing tiers get a rotated 'Popular!' pill sticker on the highlighted tier",
    ],
  },

  components: {
    button:
      "Chunky pill (radius 20-24px), diagonal gradient fill (145deg accent-light → accent-mid), 4-layer puffy shadow, font-weight 700, padding 14-16px vertical / 26-30px horizontal. Hover: translateY(-2px). Active: shadow inverts to inset (button depresses) + translateY(1px).",
    card: "Radius 28-36px, background linear-gradient(145deg, #FFFFFF, #F5EED8), 4-layer puffy shadow (2 inset for highlights + 2 outset for drop), padding 24-40px. Hover: translateY(-4px) with shadow deepening.",
    input:
      "Radius 20-24px, INSET puffy shadow (looks pressed-in, opposite of buttons), soft cream fill, thick (16-18px) padding, no visible border. Focus: accent-color ring with matching outer glow.",
    nav: "Pill-shaped floating navbar with puffy shadow, sits 16-24px from top, contains rounded pill nav items that gain accent gradient fill on hover.",
    hero: "Two-column asymmetric: text on one side (large chunky headline + puffy CTA + supporting badge pills), 3D illustration OR character on the other side, decorative shape confetti scattered across the whole viewport.",
    footer:
      "Puffy card containing links laid out as pill nav groups, mini-avatar-stack for team, big playful newsletter input with matching send button.",
  },

  iconography:
    "Line icons (Phosphor, Lucide) at 2px stroke, ALWAYS placed inside a rounded 20-24px clay icon tile with an accent gradient fill and matching puffy shadow. Never bare icons floating on background.",
  illustrations:
    "3D-rendered characters/objects (Blender/Spline aesthetic) OR hand-drawn line doodles with 2-3px black strokes. Never flat corporate SVG people. Never stock. Never emoji as a replacement.",
  imageTreatment:
    "Photos framed in clay cards with the puffy shadow. Corner radius 24-32px. Warm slightly-saturated color grading. Never sharp edges, never full-bleed.",
  backgroundTreatment:
    "Warm cream #FDF6E3 or dusky lavender #E5DEFF, with a subtle 2px dot pattern at 24px grid, 8% opacity for texture. Optional: 2-3 large blurred pastel blobs behind hero for warmth.",

  animation: {
    philosophy:
      "Soft, bouncy, slow — every motion feels organic and squishable. Physics-based spring, never linear.",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1) (spring overshoot)",
    duration: "300-500ms hover, 600-1000ms entrance",
    signatureMotions: [
      "Floating shapes drift up-and-down with 6s infinite ease-in-out",
      "Button depress on :active — shadow inverts + translateY(1px), snappy 120ms",
      "Card lift on hover — translateY(-4px), shadow deepens, 300ms spring",
      "Icon tiles wiggle on hover — rotate(-3deg → +3deg → 0), 400ms spring",
      "Section entrance — cards scale from 0.94 with spring bounce, staggered by 80ms",
      "3D illustrations slow-parallax on scroll — max 20px offset",
    ],
  },

  interactions: {
    cursor: "Default cursor OK, but interactive elements get a subtle scale on hover.",
    hover:
      "Every clay surface lifts + deepens shadow. Icon tiles wiggle. Never underlines on hover — squishy motion only.",
    scroll: "Reveal-on-scroll with spring bounce. Illustrations parallax gently.",
    micro: [
      "Number counters scale-punch when they enter viewport",
      "Star ratings pop in one-by-one",
      "Hearts pulse when liked",
      "Confirmations use a puffy checkmark that scales in with bounce",
      "Toasts slide up with squish overshoot",
    ],
  },

  dontDo: [
    "❌ NEVER pure white or pure gray canvas — always warm cream/lavender/peach",
    "❌ NEVER sharp corners anywhere (no radius below 12px)",
    "❌ NEVER flat single-layer shadows — always the 4-layer puffy stack",
    "❌ NEVER bare icons floating on background — always inside clay tiles",
    "❌ NEVER corporate blue/gray palette — always warm pastels",
    "❌ NEVER black text (#000) — always warm plum #2A2438",
    "❌ NEVER linear/robotic easing — always spring with overshoot",
    "❌ NEVER stock photography — 3D renders or hand-drawn only",
    "❌ NEVER thin fonts (weight < 500)",
    "❌ NEVER serifs anywhere",
    "❌ NEVER dark mode — clay is inherently light/warm",
    "❌ NEVER default HTML buttons — every button must be a chunky puffy pill",
    "❌ NEVER centered-hero-with-two-CTAs pattern",
    "❌ NEVER three-columns-of-tiny-icons feature section",
  ],
  mustDo: [
    "✓ Warm cream #FDF6E3 body background with 8%-opacity dot pattern overlay",
    "✓ Every card, button, input uses the 4-layer puffy shadow recipe from starterCSS",
    "✓ Every button depresses on :active (shadow inverts + translateY(1px))",
    "✓ Every icon lives inside a clay icon tile with accent gradient",
    "✓ Hero has 6-10 floating decorative shapes scattered around it, animated",
    "✓ Emphasized word in hero headline gets a hand-drawn wavy SVG underline",
    "✓ Avatar stacks use white ring borders",
    "✓ At least one rating badge shown as a chunky pill (e.g. '★★★★★ 4.9 · 2,341 reviews')",
    "✓ Illustrations are 3D-rendered OR hand-drawn line doodles",
    "✓ Motion uses spring easing (cubic-bezier with overshoot)",
  ],
  commonAIMistakes: [
    {
      mistake: "Generates flat card with `rounded-2xl` and `shadow-lg` and calls it claymorphism",
      fix: "MUST use the 4-layer inset+outset puffy shadow recipe from starterCSS. Tailwind's shadow-lg is NOT claymorphism.",
    },
    {
      mistake: "Uses gray or white background",
      fix: "Body background MUST be var(--clay-bg) = #FDF6E3. Non-negotiable.",
    },
    {
      mistake: "Buttons don't depress on active — just color-shift",
      fix: "Button :active MUST swap outset shadow for inset shadow + translateY(1px). This is the SIGNATURE clay interaction.",
    },
    {
      mistake: "Puts icons as bare SVGs on background",
      fix: "Every icon MUST sit inside a .icon-tile with an accent gradient background and puffy shadow.",
    },
    {
      mistake: "Adds decorative shapes but they're static",
      fix: "Floating shapes MUST animate with the .confetti float keyframe from starterCSS.",
    },
    {
      mistake: "Ships without 3D illustrations",
      fix: "Hero MUST include a 3D-rendered illustration or character. If no asset available, use a large clay icon tile composition.",
    },
    {
      mistake: "Uses Inter or Roboto typography",
      fix: "MUST use Nunito or Quicksand loaded from Google Fonts. Both are free.",
    },
  ],

  starterCSS: `/* ═══ CLAYMORPHISM DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  /* Canvas */
  --clay-bg: #FDF6E3;
  --clay-bg-alt: #E5DEFF;
  --clay-surface: #FFFFFF;
  --clay-surface-warm: #F5EED8;

  /* Palette */
  --clay-yellow: #FFD84D;
  --clay-yellow-dark: #F5C440;
  --clay-coral: #FF6B6B;
  --clay-coral-dark: #E85555;
  --clay-mint: #7FE7B6;
  --clay-mint-dark: #6FD8A5;
  --clay-sky: #7BC8F6;
  --clay-sky-dark: #5FB5E8;
  --clay-lavender: #B69EFF;
  --clay-lavender-dark: #9F84F0;
  --clay-peach: #FFB088;
  --clay-peach-dark: #F09872;

  /* Type */
  --clay-ink: #2A2438;
  --clay-muted: #6B6284;

  /* Geometry */
  --clay-r-card: 32px;
  --clay-r-btn: 22px;
  --clay-r-tile: 20px;
  --clay-r-pill: 999px;

  /* THE puffy shadow — every clay surface uses this */
  --clay-shadow:
    inset 2px 2px 4px rgba(255,255,255,0.9),
    inset -2px -2px 6px rgba(180,140,200,0.25),
    6px 6px 12px rgba(140,110,180,0.25),
    -3px -3px 8px rgba(255,255,255,0.85);
  --clay-shadow-lg:
    inset 3px 3px 6px rgba(255,255,255,0.95),
    inset -3px -3px 8px rgba(180,140,200,0.3),
    10px 10px 20px rgba(140,110,180,0.3),
    -5px -5px 12px rgba(255,255,255,0.9);
  --clay-shadow-pressed:
    inset 4px 4px 8px rgba(140,110,180,0.35),
    inset -2px -2px 6px rgba(255,255,255,0.7);
  --clay-shadow-inset:
    inset 3px 3px 6px rgba(140,110,180,0.2),
    inset -2px -2px 4px rgba(255,255,255,0.7);

  /* Motion */
  --clay-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --clay-quick: cubic-bezier(0.4, 0, 0.2, 1);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--clay-bg);
  background-image: radial-gradient(circle at 1px 1px, rgba(140,110,180,0.08) 1px, transparent 0);
  background-size: 24px 24px;
  color: var(--clay-ink);
  font-family: 'Nunito', 'Quicksand', system-ui, -apple-system, sans-serif;
  font-weight: 500;
  font-size: 17px;
  line-height: 1.6;
  min-height: 100vh;
}
h1, h2, h3, h4 {
  font-family: 'Nunito', sans-serif;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.05;
  color: var(--clay-ink);
  margin: 0;
}
h1 { font-size: clamp(48px, 7vw, 96px); }
h2 { font-size: clamp(36px, 5vw, 64px); }
h3 { font-size: clamp(24px, 3vw, 36px); }

/* Buttons — chunky puffy pills */
.btn {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 16px 30px;
  border: none;
  border-radius: var(--clay-r-btn);
  font-family: inherit;
  font-weight: 700;
  font-size: 16px;
  color: var(--clay-ink);
  background: linear-gradient(145deg, var(--clay-yellow), var(--clay-yellow-dark));
  box-shadow: var(--clay-shadow);
  cursor: pointer;
  transition: transform 200ms var(--clay-spring), box-shadow 200ms var(--clay-spring);
}
.btn:hover { transform: translateY(-2px); box-shadow: var(--clay-shadow-lg); }
.btn:active { transform: translateY(1px); box-shadow: var(--clay-shadow-pressed); transition-duration: 100ms; }
.btn--coral { background: linear-gradient(145deg, var(--clay-coral), var(--clay-coral-dark)); color: white; }
.btn--mint { background: linear-gradient(145deg, var(--clay-mint), var(--clay-mint-dark)); }
.btn--sky { background: linear-gradient(145deg, var(--clay-sky), var(--clay-sky-dark)); }
.btn--lavender { background: linear-gradient(145deg, var(--clay-lavender), var(--clay-lavender-dark)); color: white; }
.btn--pill { border-radius: var(--clay-r-pill); }

/* Cards */
.card {
  padding: 32px;
  border-radius: var(--clay-r-card);
  background: linear-gradient(145deg, var(--clay-surface), var(--clay-surface-warm));
  box-shadow: var(--clay-shadow);
  transition: transform 300ms var(--clay-spring), box-shadow 300ms var(--clay-spring);
}
.card:hover { transform: translateY(-4px); box-shadow: var(--clay-shadow-lg); }

/* Inputs — inset (pressed-in) shadow */
.input {
  width: 100%;
  padding: 16px 22px;
  border: none;
  border-radius: var(--clay-r-btn);
  background: var(--clay-surface-warm);
  color: var(--clay-ink);
  font-family: inherit;
  font-weight: 500;
  font-size: 16px;
  box-shadow: var(--clay-shadow-inset);
  outline: none;
  transition: box-shadow 200ms var(--clay-spring);
}
.input:focus {
  box-shadow: var(--clay-shadow-inset),
              0 0 0 4px rgba(255,216,77,0.4);
}

/* Icon tiles — every icon lives inside one of these */
.icon-tile {
  width: 56px; height: 56px;
  border-radius: var(--clay-r-tile);
  display: grid; place-items: center;
  background: linear-gradient(145deg, var(--clay-mint), var(--clay-mint-dark));
  box-shadow: var(--clay-shadow);
  transition: transform 400ms var(--clay-spring);
}
.icon-tile:hover { transform: rotate(-4deg) scale(1.05); }
.icon-tile--yellow { background: linear-gradient(145deg, var(--clay-yellow), var(--clay-yellow-dark)); }
.icon-tile--coral { background: linear-gradient(145deg, var(--clay-coral), var(--clay-coral-dark)); }
.icon-tile--sky { background: linear-gradient(145deg, var(--clay-sky), var(--clay-sky-dark)); }
.icon-tile--lavender { background: linear-gradient(145deg, var(--clay-lavender), var(--clay-lavender-dark)); }
.icon-tile--peach { background: linear-gradient(145deg, var(--clay-peach), var(--clay-peach-dark)); }

/* Nav pill — floating puffy nav */
.nav {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: var(--clay-r-pill);
  background: linear-gradient(145deg, var(--clay-surface), var(--clay-surface-warm));
  box-shadow: var(--clay-shadow);
}
.nav-item {
  padding: 10px 22px;
  border-radius: var(--clay-r-pill);
  color: var(--clay-ink);
  font-weight: 700;
  text-decoration: none;
  transition: background 200ms var(--clay-spring);
}
.nav-item:hover { background: rgba(255,216,77,0.4); }
.nav-item.active { background: linear-gradient(145deg, var(--clay-yellow), var(--clay-yellow-dark)); box-shadow: var(--clay-shadow-inset); }

/* Rating pill */
.rating-pill {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 18px;
  border-radius: var(--clay-r-pill);
  background: linear-gradient(145deg, var(--clay-surface), var(--clay-surface-warm));
  box-shadow: var(--clay-shadow);
  font-weight: 700;
  font-size: 14px;
}

/* Avatar stack */
.avatar-stack { display: inline-flex; }
.avatar-stack .avatar {
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 4px solid var(--clay-surface);
  box-shadow: 4px 4px 8px rgba(140,110,180,0.2);
  margin-left: -12px;
}
.avatar-stack .avatar:first-child { margin-left: 0; }

/* Floating decorative shape confetti — scatter around hero */
.confetti {
  position: absolute;
  animation: clay-float 6s ease-in-out infinite;
  filter: drop-shadow(4px 4px 8px rgba(140,110,180,0.3));
  pointer-events: none;
}
.confetti:nth-child(2n) { animation-duration: 7s; animation-delay: -1s; }
.confetti:nth-child(3n) { animation-duration: 8s; animation-delay: -2s; }
@keyframes clay-float {
  0%,100% { transform: translateY(0) rotate(0); }
  50% { transform: translateY(-16px) rotate(8deg); }
}

/* Hand-drawn wavy underline for emphasized words in hero */
.emphasis {
  position: relative;
  display: inline-block;
  color: var(--clay-coral);
}
.emphasis::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -0.15em;
  height: 0.3em;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20'><path d='M2 15 Q 25 2, 50 10 T 98 8' stroke='%23FFD84D' stroke-width='4' fill='none' stroke-linecap='round'/></svg>") no-repeat center / 100% 100%;
}`,

  mandatoryOrnaments: [
    "6-10 floating decorative shape confetti pieces (triangles, circles, squiggles, plus signs, stars, dots) scattered around the hero, all using the .confetti class with animation",
    "At least ONE 3D-rendered illustration OR hand-drawn line character in the hero section",
    "A hand-drawn wavy SVG underline on ONE emphasized word in the hero headline (.emphasis class)",
    "An avatar stack with white-ring borders visible above the fold (.avatar-stack)",
    "At least one rating pill badge (e.g. '★★★★★ 4.9 · 2,341 reviews') using .rating-pill",
    "Every icon in the entire page lives inside an .icon-tile with an accent gradient — no bare icons",
    "One CTA button audibly/visibly depresses on :active — test in browser, do NOT ship if it doesn't",
    "A pill-shaped floating navbar at the top with .nav puffy shadow — NOT a full-width bar",
    "A testimonial section styled as puffy quote-bubble cards, not flat corporate testimonials",
    "A pricing tier (if present) with a rotated 'Popular!' pill sticker (transform: rotate(-8deg)) on the recommended tier",
  ],

  designQualityRequirements: [
    "The page must be indistinguishable from a top Craftwork or Michał Sambora Dribbble shot",
    "Every clay surface must have visible depth via the 4-layer shadow — no flat cards allowed",
    "Every interaction feels squishable — springs, bounces, wiggles, never linear",
    "The overall vibe is joyful, tactile, playful — a corporate/serious feeling means you failed",
    "Colors are saturated pastels used together in variety — a monotone page fails",
    "Ornaments carry the style — a page with correct components but no confetti/illustrations/wavy underlines feels empty",
    "Typography chunk-weight matches surface heaviness — thin text on puffy cards feels wrong",
  ],
};
