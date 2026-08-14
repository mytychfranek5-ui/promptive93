import type { DesignStyleSpec } from "./types";

export const spatialUi: DesignStyleSpec = {
  slug: "spatial-ui",
  displayName: "Spatial UI (visionOS)",
  tagline: "Cinematic frosted panels floating at different depths in a warm-lit environment",
  oneLineDNA:
    "Multi-layered dark frosted glass panels floating at different Z-depths in a soft warm-lit 3D environment, with rim-lit top edges, spring physics motion, cursor spotlight, and mesh gradient orbs blooming behind the content.",
  immediateRecognitionCues: [
    "Real environmental background — softly-lit interior photo OR warm gradient (#2A2620 → #1A1815)",
    "Multiple frosted dark glass panels floating at different Z-depths / scales",
    "Rim-light on top edge of every panel (border-top: brighter than other sides)",
    "Blurred mesh-gradient orbs (cyan / lavender / orange) blooming behind content",
    "Spring-physics motion — panels overshoot slightly, gently breathe (scale 1 → 1.005 at 6s loop)",
    "Cursor emits a soft radial glow that illuminates content underneath",
    "Text near-white 90-95% opacity, SF Pro Display weight 300-500 (never heavy)",
    "Radius 22-30px on everything — no sharp edges",
  ],

  referenceGallery: {
    realSites: [
      {
        name: "Apple Vision Pro pages",
        url: "apple.com/apple-vision-pro",
        why: "Reference implementation of visionOS aesthetic on marketing",
      },
      {
        name: "Apple visionOS developer pages",
        url: "developer.apple.com/visionos",
        why: "Panel composition + depth cues in the wild",
      },
      {
        name: "Framer spatial demos",
        url: "framer.com/gallery",
        why: "Community spatial-UI landing pages",
      },
      {
        name: "Rewind AI",
        url: "rewind.ai",
        why: "Uses spatial glass composition with ambient environment",
      },
    ],
    searchTerms: [
      "Dribbble: visionOS UI",
      "Dribbble: Apple Vision Pro concept",
      "Behance: spatial computing UI",
      "Awwwards: spatial landing",
      "Godly: visionOS site",
      "Mobbin: Apple Vision Pro app",
    ],
  },

  colorSystem: {
    philosophy:
      "Warm ambient environment (never cold-blue tech). Palette is 90% neutral warm-greys and off-whites; one vivid accent that GLOWS. Depth comes from luminance shifts, not hue.",
    tokens: [
      {
        name: "--env-warm",
        hex: "#2A2620",
        role: "environment ambient warm",
        usage: "body base warm-dark",
      },
      {
        name: "--env-warm-dark",
        hex: "#1A1815",
        role: "environment ambient dark",
        usage: "body gradient dark end",
      },
      {
        name: "--sp-text",
        hex: "rgba(245,240,232,0.95)",
        role: "primary text",
        usage: "warm near-white for legibility on glass",
      },
      {
        name: "--sp-text-muted",
        hex: "rgba(245,240,232,0.65)",
        role: "meta text",
        usage: "captions on panels",
      },
      {
        name: "--sp-glass",
        hex: "rgba(28,28,32,0.55)",
        role: "panel fill",
        usage: "backdrop-blurred panel background",
      },
      {
        name: "--sp-glass-strong",
        hex: "rgba(28,28,32,0.7)",
        role: "denser panel",
        usage: "for reading-heavy panels",
      },
      {
        name: "--sp-border",
        hex: "rgba(255,255,255,0.15)",
        role: "panel edge",
        usage: "0.5px border on all sides",
      },
      {
        name: "--sp-rim",
        hex: "rgba(255,255,255,0.35)",
        role: "top rim light",
        usage: "border-top brightening + inset top highlight",
      },
      {
        name: "--sp-accent-cyan",
        hex: "#00D4FF",
        role: "primary glow accent",
        usage: "hover glows, key CTA glow",
      },
      {
        name: "--sp-accent-lavender",
        hex: "#B084EB",
        role: "secondary glow accent",
        usage: "secondary highlights, mesh orbs",
      },
      {
        name: "--sp-accent-orange",
        hex: "#FF6B35",
        role: "warm glow accent",
        usage: "sunset warmth in orbs, warmth glows",
      },
    ],
    palettesDontUse: [
      "Cold blue-toned dark UI (feels like Windows, not visionOS)",
      "Pure black (#000) — kills warmth",
      "Multiple saturated colors used together (spatial uses ONE glowing accent at a time)",
      "Neutral cool greys",
    ],
  },

  typography: {
    philosophy:
      "SF Pro Display, weights 300-500 only. Light because visionOS text sits on glass and lightness increases spatial clarity. Never heavy.",
    display: {
      family: "'SF Pro Display', 'Inter', system-ui, sans-serif",
      weight: 400,
      tracking: "-0.015em",
    },
    body: {
      family: "'SF Pro Display', 'Inter', system-ui, sans-serif",
      weight: 300,
      size: "17px",
      leading: 1.55,
    },
    rules: [
      "Never use weight > 500 — visionOS type is intentionally light",
      "Slightly loose tracking on body (0.005em) improves spatial legibility",
      "Text on glass gets a subtle drop-shadow: 0 1px 2px rgba(0,0,0,0.3) to lift off the surface",
      "Numbers use tabular-nums",
    ],
  },

  spacing: {
    philosophy: "Generous. Each panel needs breathing room to establish its depth.",
    unit: "8px baseline",
    sectionPadding: "120-160px vertical desktop, 80px mobile",
    density: "Medium — dense within panels, generous between panels.",
    rules: [
      "Panel padding 32-48px",
      "Gap between panels 24-40px",
      "Section gap 120-160px",
      "Never place panels edge-to-edge — depth requires visible environment gaps",
    ],
  },

  layout: {
    philosophy:
      "Layered depth composition. Panels at different Z-depths and slight scales create a spatial scene.",
    heroPattern:
      "Main foreground glass panel front-center with headline + CTAs. 1-2 secondary panels behind at slight scale (0.9) and slight rotation/offset for parallax depth. Warm ambient environment showing through.",
    sectionCompositionRules: [
      "At least one hero-adjacent section shows 2-3 panels at DIFFERENT Z-depths (use translateZ / scale)",
      "Feature grid uses individual glass panels each with their own subtle depth offset",
      "Nav sits at the top as a floating glass pill — never fixed to viewport edges",
      "Mesh-gradient orbs bloom behind foreground panels in every section",
    ],
  },

  components: {
    button:
      "Pill radius 999px, glass fill with backdrop-blur(30px), 0.5px rim border. Primary variant adds accent-color glow shadow. Hover: bg brightens + soft accent glow shadow blooms.",
    card: "Radius 28px, glass fill (rgba(28,28,32,0.55)) with backdrop-blur(40px) saturate(1.4), 0.5px border with brighter top-edge (rim-light), inset top highlight, drop shadow with warm environment blur. Hover: translateZ(20px) scale(1.02) + accent glow (0 0 60px rgba(cyan, 0.3)).",
    input:
      "Glass fill same as card, radius 16px, 0.5px rim border. Focus: accent-cyan glow ring, no color change.",
    nav: "Floating glass pill at top, padding 12px 24px, backdrop-blur(30px), pinned 24px from viewport top.",
    hero: "Warm environment background + main foreground panel with headline + 1-2 secondary panels floating behind at Z-depth offsets. Mesh orbs bloom behind. Cursor spotlight enabled.",
    footer:
      "Wide glass panel at page bottom with link groups, subtle rim-light. Mesh orb visible behind.",
  },

  iconography:
    "Thin-line 1.5px stroke (SF Symbols style — Lucide, Phosphor). Placed inside small glass pill/tile with soft accent inner glow.",
  illustrations:
    "Mesh-gradient orbs, floating 3D primitives (spheres, cylinders), Apple-style crystal/glass renders. Never flat SVG. Never stock illustrations.",
  imageTreatment:
    "Product screenshots framed in glass panels with rim-light. Apply slight saturate(1.05) + brightness(0.98) to blend into ambient environment.",
  backgroundTreatment:
    "Warm radial gradient (radial-gradient(ellipse at 30% 20%, var(--env-warm), var(--env-warm-dark))) as base. Blurred mesh-gradient orbs in accent colors (cyan + lavender + orange) as body::before at 25% opacity, blurred 60px+. Optional: photographic warm interior background with dark radial vignette.",

  animation: {
    philosophy:
      "Spring physics with gentle overshoot. Panels breathe. Cursor illuminates. Nothing is snappy.",
    easing: "cubic-bezier(0.34, 1.56, 0.64, 1) (spring with gentle overshoot)",
    duration: "500-700ms hover, 6s ambient breathing loops",
    signatureMotions: [
      "Panels breathe: scale(1 → 1.005) at 6s ease-in-out infinite loop",
      "Panel hover: translateZ(20px) scale(1.02) with spring easing, plus accent-color glow shadow blooms",
      "Cursor spotlight: soft radial glow follows cursor across content, revealing detail underneath",
      "Panel entrance: fade + translateY(30px) + slight scale from 0.95, spring 700ms, staggered by 120ms",
      "Mesh orbs drift slowly: 40s translate loop",
      "Text on hover of interactive elements gets subtle glow",
      "Section transitions: parallax between foreground panels and background environment",
    ],
  },

  interactions: {
    cursor:
      "Custom cursor: soft radial glow (60px diameter, accent-color at 20% opacity, blurred). Illuminates content underneath. Fades out when idle.",
    hover:
      "Panels lift in Z (translateZ + scale) with accent glow shadow bloom. Never a hard color change.",
    scroll:
      "Background environment parallaxes gently (opposite direction). Depth-of-field on backmost panels (slight blur).",
    micro: [
      "Numbers count up with spring overshoot when in view",
      "Icons pulse inner glow on hover",
      "Toasts spawn at cursor position with spring scale-in",
      "Modals emerge from center with translateZ scale-in from behind",
      "Buttons ripple with accent-color pulse on click",
    ],
  },

  dontDo: [
    "❌ NEVER pure black background — always warm ambient environment",
    "❌ NEVER cold-blue palette — visionOS is intentionally warm",
    "❌ NEVER heavy font weights (> 500) — light weights = spatial clarity",
    "❌ NEVER flat 2D panels — every panel needs depth via translateZ / shadow / rim-light",
    "❌ NEVER omit the mesh-gradient orbs behind content",
    "❌ NEVER static panels — MUST have breathing animation (6s scale loop)",
    "❌ NEVER omit the cursor spotlight interaction",
    "❌ NEVER sharp corners — minimum radius 22px",
    "❌ NEVER linear easing — must be spring physics",
    "❌ NEVER thin rim-light or no rim-light on panels",
    "❌ NEVER opaque panels — must have backdrop-blur showing environment through",
    "❌ NEVER Tailwind default dark:bg-gray-900",
    "❌ NEVER a single flat plane of content — must show Z-depth via panel stacking",
  ],
  mustDo: [
    "✓ Body has warm environment radial-gradient (--env-warm → --env-warm-dark)",
    "✓ Body::before has at least 2 mesh-gradient orbs (accent-cyan + accent-lavender) blurred 60px+",
    "✓ Every card, panel, modal uses .panel class with backdrop-blur(40px) + rim-light border",
    "✓ Every panel has the 6s breathing scale animation applied",
    "✓ Hero shows 2-3 panels at DIFFERENT Z-depths (translateZ or scale variations)",
    "✓ Cursor spotlight is enabled via body-level custom cursor with radial-glow follow",
    "✓ Hover on interactive elements triggers accent-color glow shadow bloom",
    "✓ Nav is a floating glass PILL at top, not a full-width bar",
    "✓ Type uses SF Pro Display / Inter at weights 300-500 only",
  ],
  commonAIMistakes: [
    {
      mistake: "Uses generic dark theme with `bg-gray-900` and calls it spatial UI",
      fix: "MUST use the warm radial environment gradient (--env-warm to --env-warm-dark). Cold dark themes fail.",
    },
    {
      mistake: "Panels are all at the same visual depth — no Z-stacking",
      fix: "Hero MUST show 2-3 panels with different translateZ / scale offsets. Depth is the tell.",
    },
    {
      mistake: "Skips the mesh-gradient orbs — background is flat",
      fix: "Body::before MUST have blurred orbs blooming in accent colors. Otherwise it's just dark glassmorphism.",
    },
    {
      mistake: "Uses heavy font weights on panels — text feels 'stuck to' glass",
      fix: "Weights 300-500 only. Light type increases spatial clarity.",
    },
    {
      mistake: "Omits the cursor spotlight",
      fix: "MUST include the cursor-follow radial glow via JS in the starter.",
    },
    {
      mistake: "Panels have no rim-light on top edge",
      fix: "Every panel's border-top must be brighter (--sp-rim) + inset 0 1px 0 rgba(255,255,255,0.3) inset highlight. This is the visionOS tell.",
    },
    {
      mistake: "Uses cold cyan / neon colors together — feels like cyberpunk",
      fix: "One accent at a time, and always paired with warm ambient environment. Cyberpunk it is not.",
    },
  ],

  starterCSS: `/* ═══ SPATIAL UI (visionOS) DESIGN SYSTEM — do NOT modify token values ═══ */
:root {
  --env-warm: #2A2620;
  --env-warm-dark: #1A1815;
  --sp-text: rgba(245,240,232,0.95);
  --sp-text-muted: rgba(245,240,232,0.65);
  --sp-glass: rgba(28,28,32,0.55);
  --sp-glass-strong: rgba(28,28,32,0.7);
  --sp-border: rgba(255,255,255,0.15);
  --sp-rim: rgba(255,255,255,0.35);
  --sp-accent-cyan: #00D4FF;
  --sp-accent-lavender: #B084EB;
  --sp-accent-orange: #FF6B35;
  --sp-r: 28px;
  --sp-r-pill: 999px;
  --sp-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --sp-panel-shadow:
    0 40px 80px -20px rgba(0,0,0,0.6),
    0 8px 24px -8px rgba(0,0,0,0.4),
    inset 0 1px 0 rgba(255,255,255,0.3);
  --sp-panel-shadow-hover:
    0 60px 120px -20px rgba(0,0,0,0.7),
    0 0 60px rgba(0,212,255,0.35),
    inset 0 1px 0 rgba(255,255,255,0.4);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  background: radial-gradient(ellipse at 30% 20%, var(--env-warm) 0%, var(--env-warm-dark) 100%);
  color: var(--sp-text);
  font-family: 'SF Pro Display', 'Inter', system-ui, sans-serif;
  font-weight: 300;
  font-size: 17px;
  line-height: 1.55;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  perspective: 2000px;
  cursor: none; /* custom cursor takes over */
}

/* Mesh orbs — bloom behind content */
body::before {
  content: '';
  position: fixed; inset: 0;
  background:
    radial-gradient(300px 300px at 15% 30%, rgba(0,212,255,0.25), transparent 60%),
    radial-gradient(400px 400px at 85% 70%, rgba(176,132,235,0.22), transparent 60%),
    radial-gradient(350px 350px at 50% 90%, rgba(255,107,53,0.18), transparent 60%);
  filter: blur(60px);
  z-index: 0;
  pointer-events: none;
  animation: sp-orbs 40s ease-in-out infinite alternate;
}
@keyframes sp-orbs {
  to { transform: translate(-4%, 3%) scale(1.15); }
}

/* Cursor spotlight — the visionOS signature */
.sp-cursor {
  position: fixed;
  top: 0; left: 0;
  width: 80px; height: 80px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,212,255,0.35) 0%, transparent 60%);
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 9999;
  transition: transform 120ms ease-out, opacity 300ms ease;
  mix-blend-mode: screen;
}

h1, h2, h3 {
  font-family: inherit;
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.05;
  color: var(--sp-text);
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
  margin: 0;
}
h1 { font-size: clamp(48px, 8vw, 96px); font-weight: 400; }
h2 { font-size: clamp(36px, 5vw, 64px); font-weight: 400; }
h3 { font-size: clamp(22px, 3vw, 32px); font-weight: 500; }

/* THE panel — every card, modal, section container uses this */
.panel {
  position: relative;
  padding: 40px;
  border-radius: var(--sp-r);
  background: var(--sp-glass);
  backdrop-filter: blur(40px) saturate(1.4);
  -webkit-backdrop-filter: blur(40px) saturate(1.4);
  border: 0.5px solid var(--sp-border);
  border-top: 0.5px solid var(--sp-rim);
  box-shadow: var(--sp-panel-shadow);
  transform-style: preserve-3d;
  animation: sp-breathe 6s ease-in-out infinite;
  transition: transform 500ms var(--sp-spring), box-shadow 500ms var(--sp-spring);
}
.panel:hover {
  transform: translateZ(20px) scale(1.02);
  box-shadow: var(--sp-panel-shadow-hover);
}
@keyframes sp-breathe {
  0%,100% { transform: scale(1) translateZ(0); }
  50% { transform: scale(1.005) translateZ(2px); }
}

/* Depth variants for hero panel-stacking */
.panel--back { transform: scale(0.9) translateZ(-40px) rotateY(-2deg); opacity: 0.85; }
.panel--front { transform: translateZ(0); }
.panel--floating { transform: translateZ(30px) rotateY(1deg); }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 14px 28px;
  border-radius: var(--sp-r-pill);
  color: var(--sp-text);
  font-family: inherit;
  font-weight: 400;
  font-size: 16px;
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(30px);
  border: 0.5px solid var(--sp-border);
  border-top: 0.5px solid var(--sp-rim);
  cursor: none;
  transition: all 400ms var(--sp-spring);
}
.btn:hover {
  background: rgba(255,255,255,0.2);
  box-shadow: 0 0 40px rgba(0,212,255,0.4);
  transform: translateZ(10px);
}
.btn--primary {
  background: linear-gradient(135deg, rgba(0,212,255,0.3), rgba(176,132,235,0.3));
  border-color: rgba(255,255,255,0.3);
  box-shadow: 0 12px 32px rgba(0,212,255,0.3), inset 0 1px 0 rgba(255,255,255,0.35);
}

/* Inputs */
.input {
  width: 100%;
  padding: 14px 20px;
  border-radius: 16px;
  background: var(--sp-glass);
  backdrop-filter: blur(30px);
  border: 0.5px solid var(--sp-border);
  color: var(--sp-text);
  font-family: inherit;
  font-size: 16px;
  outline: none;
  transition: box-shadow 240ms ease;
}
.input:focus { box-shadow: 0 0 0 3px rgba(0,212,255,0.4); }

/* Nav */
.nav {
  position: sticky; top: 24px; z-index: 50;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 20px;
  border-radius: var(--sp-r-pill);
  background: var(--sp-glass);
  backdrop-filter: blur(30px);
  border: 0.5px solid var(--sp-border);
  border-top: 0.5px solid var(--sp-rim);
  box-shadow: var(--sp-panel-shadow);
}
.nav-item {
  padding: 8px 16px;
  border-radius: var(--sp-r-pill);
  color: var(--sp-text);
  text-decoration: none;
  font-weight: 400;
  transition: background 240ms ease;
}
.nav-item:hover { background: rgba(255,255,255,0.15); }

/* Icon in glass tile */
.icon-glass {
  width: 44px; height: 44px;
  display: grid; place-items: center;
  border-radius: 14px;
  background: var(--sp-glass);
  backdrop-filter: blur(20px);
  border: 0.5px solid var(--sp-border);
  box-shadow: inset 0 0 20px rgba(0,212,255,0.3);
}

/* JS init: enable cursor spotlight (drop into page bottom) */
/*
<script>
(() => {
  const c = document.createElement('div');
  c.className = 'sp-cursor';
  document.body.appendChild(c);
  document.addEventListener('mousemove', e => {
    c.style.transform = 'translate(' + (e.clientX - 40) + 'px, ' + (e.clientY - 40) + 'px)';
  });
})();
</script>
*/`,

  mandatoryOrnaments: [
    "Body has warm radial environment gradient (--env-warm → --env-warm-dark) — NOT solid dark",
    "Body::before has at least 2 blurred mesh-gradient orbs (cyan + lavender + orange) with drift animation",
    "Cursor spotlight enabled via JS — soft radial glow follows the cursor across the page",
    "Every card, panel uses .panel with backdrop-blur(40px) + rim-light + breathing animation",
    "Hero shows 2-3 panels at different Z-depths (use .panel--back / .panel--front / .panel--floating)",
    "Every panel has the 6s scale-breathe animation",
    "Nav is a floating glass PILL (.nav) pinned 24px from top with rim-light",
    "Interactive elements get an accent-color glow shadow on hover (0 0 40px rgba(cyan, 0.4))",
    "Icons live inside .icon-glass tiles with soft accent inner glow",
    "Type shadow present on headings (0 1px 2px rgba(0,0,0,0.3)) to lift text off glass",
  ],

  designQualityRequirements: [
    "The page must look like a scene from an Apple Vision Pro keynote",
    "Depth is unmistakable — you can see panels layered in Z",
    "Warmth pervades — never feels like cold Windows tech UI",
    "Motion is spring-based and organic — panels breathe, cursor illuminates",
    "The cursor spotlight is the moment that convinces viewers it's spatial",
    "Nothing feels flat — every surface has translucent depth",
    "The environment (warm gradient + mesh orbs) carries as much of the design as the content",
  ],
};
