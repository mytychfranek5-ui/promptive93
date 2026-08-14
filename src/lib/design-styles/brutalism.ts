import type { DesignStyleSpec } from "./types";

export const brutalism: DesignStyleSpec = {
  slug: "brutalism",
  displayName: "Neo-Brutalism",
  tagline: "Raw, loud, punk-poster energy with hard borders and offset shadows",
  oneLineDNA:
    "Cream canvas, 3-4px solid black borders on absolutely everything, hard-offset drop shadows with zero blur that collapse on hover, massive display type breaking the grid, flat saturated color blocks, rotated sticker badges, marquee banners — a design manifesto disguised as a website.",
  immediateRecognitionCues: [
    "Cream/off-white #FDFCF7 or saturated color-block backgrounds — NEVER pure white",
    "SOLID 3-4px black border on every card, button, input, image",
    "Hard-offset drop shadows: box-shadow: 8px 8px 0 #000 (no blur, ever)",
    "Buttons collapse on hover — shadow shrinks + button translates into the shadow",
    "Massive Archivo Black / Space Grotesk headlines 100-200px, weight 800-900",
    "Rotated 'NEW!' / 'SALE!' sticker badges at -3deg to -8deg angle",
    "Marquee scrolling text banners between sections",
    "Grid deliberately misaligned — headlines break section boundaries",
    "3-4 flat saturated pop colors (lemon yellow / hot pink / electric blue / safety orange) used as blocks — NEVER gradients",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Gumroad",
        url: "gumroad.com",
        why: "Modern brutalism at scale — offset shadows, chunky borders",
      },
      {
        name: "Cash App (2023 marketing)",
        url: "cash.app",
        why: "Loud color blocks + brutalist type",
      },
      {
        name: "Figma Config landing",
        url: "config.figma.com",
        why: "Playful brutalism with confidence",
      },
      { name: "Yuma agency", url: "yumaagency.com", why: "Reference-tier brutalism agency site" },
      { name: "Locomotive projects", url: "locomotive.ca", why: "Editorial brutalism composition" },
    ],
    searchTerms: [
      "Awwwards: brutalism 2025",
      "Dribbble: neo brutalism landing",
      "Land-book: brutalist",
      "Godly: brutalist",
      "Behance: swiss punk poster",
      "SiteInspire: brutalism",
    ],
  },

  colorSystem: {
    philosophy:
      "Raw cream canvas + pure black ink + 3-4 hyper-saturated pop colors as flat blocks. No gradients ever. Color contrast is the point.",
    tokens: [
      {
        name: "--br-bg",
        hex: "#FDFCF7",
        role: "cream canvas",
        usage: "body background — off-white cream, never pure white",
      },
      {
        name: "--br-ink",
        hex: "#000000",
        role: "ink for borders and text",
        usage: "all borders + primary text — pure #000",
      },
      {
        name: "--br-cream-alt",
        hex: "#F4EFE6",
        role: "warmer cream",
        usage: "alt background for sections",
      },
      {
        name: "--br-yellow",
        hex: "#FFDD00",
        role: "pop yellow",
        usage: "primary CTA fill, sticker badges",
      },
      { name: "--br-pink", hex: "#FF3EA5", role: "pop pink", usage: "secondary blocks, alt CTAs" },
      {
        name: "--br-blue",
        hex: "#2952E3",
        role: "pop electric blue",
        usage: "marquee bands, accent blocks",
      },
      {
        name: "--br-orange",
        hex: "#FF5A00",
        role: "pop safety orange",
        usage: "urgency, warning-tone blocks",
      },
      {
        name: "--br-lime",
        hex: "#B0FF3E",
        role: "pop lime",
        usage: "occasional badge or block variation",
      },
      {
        name: "--br-white",
        hex: "#FFFFFF",
        role: "card fill",
        usage: "card backgrounds — pure white for max contrast against cream canvas",
      },
    ],
    palettesDontUse: [
      "Any gradient",
      "Muted or pastel colors",
      "Gray text",
      "Dark mode (brutalism is inherently light)",
      "Rounded neon glows",
    ],
  },

  typography: {
    philosophy:
      "Geometric sans in maximum weight. Massive display, uppercase common. Headlines intentionally break the grid.",
    display: {
      family: "'Archivo Black', 'Space Grotesk', 'Neue Machina', system-ui, sans-serif",
      weight: 900,
      tracking: "-0.03em",
      case: "UPPERCASE optional but common on H1",
    },
    body: {
      family: "'Space Grotesk', 'IBM Plex Sans', system-ui, sans-serif",
      weight: 500,
      size: "18px",
      leading: 1.5,
    },
    rules: [
      "H1 minimum 96px on desktop — prefer 120-200px",
      "Headlines can be UPPERCASE with wide tracking OR mixed-case with tight tracking",
      "Headlines allowed to break the grid — cross section boundaries, overlap images, extend beyond safe areas",
      "Body must be 500 weight minimum — thin type kills brutalist confidence",
      "No serifs (except intentional Migra-style contrast serif for one editorial page)",
    ],
  },

  spacing: {
    philosophy:
      "Confident and chunky. Elements pinned at surprising positions. Deliberately asymmetric.",
    unit: "8px baseline, but sections operate at 120px+",
    sectionPadding: "120-160px vertical desktop, 80px mobile",
    density: "Dense within sections, generous between. Content deliberately clustered off-center.",
    rules: [
      "Section padding 120-160px",
      "Card padding 32-48px — chunky, never tight",
      "Elements can pin to specific grid corners at unexpected offsets",
      "Occasional rotated element (transform: rotate(-3deg)) breaks perfect rhythm",
    ],
  },

  layout: {
    philosophy:
      "Deliberately asymmetric, off-kilter, punk-poster energy. Perfect symmetry = failure.",
    heroPattern:
      "Massive uppercase headline dominating left side (allowed to overflow), bold sticker badge rotated -8deg pinned somewhere, hard-offset CTA button. Right side: a bordered image with hard-offset shadow OR a solid color block.",
    sectionCompositionRules: [
      "At least one section headline breaks the grid (extends past section padding OR overlaps neighbor content)",
      "One marquee scrolling text band separating major sections",
      "Feature grid uses cards of DIFFERENT solid pop colors (never all-same-color)",
      "Testimonials as bordered white cards with hard-offset shadows and rotated stickers",
      "Pricing tier uses a rotated 'MOST POPULAR' sticker on the recommended plan",
    ],
  },

  components: {
    button:
      "Hard rectangle (radius 0-4px), solid pop-color fill, 3px black border, 8px 8px 0 #000 hard-offset shadow, font-weight 700 uppercase with 0.02em tracking. Hover: transform: translate(4px, 4px) + shadow shrinks to 4px 4px 0 #000. Active: transform: translate(8px, 8px) + shadow disappears (0 0 0 #000).",
    card: "Solid fill (white or pop color), 3px black border, radius 0-4px, hard-offset 8px 8px 0 #000 shadow, chunky 32-48px padding. Hover: translate(2px, 2px) + shadow shrinks.",
    input:
      "Bare rectangle with 3px black border, radius 0, no shadow, cream fill, chunky 16-20px padding. Focus: border thickens to 4px + optional hard-offset shadow appears.",
    nav: "Solid bar OR bordered bar with hard-offset shadow. Nav items are bordered pills (3px black border) that fill with pop color on hover.",
    hero: "Massive uppercase headline overflowing left, sticker badge rotated -8deg, hard-shadow CTA. Right: bordered image or solid color block. Optional: marquee band immediately under hero.",
    footer:
      "Full-width solid pop color band OR cream with 3px top border. Contains link groups + BIG bordered newsletter input with matching hard-shadow submit button.",
  },

  iconography:
    "Bold, chunky, sometimes emoji/unicode symbols used as decoration (★ ◆ → ✱). Line icons stay 2-3px stroke. Icons DO NOT get soft treatments — they're raw and confident.",
  illustrations:
    "Hand-drawn scribbles with thick black strokes, halftone / dot-pattern textures, cutout photography with hard borders. Never soft SVG people. Never stock photography (unless intentionally treated with halftone).",
  imageTreatment:
    "Every image gets a 3px black border and hard-offset shadow. Optionally halftone / duotone-treated. Never rounded photos, never soft frames.",
  backgroundTreatment:
    "Cream #FDFCF7 body. Sections often break into solid pop-color bands (yellow / pink / blue) as full-width blocks separating content. Occasional striped or checkered background for accent bands.",

  animation: {
    philosophy:
      "Snappy, fast, high-contrast. Nothing floats or eases slowly. Button collapse is the signature.",
    easing:
      "cubic-bezier(0.4, 0, 0.2, 1) but with short durations, or step(1, end) for glitch effects",
    duration: "80-200ms — brutalist motion is FAST",
    signatureMotions: [
      "Button collapse: hover translate(4px, 4px) + shadow shrinks to 4px 4px 0, 100ms. Active: translate(8px, 8px) + shadow 0.",
      "Marquee: continuous horizontal scroll of text band, 20s linear infinite",
      "Sticker wiggle: rotated stickers wiggle on hover (rotate -8deg → -3deg → -8deg), 300ms",
      "Card entrance: no fades — sections snap in with a scale from 0.98 in 200ms",
      "Text reveal: characters flip in place (rotateX 90 → 0) at 60ms stagger for headlines",
      "Cursor: chunky custom cursor (bordered square that turns hot pink on hover-links)",
    ],
  },

  interactions: {
    cursor:
      "Custom cursor: bordered 24px square, transitions to a bigger pink circle on interactive elements. Never a soft glow.",
    hover:
      "Buttons collapse into their shadows. Cards translate 2px. Sticker badges wiggle. Never fade-in.",
    scroll:
      "No parallax — brutalism is confident with static elements. Marquee bands scroll continuously though.",
    micro: [
      "Underlines on links draw in HARD (stroke expands from 0 to 3px in 100ms)",
      "Star ratings: stars fill IN one-by-one with a snappy pop",
      "Toasts: slide in from side with a snap, never eased",
      "Modal: hard fade-in in 100ms (never slow)",
      "Copy-to-clipboard: chunky checkmark badge appears instantly",
    ],
  },

  dontDo: [
    "❌ NEVER blur ANYTHING — backdrop-filter is banned",
    "❌ NEVER gradients",
    "❌ NEVER soft shadows (shadow with blur > 0)",
    "❌ NEVER radius > 4px (buttons/cards are RECTANGLES)",
    "❌ NEVER pastel palettes",
    "❌ NEVER pure white background — always cream",
    "❌ NEVER thin fonts (< 500 body, < 700 headings)",
    "❌ NEVER perfectly aligned grid (need at least ONE rotated element or grid-break)",
    "❌ NEVER centered-hero-with-two-CTAs — asymmetric or GTFO",
    "❌ NEVER a friendly rounded emoji palette",
    "❌ NEVER Tailwind defaults",
    "❌ NEVER slow eased motion — brutalism is SNAPPY",
    "❌ NEVER omit hard-offset shadows on buttons/cards",
    "❌ NEVER omit the marquee band",
  ],
  mustDo: [
    "✓ Cream body background (--br-bg #FDFCF7), not pure white",
    "✓ Every card, button, input, image has SOLID 3px black border",
    "✓ Every card and button has hard-offset shadow (8px 8px 0 #000 or var(--br-shadow-hard))",
    "✓ Buttons visibly collapse on hover — shadow shrinks + button translates into it",
    "✓ Hero headline uses Archivo Black at 100-200px, allowed to break the grid",
    "✓ At least ONE rotated sticker badge (transform: rotate(-8deg)) above the fold",
    "✓ At least ONE marquee scrolling text band between sections",
    "✓ Uses 3-4 flat saturated pop colors as blocks (never gradients)",
    "✓ Motion is SNAPPY (100-200ms max on hovers)",
    "✓ Custom chunky cursor",
  ],
  commonAIMistakes: [
    {
      mistake: "Ships rounded cards with subtle shadows — 'clean brutalism'",
      fix: "Rounded/soft = NOT brutalism. Radius 0-4px MAX, shadow must be hard-offset zero-blur.",
    },
    {
      mistake: "Uses one color throughout — feels monotonous",
      fix: "MUST use 3-4 pop colors as flat blocks. Yellow section next to pink section next to blue section.",
    },
    {
      mistake: "Uses subtle blur or gradient anywhere",
      fix: "REMOVE. Every gradient/blur is brutalism failure. Solid fills only.",
    },
    {
      mistake: "Buttons don't collapse on hover — just color-shift",
      fix: "Hover MUST translate button toward shadow origin and shrink shadow. Active MUST fully collapse to translate(8px, 8px) + shadow 0.",
    },
    {
      mistake: "Perfectly symmetric layout",
      fix: "Break the grid — rotate one element, overflow a headline, pin something at an unexpected corner.",
    },
    {
      mistake: "Skips the marquee",
      fix: "MUST include one marquee scrolling text band between hero and features (electric-blue background, white uppercase text, 20s scroll).",
    },
    {
      mistake: "Uses Roboto or Inter",
      fix: "MUST use Archivo Black for headings, Space Grotesk for body. Both are free on Google Fonts.",
    },
  ],

  starterCSS: `/* ═══ NEO-BRUTALISM DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  --br-bg: #FDFCF7;
  --br-cream-alt: #F4EFE6;
  --br-ink: #000000;
  --br-white: #FFFFFF;
  --br-yellow: #FFDD00;
  --br-pink: #FF3EA5;
  --br-blue: #2952E3;
  --br-orange: #FF5A00;
  --br-lime: #B0FF3E;

  --br-border: 3px solid var(--br-ink);
  --br-border-thick: 5px solid var(--br-ink);
  --br-shadow-hard: 8px 8px 0 var(--br-ink);
  --br-shadow-hard-lg: 12px 12px 0 var(--br-ink);
  --br-shadow-hover: 4px 4px 0 var(--br-ink);
  --br-shadow-active: 0 0 0 var(--br-ink);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--br-bg);
  color: var(--br-ink);
  font-family: 'Space Grotesk', 'IBM Plex Sans', system-ui, sans-serif;
  font-weight: 500;
  font-size: 18px;
  line-height: 1.5;
  cursor: none;
}

/* Custom chunky cursor */
.br-cursor {
  position: fixed; top: 0; left: 0;
  width: 24px; height: 24px;
  border: 3px solid var(--br-ink);
  background: transparent;
  transform: translate(-50%, -50%);
  pointer-events: none; z-index: 9999;
  transition: transform 80ms ease, background 80ms ease, width 80ms ease, height 80ms ease;
  mix-blend-mode: difference;
}
.br-cursor.br-cursor--hover {
  width: 48px; height: 48px;
  background: var(--br-pink);
  border-radius: 50%;
}

h1, h2, h3 {
  font-family: 'Archivo Black', 'Space Grotesk', sans-serif;
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.03em;
  color: var(--br-ink);
  margin: 0;
}
h1 {
  font-size: clamp(64px, 12vw, 200px);
  text-transform: uppercase;
}
h2 { font-size: clamp(40px, 7vw, 96px); text-transform: uppercase; line-height: 0.95; }
h3 { font-size: clamp(24px, 4vw, 48px); }

/* Buttons — hard border, hard shadow, collapse on hover */
.btn {
  display: inline-block;
  padding: 18px 32px;
  background: var(--br-yellow);
  color: var(--br-ink);
  border: var(--br-border);
  border-radius: 0;
  font-family: inherit;
  font-weight: 700;
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  box-shadow: var(--br-shadow-hard);
  cursor: none;
  transition: transform 100ms ease, box-shadow 100ms ease;
  text-decoration: none;
}
.btn:hover { transform: translate(4px, 4px); box-shadow: var(--br-shadow-hover); }
.btn:active { transform: translate(8px, 8px); box-shadow: var(--br-shadow-active); }
.btn--pink { background: var(--br-pink); color: var(--br-white); }
.btn--blue { background: var(--br-blue); color: var(--br-white); }
.btn--orange { background: var(--br-orange); color: var(--br-white); }

/* Cards */
.card {
  padding: 40px;
  background: var(--br-white);
  color: var(--br-ink);
  border: var(--br-border);
  border-radius: 0;
  box-shadow: var(--br-shadow-hard);
  transition: transform 120ms ease, box-shadow 120ms ease;
}
.card:hover { transform: translate(2px, 2px); box-shadow: var(--br-shadow-hover); }
.card--yellow { background: var(--br-yellow); }
.card--pink { background: var(--br-pink); color: var(--br-white); }
.card--blue { background: var(--br-blue); color: var(--br-white); }
.card--orange { background: var(--br-orange); color: var(--br-white); }

/* Inputs */
.input {
  width: 100%;
  padding: 18px 22px;
  background: var(--br-cream-alt);
  color: var(--br-ink);
  border: var(--br-border);
  border-radius: 0;
  font-family: inherit;
  font-weight: 500;
  font-size: 18px;
  outline: none;
  transition: border-width 100ms ease, box-shadow 100ms ease;
}
.input:focus { border-width: 4px; box-shadow: var(--br-shadow-hover); }

/* Nav */
.nav {
  display: flex; align-items: center; gap: 8px;
  padding: 12px;
  background: var(--br-white);
  border: var(--br-border);
  box-shadow: var(--br-shadow-hard);
}
.nav-item {
  padding: 10px 20px;
  border: var(--br-border);
  background: var(--br-white);
  color: var(--br-ink);
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
  font-size: 14px;
  transition: background 100ms ease;
}
.nav-item:hover { background: var(--br-yellow); }
.nav-item.active { background: var(--br-yellow); }

/* Sticker badge — rotated */
.sticker {
  display: inline-block;
  padding: 10px 18px;
  background: var(--br-yellow);
  color: var(--br-ink);
  border: var(--br-border);
  font-weight: 800;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  box-shadow: 4px 4px 0 var(--br-ink);
  transform: rotate(-8deg);
  transition: transform 200ms ease;
}
.sticker:hover { transform: rotate(-3deg); }
.sticker--pink { background: var(--br-pink); color: var(--br-white); }
.sticker--blue { background: var(--br-blue); color: var(--br-white); }

/* Marquee — continuous scrolling band */
.marquee {
  display: flex; overflow: hidden;
  padding: 20px 0;
  background: var(--br-blue);
  color: var(--br-white);
  border-top: var(--br-border);
  border-bottom: var(--br-border);
  font-family: 'Archivo Black', sans-serif;
  font-weight: 900;
  font-size: 32px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.marquee-track {
  display: inline-flex;
  gap: 60px;
  animation: br-marquee 22s linear infinite;
  padding-right: 60px;
}
@keyframes br-marquee { to { transform: translateX(-50%); } }

/* Image with hard border */
.br-img {
  border: var(--br-border);
  box-shadow: var(--br-shadow-hard);
  display: block;
}

/* Halftone accent — for image treatment */
.halftone {
  background-image: radial-gradient(var(--br-ink) 1px, transparent 1px);
  background-size: 6px 6px;
}

/* Section color blocks */
.block-yellow { background: var(--br-yellow); border-top: var(--br-border); border-bottom: var(--br-border); }
.block-pink { background: var(--br-pink); color: var(--br-white); border-top: var(--br-border); border-bottom: var(--br-border); }
.block-blue { background: var(--br-blue); color: var(--br-white); border-top: var(--br-border); border-bottom: var(--br-border); }

/* JS init: cursor + hover state */
/*
<script>
(() => {
  const c = document.createElement('div');
  c.className = 'br-cursor';
  document.body.appendChild(c);
  document.addEventListener('mousemove', e => {
    c.style.transform = 'translate(' + (e.clientX - 12) + 'px, ' + (e.clientY - 12) + 'px)';
  });
  document.querySelectorAll('a, button, .btn, .nav-item, .sticker').forEach(el => {
    el.addEventListener('mouseenter', () => c.classList.add('br-cursor--hover'));
    el.addEventListener('mouseleave', () => c.classList.remove('br-cursor--hover'));
  });
})();
</script>
*/`,

  mandatoryOrnaments: [
    "Cream body background (--br-bg #FDFCF7), NEVER pure white",
    "Every card, button, input, image has 3px solid black border via .btn / .card / .input classes",
    "Every button uses --br-shadow-hard (8px 8px 0 #000) and visibly collapses on hover",
    "Hero headline uses Archivo Black at 100-200px, uppercase, letter-spacing -0.03em",
    "At least ONE rotated .sticker badge above the fold (e.g. 'NEW!' at rotate(-8deg))",
    "One .marquee scrolling text band between hero and features section (--br-blue background, white uppercase, 22s scroll)",
    "At least 3 different pop colors used as flat blocks or cards (yellow / pink / blue at minimum)",
    "Custom chunky cursor enabled via JS (bordered 24px square that becomes hot pink circle on hover)",
    "Images use .br-img class with 3px border and hard-offset shadow",
    "At least one section uses a full-width .block-yellow / .block-pink / .block-blue color band",
  ],

  designQualityRequirements: [
    "The page reads like a punk poster — loud, confident, unapologetic",
    "Every card feels like it's stamped on the page, not floating",
    "Motion is SNAPPY — nothing eases slowly, buttons collapse instantly",
    "Color contrast is high — pop colors used together, never all one hue",
    "One section MUST break the grid via headline overflow or rotated element",
    "The page looks like a modern Gumroad × Figma Config landing, not corporate SaaS",
    "If it feels 'safe' or 'polished' you failed — brutalism is intentionally raw",
  ],
};
