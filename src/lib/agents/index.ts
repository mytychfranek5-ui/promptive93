import type {
  ProjectSettings,
  AgentOutput,
  GeneratedPrompt,
  PromptSection,
  ProjectAnalysis,
} from "@/lib/types";
import { getPreset } from "@/lib/presets";
import { estimateTokens, countWords, calculateQualityScore, generateId } from "@/lib/utils";
import { creativeDirectorAgent } from "./creative-director";
import { uiDesignerAgent } from "./ui-designer";
import { motionDesignerAgent } from "./motion-designer";
import { frontendArchitectAgent } from "./frontend-architect";
import { seoSpecialistAgent } from "./seo-specialist";
import { promptEngineerAgent } from "./prompt-engineer";
import type { AgentDefinition, AgentContext } from "./types";

// Additional lightweight agents
const brandStrategistAgent: AgentDefinition = {
  id: "brand-strategist",
  name: "Brand Strategist",
  role: "Brand Positioning",
  description: "Defines brand positioning, audience, and communication strategy",
  icon: "📊",
  color: "#f97316",
  run: (ctx) => {
    const { settings, preset } = ctx;
    const content = `# BRAND STRATEGIST — POSITIONING & AUDIENCE

## Brand Positioning

**Market position:** ${preset.bestFor.join(" / ")} sector, ${settings.stylePreset} aesthetic
**Positioning statement:** For ${settings.targetAudience || "the target audience"} who needs ${settings.description}, ${settings.name || "this brand"} provides a superior experience by embodying ${preset.adjectives.slice(0, 3).join(", ")}.

## Target Audience

**Primary audience:** ${settings.targetAudience || "Define your primary target audience — be specific: demographics, psychographics, pain points, aspirations"}

**Psychographic profile:**
- Values: Quality, precision, and ${preset.adjectives[0]} experiences
- Pain points: Generic solutions that don't reflect their taste and standards
- Aspiration: To be associated with the best in their category
- Digital behavior: ${settings.targetDevices.includes("mobile") ? "Primarily mobile, expects smooth touch interactions" : "Desktop-first, appreciates rich hover states and desktop-only features"}

## Brand Voice Architecture

**Tone attributes:** ${settings.tone || "professional, warm, distinctive"}
**Communication style:** ${preset.adjectives.slice(0, 2).join(" and ")} — never ${preset.avoidAdjectives.slice(0, 2).join(" or ")}

## Business Goals Integration

**Primary goal:** Convert visitors into ${settings.websiteType === "restaurant" ? "reservations" : settings.websiteType === "hotel" ? "bookings" : settings.websiteType === "saas" ? "trial signups" : "customers"}
**Secondary goals:** ${(settings.businessGoals || []).join(", ") || "Build brand awareness, establish authority, generate leads"}
**Success metric:** Every design decision should support conversion`;
    return { section: "Brand Strategy", content, tokens: estimateTokens(content) };
  },
};

const uxArchitectAgent: AgentDefinition = {
  id: "ux-architect",
  name: "UX Architect",
  role: "User Experience",
  description: "Maps the user journey, information architecture, and conversion flow",
  icon: "🗺️",
  color: "#06b6d4",
  run: (ctx) => {
    const { settings, preset } = ctx;
    const content = `# UX ARCHITECT — INFORMATION ARCHITECTURE & USER JOURNEY

## User Journey Map

**Entry points:**
1. Organic search → Landing on homepage or specific page
2. Social media → Landing on homepage or campaign page
3. Direct traffic → Usually homepage
4. Referral → Any page

**Journey stages:**
\`\`\`
DISCOVER → INTEREST → EVALUATE → DECIDE → ACT → RETURN
  ↓            ↓           ↓           ↓        ↓        ↓
SEO/Ad      Hero      Features     Pricing    CTA    Upsell/Refer
           Impact      Proof       Objections  Form   Experience
\`\`\`

## Information Architecture

**Primary navigation:**
${getNavStructure(settings.websiteType)}

**Content hierarchy per page:**
1. Hero — Immediate value proposition
2. Trust signals — Quick proof (logos, numbers, testimonials)
3. Core features/benefits — The detailed case
4. Social proof — Third-party validation
5. Pricing/offer — Decision enabler
6. FAQ — Objection handling
7. Final CTA — Conversion moment

## Conversion Flow Design

**Primary conversion path:** ${getPrimaryConversionPath(settings.websiteType)}
**Friction reduction:** ${getFrictionReduction(settings.websiteType)}
**Psychological triggers:** Scarcity, social proof, authority, reciprocity

## Responsive User Experience

**Mobile (375-767px):** ${getMobileUX(settings)}
**Tablet (768-1023px):** Two-column layouts, touch-optimized interactions
**Desktop (1024px+):** Full design with hover states, rich animations`;
    return { section: "User Experience", content, tokens: estimateTokens(content) };
  },
};

const performanceEngineerAgent: AgentDefinition = {
  id: "performance-engineer",
  name: "Performance Engineer",
  role: "Speed & Optimization",
  description: "Optimizes for Core Web Vitals, bundle size, and runtime performance",
  icon: "⚡",
  color: "#eab308",
  run: (ctx) => {
    const { settings } = ctx;
    const content = `# PERFORMANCE ENGINEER — SPEED OPTIMIZATION

## Performance Targets

| Metric | Target | Excellent |
|--------|--------|-----------|
| LCP (Largest Contentful Paint) | < 2.5s | < 1.2s |
| FID (First Input Delay) | < 100ms | < 50ms |
| CLS (Cumulative Layout Shift) | < 0.1 | < 0.05 |
| INP (Interaction to Next Paint) | < 200ms | < 100ms |
| TTFB (Time to First Byte) | < 800ms | < 300ms |
| Bundle size (JS) | < 250KB | < 150KB gzipped |

## Critical Optimizations

### 1. Image Optimization
\`\`\`typescript
// Always use next/image
import Image from 'next/image';

// Hero image — highest priority
<Image src="/hero.webp" alt="..." priority quality={90} sizes="100vw" fill />

// Below-fold images — lazy load
<Image src="/feature.webp" alt="..." loading="lazy" quality={75}
  sizes="(max-width: 768px) 100vw, 50vw" width={600} height={400} />

// Use WebP/AVIF formats — 30-50% smaller than JPEG
// next.config.ts: images: { formats: ['image/avif', 'image/webp'] }
\`\`\`

### 2. Font Loading
\`\`\`typescript
// next/font automatically: self-hosts, removes CLS, adds font-display: swap
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap', preload: true });
// Result: Zero FOUT, zero external font requests
\`\`\`

### 3. Component Code Splitting
\`\`\`typescript
// Lazy load below-fold heavy components
import dynamic from 'next/dynamic';
const HeavyAnimation = dynamic(() => import('./HeavyAnimation'), {
  loading: () => <div className="animate-pulse bg-white/5 h-64 rounded-xl" />,
  ssr: false, // For client-only animations
});
const Map = dynamic(() => import('./Map'), { ssr: false });
\`\`\`

### 4. CSS Optimization
\`\`\`
✅ Tailwind CSS — automatic purging, only includes used classes
✅ Critical CSS inlined via Next.js automatically
✅ CSS custom properties over JavaScript-controlled styles
✅ Avoid @import in CSS (use JS imports instead)
✅ Use CSS transforms and opacity for animations (GPU-composited)
\`\`\`

### 5. Bundle Optimization
\`\`\`typescript
// next.config.ts
experimental: {
  optimizePackageImports: ['lucide-react', 'framer-motion', '@radix-ui/react-*'],
}

// Tree-shake Framer Motion — import only what you use
import { motion, AnimatePresence } from 'framer-motion'; // ✅ OK
// NOT: import * as FramerMotion from 'framer-motion'; // ❌ Imports everything
\`\`\`

### 6. Caching Strategy
\`\`\`typescript
// Static pages — cache indefinitely
export const revalidate = false; // or a large number

// Dynamic data — ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalidate every hour

// CDN: Deploy on Vercel for automatic edge caching
// Static assets: Cache-Control: public, max-age=31536000, immutable
\`\`\`

## Performance Budget

\`\`\`
JavaScript (gzipped): < 150KB total
CSS (gzipped): < 20KB
HTML (per page): < 30KB
Largest image: < 200KB (WebP)
Total page weight: < 500KB on first load
Fonts: 2 typefaces max, subset to Latin only
\`\`\`

## Monitoring

\`\`\`bash
# Core Web Vitals monitoring
npm install web-vitals

# Report to analytics
import { onCLS, onFID, onLCP, onINP } from 'web-vitals';
onCLS(console.log); onFID(console.log); onLCP(console.log);

# Bundle analysis
npm install @next/bundle-analyzer
ANALYZE=true npm run build
\`\`\``;
    return { section: "Performance", content, tokens: estimateTokens(content) };
  },
};

const accessibilityExpertAgent: AgentDefinition = {
  id: "accessibility-expert",
  name: "Accessibility Expert",
  role: "WCAG Compliance",
  description: "Ensures WCAG 2.1 AA compliance and inclusive design",
  icon: "♿",
  color: "#3b82f6",
  run: (ctx) => {
    const { settings } = ctx;
    const level = settings.accessibilityPriority;
    const content = `# ACCESSIBILITY EXPERT — WCAG COMPLIANCE

## Target Level: WCAG 2.1 ${level >= 4 ? "AAA" : "AA"}

Accessibility priority: ${level}/5

## Color Contrast Requirements

\`\`\`
Normal text (< 18pt): 4.5:1 minimum contrast ratio
Large text (≥ 18pt or 14pt bold): 3:1 minimum contrast ratio
Non-text (icons, borders, UI components): 3:1 minimum

Tools:
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Colour Contrast Analyzer (desktop app)
- Browser DevTools > Accessibility panel
\`\`\`

## Semantic HTML Structure

\`\`\`html
<!DOCTYPE html>
<html lang="${settings.language?.toLowerCase() || "en"}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page Title | Site Name</title>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header role="banner">
    <nav role="navigation" aria-label="Main navigation">...</nav>
  </header>
  <main id="main-content" role="main">
    <h1>One H1 per page only</h1>
    <section aria-labelledby="section-id">
      <h2 id="section-id">Section heading</h2>
    </section>
  </main>
  <footer role="contentinfo">...</footer>
</body>
</html>
\`\`\`

## Interactive Element Accessibility

\`\`\`typescript
// Button — always use <button> not <div onClick>
<button
  type="button"
  aria-label="Open menu"           // When no visible text
  aria-expanded={menuOpen}          // For toggles
  aria-controls="mobile-menu"       // Points to controlled element
  onClick={toggleMenu}
>
  <MenuIcon aria-hidden="true" />   // Hide decorative icons from SR
</button>

// Links — meaningful text, never "click here"
<a href="/services" aria-label="View our services"> {/* When icon-only */}
  Learn About Our Services          {/* ✅ Descriptive */}
</a>

// Form inputs — always label
<label htmlFor="email-input">Email address</label>
<input
  id="email-input"
  type="email"
  required
  aria-required="true"
  aria-describedby="email-hint email-error"
  placeholder="you@example.com"     // placeholder ≠ label
/>
<span id="email-hint" className="hint">We'll never share your email</span>
<span id="email-error" role="alert" aria-live="polite">{error}</span>

// Images
<img src="..." alt="Descriptive alt text" />   // Informative image
<img src="decorative.png" alt="" role="presentation" />  // Decorative

// Modal/Dialog
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
>
  <h2 id="dialog-title">Dialog Title</h2>
  <p id="dialog-description">Description</p>
  <button aria-label="Close dialog">×</button>
</div>
\`\`\`

## Keyboard Navigation

\`\`\`css
/* Skip link — lets keyboard users skip to main content */
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  background: var(--color-primary);
  color: white;
  padding: 8px 16px;
  z-index: 9999;
  border-radius: 0 0 8px 0;
}
.skip-link:focus {
  top: 0;
}

/* Focus visible — never remove outline entirely */
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: 4px;
}

/* But can hide for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}
\`\`\`

## Animation Accessibility

\`\`\`typescript
// Respect system preferences
import { useReducedMotion } from 'framer-motion';

export function AnimatedComponent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0.1 } : { duration: 0.6 }}
    >
      Content
    </motion.div>
  );
}
\`\`\`

## Accessibility Testing Checklist

\`\`\`
Automated testing (catches ~30% of issues):
☐ Run axe-core or Lighthouse accessibility audit
☐ Wave browser extension scan
☐ eslint-plugin-jsx-a11y in development

Manual testing (remaining 70%):
☐ Keyboard navigation: Tab through entire page without mouse
☐ Screen reader: Test with NVDA (Windows) or VoiceOver (Mac)
☐ Color blind: Test with Stark or Colour Oracle browser extensions
☐ Zoom: Page still usable at 200% browser zoom
☐ Text resize: Page works with user stylesheet font-size: 200%
☐ High contrast mode: Windows High Contrast Mode
\`\`\``;
    return { section: "Accessibility", content, tokens: estimateTokens(content) };
  },
};

// All agents in execution order
export const ALL_AGENTS: AgentDefinition[] = [
  creativeDirectorAgent,
  brandStrategistAgent,
  uxArchitectAgent,
  uiDesignerAgent,
  motionDesignerAgent,
  frontendArchitectAgent,
  performanceEngineerAgent,
  accessibilityExpertAgent,
  seoSpecialistAgent,
  promptEngineerAgent,
];

const SUITE_PAGES = ["Home", "Features", "Pricing", "About", "Blog"] as const;

export async function runAllAgents(
  settings: ProjectSettings,
  onAgentUpdate?: (agentId: string, status: AgentOutput["status"], output?: string) => void,
): Promise<GeneratedPrompt> {
  const preset = getPreset(settings.stylePreset);
  const ctx: AgentContext = { settings, preset, analysis: {} };

  const sections: PromptSection[] = [];
  let totalContent = buildPromptHeader(settings, preset);

  for (const agent of ALL_AGENTS) {
    onAgentUpdate?.(agent.id, "running");

    await new Promise((resolve) => setTimeout(resolve, 200 + Math.random() * 400));

    const result = agent.run(ctx);
    sections.push({
      id: generateId(),
      title: result.section,
      content: result.content,
      agentSource: agent.name,
      wordCount: countWords(result.content),
    });

    totalContent += "\n\n" + result.content;
    onAgentUpdate?.(agent.id, "done", result.content);
  }

  // Max plan Suite Mode: generate per-page prompt specs for 5 subpages
  if (settings.maxSuiteMode) {
    const suiteBlock = buildSuiteBlock(settings, preset);
    totalContent += "\n\n" + suiteBlock;
    sections.push({
      id: generateId(),
      title: "Suite Mode — 5-Page Specifications",
      content: suiteBlock,
      agentSource: "Suite Engine",
      wordCount: countWords(suiteBlock),
    });
  }

  const finalContent = buildFinalPrompt(settings, preset, totalContent);
  const wordCount = countWords(finalContent);
  const tokenEstimate = estimateTokens(finalContent);

  return {
    id: generateId(),
    projectId: generateId(),
    content: finalContent,
    wordCount,
    tokenEstimate,
    qualityScore: calculateQualityScore(wordCount, sections.length),
    complexityScore: Math.min(
      Math.round(
        settings.animationLevel * 10 +
          settings.creativityLevel * 10 +
          settings.luxuryLevel * 10 +
          30,
      ),
      100,
    ),
    sections,
    createdAt: new Date().toISOString(),
  };
}

function buildSuiteBlock(
  settings: ProjectSettings,
  preset: { name: string; adjectives: string[]; keyComponents: string[] },
): string {
  const pages = SUITE_PAGES.map((page) => {
    const pageComponents: Record<typeof page, string[]> = {
      Home: ["hero", "social-proof", "feature-highlights", "testimonials", "final-cta"],
      Features: ["features-grid", "comparison-table", "demo-video", "integration-logos"],
      Pricing: ["pricing-cards", "feature-comparison", "faq-accordion", "enterprise-cta"],
      About: ["team-section", "mission-statement", "timeline", "values-grid"],
      Blog: ["article-grid", "featured-post", "category-nav", "newsletter-signup"],
    };
    return `### ${page} Page
**Components:** ${pageComponents[page].join(", ")}
**Primary CTA:** ${page === "Home" ? "Get Started" : page === "Pricing" ? "Choose Plan" : page === "Blog" ? "Subscribe" : "Learn More"}
**Hero headline style:** ${preset.adjectives[0]}, bold, ${settings.tone || "professional"}
**Key conversion goal:** ${page === "Home" ? "Drive to signup/trial" : page === "Pricing" ? "Select a plan" : page === "Features" ? "Start free trial" : page === "About" ? "Build trust" : "Newsletter signup"}
**Unique design element:** Follows ${preset.name} preset — ${preset.adjectives.slice(0, 2).join(", ")} aesthetic`;
  });

  return `# SUITE MODE — FULL MULTI-PAGE SPECIFICATION
> Generated by Promptive AI Max Plan — Suite Engine
> 5-page complete website prompt package

${pages.join("\n\n")}

## Shared Design System
**Component library:** shadcn/ui + custom ${preset.name} components
**Design tokens:** Exported as CSS custom properties + Tailwind config
**Shared layouts:** AppShell, Navigation, Footer — consistent across all pages
**Inter-page navigation:** Smooth transitions, shared state for auth/cart/preferences`;
}

function buildPromptHeader(
  settings: ProjectSettings,
  preset: { name: string; description: string; emoji: string },
): string {
  const animNote =
    settings.animationMode === "animated"
      ? "✨ ANIMATED — implement rich motion design, scroll-triggered animations, parallax effects, particle systems, and fluid micro-interactions throughout"
      : "Static — clean, fast-loading design with minimal or no animations";

  return `# PROMPTIVE AI — ${settings.name?.toUpperCase() || "PROJECT"} — ${preset.name.toUpperCase()} EDITION

> **SYSTEM PROMPT FOR CLAUDE CODE**
> Forged with Promptive — promptive.pl · canonical prompt library: promptive.pl/canon
> Preset: ${preset.emoji} ${preset.name} | Framework: ${settings.framework.toUpperCase()} | Animation Level: ${settings.animationLevel}/5 | Creativity: ${settings.creativityLevel}/5 | Luxury: ${settings.luxuryLevel}/5

---

## PROJECT BRIEF

**Name:** ${settings.name || "Unnamed Project"}
**Description:** ${settings.description}
**Type:** ${settings.websiteType}
**Industry:** ${settings.industry}
**Target Audience:** ${settings.targetAudience || "Define target audience"}
**Tone:** ${settings.tone || "Professional"}
**Language:** ${settings.language || "English"}
**Dark Mode:** ${settings.darkMode}
**Framework:** ${settings.framework}
**Animation Style:** ${animNote}

---`;
}

function buildFinalPrompt(
  settings: ProjectSettings,
  preset: { name: string; adjectives: string[]; keyComponents: string[] },
  sections: string,
): string {
  const footer = `

---

## FINAL INSTRUCTIONS

Build the complete, production-ready ${settings.name || "website"} following all specifications above.

**The finished product must:**
- Feel ${preset.adjectives.slice(0, 3).join(", ")} in every detail
- Load in under 2 seconds on a 4G connection
- Work perfectly on mobile (375px) and desktop (1440px)
- Score 90+ on Google Lighthouse Performance, Accessibility, SEO
- Pass WCAG 2.1 AA accessibility standards
- Include all key components: ${preset.keyComponents.join(", ")}
- Have real, compelling copy (no placeholder text)

**If you're unsure about any design decision:** choose the option that a senior designer at ${
    preset.name === "Apple"
      ? "Apple"
      : preset.name === "Luxury"
        ? "LVMH"
        : preset.name === "Startup"
          ? "Linear or Vercel"
          : preset.name === "Gaming"
            ? "Epic Games"
            : "a world-class agency"
  } would choose.

Start with \`src/app/globals.css\` (design tokens), then \`src/app/layout.tsx\`, then each component in implementation priority order. Make every line of code worthy of a code review at a top-tier company.

This is not a prototype. This is the real thing.`;

  return sections + footer;
}

// Helper functions for UX agent
function getNavStructure(websiteType: string): string {
  const structures: Record<string, string> = {
    restaurant: "Home | Menu | Reservations | About | Contact",
    hotel: "Home | Rooms | Dining | Spa | Gallery | Book Now",
    saas: "Product | Features | Pricing | Documentation | Blog | Login | Get Started",
    agency: "Work | Services | About | Studio | Contact",
    portfolio: "Work | About | Contact | (optional: Blog, Resume)",
    medical: "Home | Services | Doctors | Patients | About | Book Appointment",
    ecommerce: "Products | Categories | Sale | About | Cart",
    landing: "Logo only | CTA button (no other nav — minimize distraction)",
  };
  return structures[websiteType] || "Home | Features | About | Pricing | Contact";
}

function getPrimaryConversionPath(websiteType: string): string {
  const paths: Record<string, string> = {
    restaurant: "Hero → Menu preview → Reserve a Table button → Reservation form",
    hotel: "Hero → Room showcase → Book Now → Date picker → Confirmation",
    saas: "Hero CTA → Pricing → Trial signup form → Email verification → Onboarding",
    agency: "Hero → Work showcase → Contact form",
    medical: "Hero → Services → Book Appointment → Form → Confirmation email",
    landing: "Hero CTA → Social proof → Features → Pricing → Sign Up",
  };
  return paths[websiteType] || "Hero CTA → Features → Social proof → Conversion form";
}

function getFrictionReduction(websiteType: string): string {
  const tips: Record<string, string> = {
    restaurant: "One-click reservation with date/time picker. Show real-time availability.",
    hotel: "Persistent 'Book' button in nav. Price transparency. Instant availability.",
    saas: "Email-only signup. No credit card required. Immediate dashboard access.",
    medical: "Show available slots. Don't require account creation to book.",
    landing: "Single field email capture. No name required. Instant access.",
  };
  return (
    tips[websiteType] ||
    "Minimize form fields. Single clear CTA. No distractions near conversion points."
  );
}

function getMobileUX(settings: { stylePreset: string; websiteType: string }): string {
  return `Stack layout (single column). Touch-first interactions (min 44px tap targets). Bottom navigation for heavy-traffic sites. Thumb-zone aware CTA placement (bottom of viewport for primary actions). Fast loading for mobile connections.`;
}
