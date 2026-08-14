import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";

export const uiDesignerAgent: AgentDefinition = {
  id: "ui-designer",
  name: "UI Designer",
  role: "Design System",
  description: "Creates the complete design system: colors, typography, spacing, and components",
  icon: "🎨",
  color: "#60a5fa",
  run: (ctx: AgentContext): AgentResult => {
    const { settings, preset } = ctx;

    const content = `# UI DESIGNER — COMPLETE DESIGN SYSTEM

## Design Philosophy

${preset.colorPhilosophy}

**Design Principles:**
${generateDesignPrinciples(settings, preset)}

---

## Color System

### Primary Palette

\`\`\`css
/* Core colors — ${preset.name} Design Language */
:root {
  /* Primary */
  ${generateColorVars(settings, preset)}

  /* Semantic */
  --color-success: #22c55e;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #3b82f6;

  /* Neutral Scale */
  --neutral-50: ${getNeutralScale(settings.stylePreset)[0]};
  --neutral-100: ${getNeutralScale(settings.stylePreset)[1]};
  --neutral-200: ${getNeutralScale(settings.stylePreset)[2]};
  --neutral-300: ${getNeutralScale(settings.stylePreset)[3]};
  --neutral-400: ${getNeutralScale(settings.stylePreset)[4]};
  --neutral-500: ${getNeutralScale(settings.stylePreset)[5]};
  --neutral-600: ${getNeutralScale(settings.stylePreset)[6]};
  --neutral-700: ${getNeutralScale(settings.stylePreset)[7]};
  --neutral-800: ${getNeutralScale(settings.stylePreset)[8]};
  --neutral-900: ${getNeutralScale(settings.stylePreset)[9]};
  --neutral-950: ${getNeutralScale(settings.stylePreset)[10]};
}
\`\`\`

### Color Usage Rules

${generateColorUsageRules(settings, preset)}

---

## Typography System

### Font Stack

\`\`\`css
/* Primary: ${preset.displayFont} */
@import url('${getFontImportUrl(preset)}');

:root {
  --font-display: ${preset.displayFont};
  --font-body: ${preset.bodyFont};
  --font-mono: ${preset.monoFont};
}
\`\`\`

### Type Scale

\`\`\`css
/* Fluid typography using clamp() */
:root {
  /* Display */
  --text-hero: clamp(3rem, 8vw, ${getHeroFontSize(settings)});
  --text-display: clamp(2.25rem, 5vw, ${getDisplayFontSize(settings)});
  --text-headline: clamp(1.75rem, 3.5vw, 3rem);
  --text-title: clamp(1.375rem, 2.5vw, 2rem);
  --text-subtitle: clamp(1.125rem, 2vw, 1.5rem);

  /* Body */
  --text-body-lg: 1.125rem;     /* 18px */
  --text-body: 1rem;            /* 16px */
  --text-body-sm: 0.9375rem;    /* 15px */
  --text-caption: 0.875rem;     /* 14px */
  --text-label: 0.8125rem;      /* 13px */
  --text-micro: 0.75rem;        /* 12px */

  /* Line Heights */
  --leading-tight: 1.15;
  --leading-snug: 1.35;
  --leading-normal: 1.6;
  --leading-relaxed: 1.75;
  --leading-loose: 1.9;

  /* Font Weights */
  --weight-thin: 100;
  --weight-light: 300;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
  --weight-extrabold: 800;
  --weight-black: 900;

  /* Letter Spacing */
  --tracking-tight: -0.04em;
  --tracking-snug: -0.02em;
  --tracking-normal: 0em;
  --tracking-wide: 0.05em;
  --tracking-wider: 0.1em;
  --tracking-widest: 0.2em;
}
\`\`\`

### Typography Usage Guidelines

**Hero Headlines:** font-size: var(--text-hero), font-weight: ${preset.fontWeightHero}, letter-spacing: ${preset.letterSpacingHero}, line-height: var(--leading-tight)
**Section Titles:** font-size: var(--text-display), font-weight: 700, line-height: var(--leading-snug)
**Card Titles:** font-size: var(--text-title), font-weight: 600, line-height: var(--leading-snug)
**Body Text:** font-size: var(--text-body), font-weight: 400, line-height: var(--leading-normal)
**Labels/Eyebrows:** font-size: var(--text-label), font-weight: 500, text-transform: ${preset.textTransform || "uppercase"}, letter-spacing: var(--tracking-wide)

${preset.textTransform === "uppercase" ? "ALL section labels must be uppercase with wider tracking." : ""}

---

## Spacing System

### Base Scale (4px base unit)

\`\`\`css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */
  --space-40: 10rem;    /* 160px */
  --space-48: 12rem;    /* 192px */

  /* Section padding */
  --section-padding-y: ${preset.sectionPadding};
  --section-padding-x: clamp(1.5rem, 5vw, 6rem);

  /* Container */
  --container-max: ${getContainerMax(settings.stylePreset)};
  --container-padding: clamp(1rem, 4vw, 3rem);
}
\`\`\`

**Spacing philosophy:** ${preset.spacingPhilosophy}

---

## Border Radius

\`\`\`css
:root {
  --radius-sm: ${getRadius(settings.stylePreset, "sm")};
  --radius-md: ${getRadius(settings.stylePreset, "md")};
  --radius-lg: ${getRadius(settings.stylePreset, "lg")};
  --radius-xl: ${getRadius(settings.stylePreset, "xl")};
  --radius-2xl: ${getRadius(settings.stylePreset, "2xl")};
  --radius-full: 9999px;
}
\`\`\`

---

## Shadow & Elevation System

\`\`\`css
:root {
  ${generateShadows(settings.stylePreset)}
}
\`\`\`

---

## Layout Grid System

${preset.gridSystem}

\`\`\`css
/* Grid configuration */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-6);
}

/* Common layout patterns */
.layout-split { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-16); align-items: center; }
.layout-thirds { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-8); }
.layout-feature { display: grid; grid-template-columns: 7fr 5fr; gap: var(--space-16); }
.layout-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--space-6); }
\`\`\`

---

## Component Design Specifications

### Navigation

${preset.navStyle}

\`\`\`
Structure: Logo | Nav Items (center or left) | CTA Button (right)
Height: 64-72px desktop, 56px mobile
Background: ${getNavBackground(settings.stylePreset)}
Behavior: Fixed/sticky, ${settings.stylePreset === "minimal" || settings.stylePreset === "apple" ? "backdrop-filter on scroll" : "consistent background"}
Mobile: Hamburger menu with ${getMobileMenuStyle(settings.stylePreset)}
\`\`\`

### Hero Section

${preset.heroStyle}

\`\`\`
Layout: ${getHeroLayout(settings.stylePreset)}
Content hierarchy:
  1. Eyebrow label (optional): small, uppercase, muted color
  2. Main headline: massive, dominant
  3. Subheadline: one concise paragraph
  4. CTA group: primary + secondary
  5. Social proof (optional): avatars, count, or logos
  6. Hero visual: right side, below, or full-bleed background
\`\`\`

### Cards

${preset.cardStyle}

\`\`\`
Background: ${getCardBackground(settings.stylePreset)}
Border: ${getCardBorder(settings.stylePreset)}
Border-radius: var(--radius-${settings.stylePreset === "luxury" || settings.stylePreset === "architecture" ? "sm" : "lg"})
Padding: var(--space-6) to var(--space-8)
Shadow: var(--shadow-card)
Hover: ${getCardHover(settings.stylePreset)}
\`\`\`

### Buttons

${preset.buttonStyle}

\`\`\`css
/* Primary Button */
.btn-primary {
  background: ${getPrimaryButtonBg(settings.stylePreset)};
  color: ${getPrimaryButtonText(settings.stylePreset)};
  border: none;
  border-radius: var(--radius-md);
  padding: 0.75rem 1.75rem;
  font-weight: 600;
  font-size: 0.9375rem;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px; /* Accessibility minimum touch target */
}
.btn-primary:hover {
  ${getPrimaryButtonHover(settings.stylePreset)}
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: ${getSecondaryButtonColor(settings.stylePreset)};
  border: 1.5px solid ${getSecondaryButtonBorder(settings.stylePreset)};
  border-radius: var(--radius-md);
  padding: 0.75rem 1.75rem;
  font-weight: 500;
  font-size: 0.9375rem;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
}
.btn-secondary:hover {
  background: ${getSecondaryButtonHoverBg(settings.stylePreset)};
}

/* Icon Button */
.btn-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-icon:hover {
  background: var(--color-surface-hover);
}
\`\`\`

### Form Elements

\`\`\`css
.input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1.5px solid ${getInputBorder(settings.stylePreset)};
  border-radius: var(--radius-md);
  background: ${getInputBackground(settings.stylePreset)};
  color: ${getInputColor(settings.stylePreset)};
  font-size: 0.9375rem;
  line-height: 1.5;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  outline: none;
}
.input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px ${getFocusRing(settings.stylePreset)};
}
.input::placeholder {
  color: var(--color-text-muted);
}
\`\`\`

---

## Icon System

**Style:** ${preset.iconStyle}
**Recommended library:** ${getIconLibrary(settings.stylePreset)}
**Size standards:** 16px (inline), 20px (UI), 24px (prominent), 32px+ (decorative)
**Color:** Inherit from context or use specific semantic colors

---

## Responsive Breakpoints

\`\`\`css
/* Mobile-first breakpoints */
/* xs: 0-479px (mobile) */
/* sm: 480-639px (large mobile) */
/* md: 640-767px (tablet portrait) */
/* lg: 768-1023px (tablet landscape) */
/* xl: 1024-1279px (desktop) */
/* 2xl: 1280-1535px (large desktop) */
/* 3xl: 1536px+ (ultra-wide) */

:root {
  --breakpoint-sm: 480px;
  --breakpoint-md: 640px;
  --breakpoint-lg: 768px;
  --breakpoint-xl: 1024px;
  --breakpoint-2xl: 1280px;
}
\`\`\`

**Responsive philosophy:** ${getResponsivePhilosophy(settings)}

---

## Dark Mode

**Default mode:** ${settings.darkMode}
${getDarkModeSpecs(settings)}`;

    return {
      section: "Design System",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function generateDesignPrinciples(
  settings: { stylePreset: string },
  preset: { adjectives: string[] },
): string {
  return preset.adjectives
    .slice(0, 5)
    .map(
      (adj, i) =>
        `${i + 1}. **${adj.charAt(0).toUpperCase() + adj.slice(1)}:** Every design decision should embody this quality`,
    )
    .join("\n");
}

function generateColorVars(
  settings: { stylePreset: string },
  preset: { primaryColor: string; accentColor: string; backgroundStyle: string },
): string {
  const colorSets: Record<string, string> = {
    apple: `
  /* Apple Design Language */
  --color-primary: #0071e3;
  --color-primary-hover: #0077ed;
  --color-primary-dark: #006cc7;
  --color-accent: #0071e3;
  --color-background: #ffffff;
  --color-background-dark: #1d1d1f;
  --color-surface: #f5f5f7;
  --color-surface-hover: #e8e8ed;
  --color-text: #1d1d1f;
  --color-text-secondary: #6e6e73;
  --color-text-muted: #86868b;
  --color-border: rgba(0,0,0,0.08);
  --color-border-strong: rgba(0,0,0,0.15);`,
    luxury: `
  /* Luxury Design Language */
  --color-primary: #C9A96E;
  --color-primary-hover: #BF9A5F;
  --color-accent: #C9A96E;
  --color-background: #0A0A0A;
  --color-surface: #141414;
  --color-surface-hover: #1e1e1e;
  --color-text: #F5ECD7;
  --color-text-secondary: #C0AE97;
  --color-text-muted: #7a6a58;
  --color-border: rgba(201,169,110,0.15);
  --color-border-strong: rgba(201,169,110,0.3);`,
    startup: `
  /* Startup Design Language */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-accent: #22d3ee;
  --color-background: #070712;
  --color-surface: rgba(255,255,255,0.04);
  --color-surface-hover: rgba(255,255,255,0.07);
  --color-text: rgba(255,255,255,0.92);
  --color-text-secondary: rgba(255,255,255,0.6);
  --color-text-muted: rgba(255,255,255,0.38);
  --color-border: rgba(255,255,255,0.08);
  --color-border-strong: rgba(255,255,255,0.15);
  --gradient-primary: linear-gradient(135deg, #3b82f6, #6366f1, #3b82f6);
  --gradient-accent: linear-gradient(135deg, #06b6d4, #3b82f6);`,
    fintech: `
  /* Fintech Design Language */
  --color-primary: #0F4C81;
  --color-primary-hover: #0a3d6b;
  --color-accent: #00C896;
  --color-background: #ffffff;
  --color-surface: #F4F6F9;
  --color-surface-hover: #EEF2F8;
  --color-text: #1a1a2e;
  --color-text-secondary: #4a5568;
  --color-text-muted: #718096;
  --color-border: #e2e8f0;
  --color-border-strong: #cbd5e0;`,
    ai: `
  /* AI Design Language */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-accent: #06b6d4;
  --color-accent-2: #60a5fa;
  --color-background: #07070f;
  --color-background-2: #0a0714;
  --color-surface: rgba(255,255,255,0.03);
  --color-surface-hover: rgba(59,130,246,0.08);
  --color-text: rgba(255,255,255,0.92);
  --color-text-secondary: rgba(255,255,255,0.58);
  --color-text-muted: rgba(255,255,255,0.35);
  --color-border: rgba(59,130,246,0.15);
  --color-border-strong: rgba(59,130,246,0.3);
  --gradient-primary: linear-gradient(135deg, #3b82f6, #6366f1);
  --gradient-accent: linear-gradient(135deg, #60a5fa, #818cf8, #60a5fa);`,
  };
  return colorSets[settings.stylePreset] || colorSets.startup;
}

function generateColorUsageRules(
  settings: { stylePreset: string },
  preset: { primaryColor: string },
): string {
  return `- **Primary color** (${preset.primaryColor.split(",")[0]}): CTAs, links, active states, key data points
- **Background:** Never use pure black (#000) or pure white (#fff) — use slightly off-tones for depth
- **Text:** Max 2 text colors. Primary for content, secondary for metadata/captions
- **Borders:** Extremely subtle — visible structure without visual noise
- **Semantic colors:** Only success/warning/error/info for their literal purposes, never decorative
- **${settings.stylePreset === "luxury" ? "Gold" : settings.stylePreset === "cyberpunk" ? "Neon" : "Accent"} colors:** Used sparingly — maximum 10% of any given surface`;
}

function getFontImportUrl(preset: { displayFont: string }): string {
  if (preset.displayFont.includes("Inter"))
    return "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap";
  if (preset.displayFont.includes("Cormorant"))
    return "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap";
  if (preset.displayFont.includes("Playfair"))
    return "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&display=swap";
  if (preset.displayFont.includes("Geist"))
    return "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&display=swap";
  return "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap";
}

function getHeroFontSize(settings: { stylePreset: string; luxuryLevel: number }): string {
  const sizes: Record<string, string> = {
    apple: "6.5rem",
    luxury: "7rem",
    startup: "6rem",
    agency: "8rem",
    cyberpunk: "5.5rem",
    minimal: "7rem",
    gaming: "6rem",
    fintech: "4.5rem",
    ai: "6rem",
    landing: "5rem",
  };
  const base = sizes[settings.stylePreset] || "5rem";
  return base;
}

function getDisplayFontSize(settings: { stylePreset: string }): string {
  const sizes: Record<string, string> = {
    apple: "4.5rem",
    luxury: "5rem",
    startup: "4rem",
    agency: "5rem",
    minimal: "5rem",
    gaming: "4rem",
    fintech: "3.5rem",
  };
  return sizes[settings.stylePreset] || "3.5rem";
}

function getContainerMax(preset: string): string {
  const maxes: Record<string, string> = {
    apple: "980px",
    luxury: "1140px",
    minimal: "860px",
    agency: "1400px",
    gaming: "1400px",
    fintech: "1200px",
    corporate: "1200px",
  };
  return maxes[preset] || "1200px";
}

function getRadius(preset: string, size: string): string {
  const radii: Record<string, Record<string, string>> = {
    luxury: { sm: "0px", md: "2px", lg: "4px", xl: "4px", "2xl": "4px" },
    architecture: { sm: "0px", md: "0px", lg: "2px", xl: "4px", "2xl": "4px" },
    automotive: { sm: "2px", md: "4px", lg: "4px", xl: "6px", "2xl": "8px" },
    cyberpunk: { sm: "0px", md: "2px", lg: "4px", xl: "4px", "2xl": "4px" },
    minimal: { sm: "0px", md: "4px", lg: "4px", xl: "6px", "2xl": "8px" },
    apple: { sm: "8px", md: "12px", lg: "18px", xl: "20px", "2xl": "28px" },
    startup: { sm: "8px", md: "12px", lg: "16px", xl: "24px", "2xl": "32px" },
    ai: { sm: "8px", md: "12px", lg: "16px", xl: "20px", "2xl": "28px" },
  };
  return (
    (radii[preset] || { sm: "4px", md: "8px", lg: "12px", xl: "16px", "2xl": "24px" })[size] ||
    "8px"
  );
}

function generateShadows(preset: string): string {
  const isDark = ["luxury", "startup", "ai", "gaming", "cyberpunk", "automotive"].includes(preset);
  if (isDark) {
    return `--shadow-xs: 0 1px 2px rgba(0,0,0,0.5);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.6);
  --shadow-card: 0 4px 6px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04);
  --shadow-md: 0 8px 24px rgba(0,0,0,0.5);
  --shadow-lg: 0 16px 40px rgba(0,0,0,0.6);
  --shadow-xl: 0 24px 64px rgba(0,0,0,0.7);
  --shadow-glow: 0 0 40px rgba(59,130,246,0.25), 0 0 80px rgba(59,130,246,0.1);
  --shadow-glow-sm: 0 0 20px rgba(59,130,246,0.2);`;
  }
  return `--shadow-xs: 0 1px 2px rgba(0,0,0,0.06);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-card: 0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.07);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.07), 0 8px 24px rgba(0,0,0,0.05);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.1), 0 16px 40px rgba(0,0,0,0.07);
  --shadow-xl: 0 16px 48px rgba(0,0,0,0.12);`;
}

function getNeutralScale(preset: string): string[] {
  const warmLight = [
    "#fafafa",
    "#f5f5f5",
    "#e5e5e5",
    "#d4d4d4",
    "#a3a3a3",
    "#737373",
    "#525252",
    "#404040",
    "#262626",
    "#171717",
    "#eef5ff",
  ];
  const warmDark = [
    "#faf9f7",
    "#f5f1eb",
    "#e6ddd4",
    "#cfc4b8",
    "#a89580",
    "#7a6a58",
    "#5c4e3e",
    "#42372a",
    "#2a2016",
    "#16100a",
    "#0a0603",
  ];
  const coolDark = [
    "#f8fafc",
    "#f1f5f9",
    "#e2e8f0",
    "#cbd5e1",
    "#94a3b8",
    "#64748b",
    "#475569",
    "#334155",
    "#1e293b",
    "#0f172a",
    "#020617",
  ];
  const dark = [
    "#f9fafb",
    "#f3f4f6",
    "#e5e7eb",
    "#d1d5db",
    "#9ca3af",
    "#6b7280",
    "#4b5563",
    "#374151",
    "#1f2937",
    "#eef5ff827",
    "#030712",
  ];
  if (["luxury", "restaurant", "hotel"].includes(preset)) return warmDark;
  if (["fintech", "medical", "corporate"].includes(preset)) return coolDark;
  return warmLight;
}

function getNavBackground(preset: string): string {
  const bgs: Record<string, string> = {
    apple: "rgba(255,255,255,0.8) with backdrop-filter: blur(20px)",
    luxury: "transparent, transitions to rgba(10,10,10,0.95) on scroll",
    startup: "rgba(7,7,18,0.8) with backdrop-filter: blur(20px)",
    minimal: "white, no background change on scroll",
  };
  return bgs[preset] || "white with subtle box-shadow on scroll";
}

function getMobileMenuStyle(preset: string): string {
  const styles: Record<string, string> = {
    apple: "full-screen overlay with spring animation",
    luxury: "full-screen takeover with slow reveal",
    agency: "full-screen with animated link entrance",
    minimal: "clean full-screen list",
  };
  return styles[preset] || "slide-in drawer panel from right";
}

function getHeroLayout(preset: string): string {
  const layouts: Record<string, string> = {
    apple: "Centered, max-width 692px. Headline → Subheadline → CTAs → Product image below",
    luxury: "Full-viewport image. Text overlay in lower third. Minimal.",
    startup: "Centered or left-aligned. Headline → Sub → CTAs → Dashboard screenshot mock",
    fintech: "Split: left text + right dashboard mockup in device frame",
    minimal: "Centered. Massive headline. Breathing space. Single CTA.",
  };
  return layouts[preset] || "Centered headline with visual below or beside";
}

function getCardBackground(preset: string): string {
  const bgs: Record<string, string> = {
    apple: "#ffffff (light mode) / #1c1c1e (dark mode)",
    luxury: "#141414 with gold borders",
    startup: "rgba(255,255,255,0.04) glassmorphism",
    minimal: "#ffffff with 1px border",
    fintech: "#ffffff with box-shadow",
  };
  return bgs[preset] || "neutral surface";
}

function getCardBorder(preset: string): string {
  const borders: Record<string, string> = {
    apple: "1px solid rgba(0,0,0,0.06)",
    luxury: "1px solid rgba(201,169,110,0.2)",
    startup: "1px solid rgba(255,255,255,0.08)",
    minimal: "1px solid #e5e5e5",
    fintech: "none (shadow instead)",
  };
  return borders[preset] || "1px solid var(--color-border)";
}

function getCardHover(preset: string): string {
  const hovers: Record<string, string> = {
    apple: "translateY(-2px), shadow increases",
    luxury: "border-color: rgba(201,169,110,0.4)",
    startup: "gradient border appears, glow effect",
    cyberpunk: "neon border glow intensifies",
    minimal: "border-color: #a3a3a3",
  };
  return hovers[preset] || "subtle lift + shadow increase";
}

function getPrimaryButtonBg(preset: string): string {
  const bgs: Record<string, string> = {
    apple: "#0071e3",
    luxury: "rgba(201,169,110,0.9)",
    startup: "linear-gradient(135deg, #3b82f6, #6366f1)",
    cyberpunk: "transparent (neon bordered)",
    minimal: "#000000",
    fintech: "#0F4C81",
    medical: "#0F4C81",
    ai: "linear-gradient(135deg, #2563eb, #6366f1)",
  };
  return bgs[preset] || "var(--color-primary)";
}

function getPrimaryButtonText(preset: string): string {
  return ["luxury", "cyberpunk"].includes(preset) ? "#0A0A0A" : "#ffffff";
}

function getPrimaryButtonHover(preset: string): string {
  const hovers: Record<string, string> = {
    apple: "background: #0077ed;",
    startup: "box-shadow: 0 8px 30px rgba(59,130,246,0.4);",
    cyberpunk: "box-shadow: 0 0 20px rgba(0,255,255,0.5);",
  };
  return hovers[preset] || "filter: brightness(1.08);";
}

function getSecondaryButtonColor(preset: string): string {
  return ["luxury", "startup", "ai", "gaming", "cyberpunk", "automotive"].includes(preset)
    ? "rgba(255,255,255,0.85)"
    : "var(--color-primary)";
}

function getSecondaryButtonBorder(preset: string): string {
  const borders: Record<string, string> = {
    luxury: "rgba(201,169,110,0.4)",
    startup: "rgba(255,255,255,0.15)",
    cyberpunk: "rgba(0,255,255,0.5)",
    apple: "#0071e3",
  };
  return borders[preset] || "var(--color-border)";
}

function getSecondaryButtonHoverBg(preset: string): string {
  return ["luxury", "startup", "ai", "gaming"].includes(preset)
    ? "rgba(255,255,255,0.06)"
    : "rgba(0,0,0,0.04)";
}

function getInputBorder(preset: string): string {
  const borders: Record<string, string> = {
    apple: "#d2d2d7",
    luxury: "rgba(201,169,110,0.2)",
    startup: "rgba(255,255,255,0.1)",
    minimal: "#e5e5e5",
    fintech: "#cbd5e0",
  };
  return borders[preset] || "#e2e8f0";
}

function getInputBackground(preset: string): string {
  return ["luxury", "startup", "ai", "gaming", "cyberpunk"].includes(preset)
    ? "rgba(255,255,255,0.05)"
    : "#ffffff";
}

function getInputColor(preset: string): string {
  return ["luxury", "startup", "ai", "gaming", "cyberpunk"].includes(preset)
    ? "rgba(255,255,255,0.9)"
    : "#1a1a1a";
}

function getFocusRing(preset: string): string {
  const rings: Record<string, string> = {
    apple: "rgba(0,113,227,0.25)",
    luxury: "rgba(201,169,110,0.2)",
    startup: "rgba(59,130,246,0.25)",
    fintech: "rgba(15,76,129,0.2)",
  };
  return rings[preset] || "rgba(99,102,241,0.2)";
}

function getIconLibrary(preset: string): string {
  const libs: Record<string, string> = {
    apple: "SF Symbols (use SVG replicas from the system style)",
    startup: "Lucide React or Phosphor Icons",
    luxury: "Custom SVG icons, thin 1px strokes",
    gaming: "Custom game-themed icons",
    fintech: "Lucide React in brand color",
    minimal: "Feather Icons or Lucide React",
    medical: "Lucide React or Phosphor Health icons",
  };
  return libs[preset] || "Lucide React";
}

function getResponsivePhilosophy(settings: {
  targetDevices: string[];
  stylePreset: string;
}): string {
  const hasMobile = settings.targetDevices.includes("mobile");
  const hasDesktop = settings.targetDevices.includes("desktop");
  if (hasMobile && hasDesktop)
    return "True responsive design. Mobile layout is not a simplified desktop. Each breakpoint gets intentional redesign, not just scaling.";
  if (hasMobile)
    return "Mobile-first approach. Design for mobile first, progressively enhance for larger screens.";
  return "Desktop-first with careful mobile adaptation. Maintain design quality at all sizes.";
}

function getDarkModeSpecs(settings: { darkMode: string; stylePreset: string }): string {
  if (settings.darkMode === "dark") {
    return `
**Dark mode only.** No light mode implementation needed.
- Background: Deep dark primary with subtle tints
- Cards: Slightly lighter than background (2-5% lighter)
- Text: Never pure white — use rgba(255,255,255,0.9) as maximum
- Borders: Barely visible — rgba(255,255,255,0.06-0.12)`;
  }
  if (settings.darkMode === "light") {
    return `
**Light mode only.** No dark mode implementation needed.
- Background: Pure white or very slight off-white
- Cards: White with subtle shadow or slightly elevated surface
- Text: Near-black for maximum legibility
- Borders: Very subtle light grey`;
  }
  return `
**System-responsive.** Support both light and dark modes via prefers-color-scheme.
Use CSS custom properties that swap values in @media (prefers-color-scheme: dark).
All color decisions must work in both contexts.`;
}
