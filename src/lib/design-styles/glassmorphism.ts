import type { DesignStyleSpec } from "./types";

export const glassmorphism: DesignStyleSpec = {
  slug: "glassmorphism",
  displayName: "Glassmorphism",
  tagline: "Frosted translucent panels floating over a vivid, colorful aurora",
  oneLineDNA:
    "Every surface is frosted translucent glass with a bright multi-hue mesh gradient behind it — the blur only makes sense because there's vivid color to blur.",
  immediateRecognitionCues: [
    "Vivid multi-hue mesh gradient / aurora background (violet + pink + cyan + orange) that's visible through EVERY panel",
    "Every card, nav, modal uses backdrop-filter: blur(28px) saturate(1.6)",
    "White or dark semi-transparent fill (rgba(255,255,255,0.10-0.18) dark theme)",
    "Rim-light on top edge — border-top brighter than the rest",
    "Large border-radius (20-28px), never sharp",
    "Content stays crisp — text near-white with high legibility over the blur",
    "Nested glass compositions (glass card containing glass buttons)",
    "Motion is slow, floaty, drifty — background aurora slowly moves",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Apple macOS Big Sur/Sonoma",
        url: "apple.com/macos",
        why: "Original modern glassmorphism at OS level",
      },
      {
        name: "iOS 26 Liquid Glass",
        url: "apple.com/ios",
        why: "Latest evolution — deeper depth, rim lights",
      },
      {
        name: "Framer templates gallery",
        url: "framer.com/templates",
        why: "Multiple glass-style templates in the wild",
      },
      {
        name: "MagicUI / glass patterns",
        url: "magicui.design",
        why: "Glass component patterns catalog",
      },
    ],
    searchTerms: [
      "Dribbble: Aaron Iker glassmorphism",
      "Dribbble: glass UI dashboard",
      "Behance: glassmorphism landing",
      "Behance: liquid glass iOS 26",
      "Awwwards: glass landing page",
      "Godly: glass site",
    ],
  },

  colorSystem: {
    philosophy:
      "The BACKGROUND is the color story. Vivid saturated hues (violet, pink, cyan, orange, lime) painted as overlapping radial blobs then blurred at 80-120px. Glass is nearly colorless — it borrows color from what's behind.",
    tokens: [
      {
        name: "--glass-bg-base",
        hex: "#0B0620",
        role: "canvas beneath the aurora",
        usage: "body base color (dark)",
      },
      {
        name: "--glass-text",
        hex: "#F5F5F7",
        role: "primary text on dark glass",
        usage: "near-white for legibility",
      },
      {
        name: "--glass-fill-dark",
        hex: "rgba(255,255,255,0.10)",
        role: "dark-theme glass fill",
        usage: "background of .glass surfaces",
      },
      {
        name: "--glass-fill-light",
        hex: "rgba(255,255,255,0.65)",
        role: "light-theme glass fill",
        usage: "when going light",
      },
      {
        name: "--glass-border",
        hex: "rgba(255,255,255,0.22)",
        role: "glass edge",
        usage: "1px border on all sides",
      },
      {
        name: "--glass-rim",
        hex: "rgba(255,255,255,0.45)",
        role: "top rim-light",
        usage: "border-top and inset top highlight",
      },
      {
        name: "--accent-violet",
        hex: "#7C3AED",
        role: "aurora + primary CTA",
        usage: "background blob + primary gradient start",
      },
      {
        name: "--accent-pink",
        hex: "#EC4899",
        role: "aurora + secondary",
        usage: "background blob + gradient end",
      },
      {
        name: "--accent-cyan",
        hex: "#06B6D4",
        role: "aurora + info",
        usage: "background blob + icon glows",
      },
      {
        name: "--accent-orange",
        hex: "#F97316",
        role: "aurora warmth",
        usage: "background blob only",
      },
      {
        name: "--accent-lime",
        hex: "#A3E635",
        role: "aurora accent",
        usage: "background blob only",
      },
    ],
    palettesDontUse: [
      "Solid single-color backgrounds",
      "Muted or corporate palettes",
      "Any background without vivid color for the blur to reveal",
      "Pure black background (no color to blur)",
      "Gray as the primary background",
    ],
  },

  typography: {
    philosophy:
      "Modern, crisp, high-legibility on busy backgrounds. Weight kept mid-to-high because thin type disappears over blur. No serifs.",
    display: {
      family: "'Inter Tight', 'SF Pro Display', system-ui, sans-serif",
      weight: 600,
      tracking: "-0.02em",
    },
    body: {
      family: "'Inter Tight', 'SF Pro Display', system-ui, sans-serif",
      weight: 400,
      size: "16-17px",
      leading: 1.55,
    },
    rules: [
      "Hero headline uses animated gradient text (background-clip: text with a violet→pink gradient that shifts)",
      "Never use font-weight < 400 on glass — becomes unreadable",
      "Body text always at 90%+ opacity — no muted gray text",
      "Numbers/stats use tabular-nums for alignment",
    ],
  },

  spacing: {
    philosophy: "Generous, airy. Panels breathe on top of the aurora. Never crowded.",
    unit: "8px baseline",
    sectionPadding: "120-180px vertical desktop, 80px mobile",
    density: "Sparse-to-medium. Aurora must show through gaps.",
    rules: [
      "Panel padding min 32px on desktop",
      "Section gap 120-180px",
      "Cards MUST have visible space between them so aurora shows through",
      "Never fill 100% width with a single glass panel — let the aurora frame it",
    ],
  },

  layout: {
    philosophy: "Floating, layered, dimensional. Panels feel like they're at different depths.",
    heroPattern:
      "Centered or off-center glass panel containing the headline + CTAs, with the aurora blazing behind and visible around all edges. Optional secondary glass card floating at an offset angle behind the main one for depth.",
    sectionCompositionRules: [
      "At least one section uses nested glass — glass panel containing smaller glass cards",
      "Feature grid uses individual glass cards with visible aurora between them",
      "Sticky navbar is a floating glass pill, NOT a full-width bar",
      "Testimonials as glass quote cards floating at slight angle offsets",
    ],
  },

  components: {
    button:
      "Pill-shaped, glass fill (rgba(255,255,255,0.12) with blur(20px)), 1px rim border. Primary variant fills with violet→pink gradient + heavier shadow. Hover: bg brightens, subtle scale(1.02).",
    card: "Radius 24px, glass fill with blur(28px) saturate(1.6), 1px border with brighter top-edge (rim light), inset top highlight (inset 0 1px 0 rgba(255,255,255,0.4)), drop shadow. Hover: translateY(-4px), blur increases to blur(36px).",
    input:
      "Glass fill same as card, radius 12px, no border on default, focus adds accent-color glow ring (0 0 0 3px rgba(124,58,237,0.4)).",
    nav: "Sticky glass pill at top with padding 12px 24px, radius 999px, sits 16px from top. Never a full-width bar.",
    hero: "Aurora background must be visible around the hero glass panel. Panel holds headline (gradient text), subhead, 2 CTAs (one gradient primary + one glass secondary). Optional: 1-2 accessory glass cards floating around for depth.",
    footer:
      "Wide glass panel containing link groups, small newsletter input, and a subtle grain overlay for texture.",
  },

  iconography:
    "Thin-line 1.5px stroke (Lucide, Phosphor). Placed inside small glass pill/tile with a colored inner glow (box-shadow: inset 0 0 20px rgba(accent, 0.3)) to make icons feel like they're glowing through glass.",
  illustrations:
    "3D mesh-gradient orbs, abstract fluid shapes, glass primitives. Never flat corporate SVG. Never stock photography unless heavily blurred as a background.",
  imageTreatment:
    "Frame product screenshots inside glass cards with a rim light. Apply saturate(1.1) filter to lift colors through glass.",
  backgroundTreatment:
    "REQUIRED: full-viewport aurora using 3-5 overlapping radial gradients in accent hues, blurred with filter: blur(80-120px). Animates slowly (30s+) with translate/scale drift. Optional SVG noise texture at 3-4% opacity for grain.",

  animation: {
    philosophy: "Slow, floaty, dreamy. Never snappy. Panels drift, aurora shifts, hovers ease in.",
    easing: "cubic-bezier(0.4, 0, 0.2, 1) for hovers, linear for aurora drift",
    duration: "300-500ms hover, 30-40s aurora loop",
    signatureMotions: [
      "Aurora background drifts + scales in a 30s alternate loop",
      "Panel hover: translateY(-4px) + backdrop-filter blur increases from 28px → 36px",
      "Panel entrance on scroll: fade + translateY(20px) + slight blur decrease",
      "Rim-light shimmer: subtle gradient animation across border-top on hover",
      "Icons pulse with inner glow on hover",
      "Text gradient on hero animates hue-rotate 20s infinite",
    ],
  },

  interactions: {
    cursor:
      "Default cursor, but optionally a subtle radial glow follows the cursor over glass panels.",
    hover: "Glass lifts + blur increases + rim brightens. Never a hard color-change.",
    scroll:
      "Parallax on background aurora (opposite direction, slow). Panels reveal with fade + slight-blur transition.",
    micro: [
      "Icon inner-glow pulses when hovered",
      "Numbers count up when in view",
      "Buttons: gradient shifts angle on hover",
      "Toasts slide in from top with backdrop-blur increase",
    ],
  },

  dontDo: [
    "❌ NEVER solid or subtle background — MUST be vivid aurora / mesh gradient for the blur to reveal",
    "❌ NEVER opaque cards — every surface MUST have backdrop-filter: blur",
    "❌ NEVER thin font weights (< 400) on glass",
    "❌ NEVER hard drop shadows without inset rim highlight",
    "❌ NEVER 100%-width flat sections that hide the aurora",
    "❌ NEVER default HTML controls — every input, button, select is glass",
    "❌ NEVER sharp corners (min radius 12px, prefer 20-28px)",
    "❌ NEVER gray text — always near-white or high-contrast dark",
    "❌ NEVER static aurora — MUST animate slowly",
    "❌ NEVER omit the top rim light — it's the tell of good glass",
    "❌ NEVER use blur < 20px — under-blurred glass looks broken",
    "❌ NEVER hard-transition on hover — always ease 300ms+",
  ],
  mustDo: [
    "✓ Body has the animated aurora via body::before with 3-5 radial-gradient blobs + blur(80-120px)",
    "✓ Every card, nav, modal uses the .glass class from starterCSS",
    "✓ Every glass surface has a brighter border-top (rim light)",
    "✓ Hero headline has animated gradient text (background-clip: text)",
    "✓ Sticky nav is a floating glass PILL, not a full-width bar",
    "✓ At least one nested glass composition (glass card with glass buttons inside)",
    "✓ SVG noise texture overlay at 3-4% opacity across the whole page for grain",
    "✓ Icons live inside small glass pills with colored inner glow",
  ],
  commonAIMistakes: [
    {
      mistake: "Puts a subtle gray or navy background and calls the cards 'glassmorphism'",
      fix: "Background MUST be a vivid multi-hue aurora. Without vivid color to blur, glassmorphism is invisible.",
    },
    {
      mistake: "Uses `bg-white/10 backdrop-blur-lg` without the rim light or inset highlight",
      fix: "MUST include border-top brightening (rim-light) AND inset 0 1px 0 rgba(255,255,255,0.4). This is the difference between real glass and Tailwind slop.",
    },
    {
      mistake: "Skips the aurora animation — background is static",
      fix: "Aurora MUST animate slowly via @keyframes drift (30s loop). Static aurora looks like a stock image.",
    },
    {
      mistake: "Uses gray text on glass which becomes unreadable",
      fix: "All text on dark-glass = near-white #F5F5F7 at 90-95% opacity. Never gray.",
    },
    {
      mistake: "Ships a full-width solid navbar",
      fix: "Nav MUST be a floating glass pill with the .nav class — always show aurora around it.",
    },
    {
      mistake: "Uses shadow-2xl instead of the glass shadow recipe",
      fix: "Glass shadow = 0 24px 64px -12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.4). Both parts required.",
    },
  ],

  starterCSS: `/* ═══ GLASSMORPHISM DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  --glass-bg-base: #0B0620;
  --glass-text: #F5F5F7;
  --glass-text-muted: rgba(245,245,247,0.7);

  --glass-fill: rgba(255,255,255,0.10);
  --glass-fill-strong: rgba(255,255,255,0.16);
  --glass-border: rgba(255,255,255,0.22);
  --glass-rim: rgba(255,255,255,0.45);

  --accent-violet: #7C3AED;
  --accent-pink: #EC4899;
  --accent-cyan: #06B6D4;
  --accent-orange: #F97316;
  --accent-lime: #A3E635;

  --r-panel: 24px;
  --r-input: 12px;
  --r-pill: 999px;

  --glass-shadow: 0 24px 64px -12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.4);
  --glass-shadow-hover: 0 40px 80px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.5);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--glass-bg-base);
  color: var(--glass-text);
  font-family: 'Inter Tight', 'SF Pro Display', system-ui, sans-serif;
  font-weight: 400;
  font-size: 17px;
  line-height: 1.55;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
}

/* THE AURORA — required. Every glass panel needs this behind it. */
body::before {
  content: '';
  position: fixed;
  inset: -20%;
  background:
    radial-gradient(60% 50% at 20% 30%, var(--accent-violet) 0%, transparent 60%),
    radial-gradient(50% 40% at 80% 20%, var(--accent-pink) 0%, transparent 60%),
    radial-gradient(70% 60% at 60% 80%, var(--accent-cyan) 0%, transparent 60%),
    radial-gradient(40% 40% at 10% 90%, var(--accent-orange) 0%, transparent 60%),
    radial-gradient(30% 30% at 90% 60%, var(--accent-lime) 0%, transparent 60%);
  filter: blur(100px) saturate(1.2);
  z-index: -2;
  animation: glass-aurora 32s ease-in-out infinite alternate;
}
/* Optional grain overlay */
body::after {
  content: '';
  position: fixed; inset: 0;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>");
  opacity: 0.04;
  z-index: -1;
  pointer-events: none;
  mix-blend-mode: overlay;
}
@keyframes glass-aurora {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(3%, -2%) scale(1.05); }
  100% { transform: translate(-2%, 3%) scale(1.1); }
}

h1, h2, h3 {
  font-family: inherit;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.05;
  margin: 0;
}
h1 { font-size: clamp(48px, 8vw, 120px); }
h2 { font-size: clamp(36px, 5vw, 72px); }
h3 { font-size: clamp(22px, 3vw, 32px); }

/* Hero gradient text */
.gradient-text {
  background: linear-gradient(120deg, #FFFFFF 0%, var(--accent-cyan) 40%, var(--accent-pink) 70%, #FFFFFF 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: glass-text-shimmer 8s linear infinite;
}
@keyframes glass-text-shimmer { to { background-position: -200% 0; } }

/* THE glass class — apply to every card, nav, modal */
.glass {
  background: var(--glass-fill);
  backdrop-filter: blur(28px) saturate(1.6);
  -webkit-backdrop-filter: blur(28px) saturate(1.6);
  border: 1px solid var(--glass-border);
  border-top-color: var(--glass-rim);
  border-left-color: rgba(255,255,255,0.3);
  border-radius: var(--r-panel);
  box-shadow: var(--glass-shadow);
  transition: transform 400ms cubic-bezier(0.4,0,0.2,1),
              backdrop-filter 400ms ease,
              box-shadow 400ms ease;
}
.glass:hover {
  transform: translateY(-4px);
  backdrop-filter: blur(36px) saturate(1.8);
  box-shadow: var(--glass-shadow-hover);
}

.card { padding: 32px; }
.card.glass { padding: 32px; }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 14px 28px;
  border-radius: var(--r-pill);
  border: 1px solid var(--glass-border);
  border-top-color: var(--glass-rim);
  background: var(--glass-fill);
  backdrop-filter: blur(20px);
  color: var(--glass-text);
  font-family: inherit;
  font-weight: 500;
  font-size: 16px;
  cursor: pointer;
  transition: transform 300ms ease, background 300ms ease;
}
.btn:hover { transform: scale(1.02); background: var(--glass-fill-strong); }
.btn--primary {
  background: linear-gradient(135deg, var(--accent-violet), var(--accent-pink));
  border: 1px solid rgba(255,255,255,0.3);
  box-shadow: 0 12px 32px rgba(124,58,237,0.4), inset 0 1px 0 rgba(255,255,255,0.4);
}
.btn--primary:hover { background: linear-gradient(135deg, #8B4EF0, #F057A0); }

/* Inputs */
.input {
  width: 100%;
  padding: 14px 18px;
  border-radius: var(--r-input);
  background: var(--glass-fill);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  color: var(--glass-text);
  font-family: inherit;
  font-size: 16px;
  outline: none;
  transition: box-shadow 240ms ease, border-color 240ms ease;
}
.input:focus {
  border-color: var(--accent-violet);
  box-shadow: 0 0 0 4px rgba(124,58,237,0.4);
}

/* Floating pill nav */
.nav {
  position: sticky; top: 16px; z-index: 50;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 20px;
  border-radius: var(--r-pill);
  background: var(--glass-fill);
  backdrop-filter: blur(24px) saturate(1.6);
  border: 1px solid var(--glass-border);
  border-top-color: var(--glass-rim);
  box-shadow: 0 12px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3);
}
.nav-item {
  padding: 8px 16px;
  border-radius: var(--r-pill);
  color: var(--glass-text);
  font-weight: 500;
  text-decoration: none;
  transition: background 240ms ease;
}
.nav-item:hover { background: var(--glass-fill-strong); }

/* Icon in glass pill with colored inner glow */
.icon-glass {
  width: 44px; height: 44px;
  display: grid; place-items: center;
  border-radius: 12px;
  background: var(--glass-fill);
  backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  box-shadow: inset 0 0 20px rgba(124,58,237,0.3);
}
.icon-glass svg { color: var(--glass-text); width: 20px; height: 20px; stroke-width: 1.5; }`,

  mandatoryOrnaments: [
    "Full-viewport animated aurora background via body::before (5 radial-gradient blobs + blur 100px + 32s drift animation)",
    "SVG noise texture overlay at ~4% opacity across the whole page for grain (body::after)",
    "Every card, panel, modal uses the .glass class with backdrop-filter + rim-light border",
    "Hero headline uses .gradient-text (animated background-clip gradient shifting)",
    "Sticky floating glass PILL navbar (.nav) — never a full-width bar",
    "At least one nested glass composition (glass card containing glass buttons or an inner glass panel)",
    "Icons live inside .icon-glass pills with a colored inner glow",
    "Every glass surface visibly lifts on hover with translateY(-4px) + blur increase",
    "At least one testimonial or feature card floating at a slight angle offset (transform: rotate(-1.5deg)) for depth",
  ],

  designQualityRequirements: [
    "The aurora must be so vivid the page looks like a Windows Vista/macOS Big Sur wallpaper without content",
    "Every panel reveals the aurora through it — you can trace the color shifts through the blur",
    "Nothing on the page is opaque except product screenshots inside glass cards",
    "The rim-light on panel edges is visible — this is the tell of quality glass",
    "Motion is slow and dreamy — the aurora drifts, panels ease, nothing snaps",
    "The page looks equally beautiful with content covered (aurora + glass shapes carry the design)",
  ],
};
