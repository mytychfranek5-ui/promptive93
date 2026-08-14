import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";
import type { PresetVariables } from "@/lib/presets";

export const promptEngineerAgent: AgentDefinition = {
  id: "prompt-engineer",
  name: "Prompt Engineer",
  role: "Final Synthesis",
  description: "Assembles all agent outputs into one perfect, comprehensive Claude Code prompt",
  icon: "⚡",
  color: "#fbbf24",
  run: (ctx: AgentContext): AgentResult => {
    const { settings, preset } = ctx;
    const isLovable = settings.aiTarget === "lovable";

    const content = `# PROMPT ENGINEER — SYNTHESIS & META-INSTRUCTIONS

## ${isLovable ? "Lovable" : "Claude Code"} Prompt Header

\`\`\`
You are a world-class senior frontend engineer and creative director who has built award-winning
websites at the level of dock.cool, linear.app, stripe.com, arc.net, and Awwwards Site of the Day
winners. You have unlimited budget and unlimited time. Your work is not judged against templates —
it is judged against the world's finest interactive web experiences.

Reference quality bar: https://dock.cool / https://linear.app / https://stripe.com / https://ray.so
Your output must feel like it belongs next to these. If it looks "template-like", start over.

${
  isLovable
    ? `TOOL: Lovable — use React + Tailwind. Prefer self-contained components. Avoid CLI-only tools;
use only npm packages available in a Lovable project. Build one component at a time, iteratively.`
    : `TOOL: Claude Code CLI — generate a complete, runnable Next.js project. Output full file
contents for every file. Include package.json with all deps. Scaffold files in dependency order.`
}
\`\`\`

---

## Absolute Rules — No Exceptions

1. **NEVER** use placeholder content — write real, compelling, brand-specific copy throughout
2. **NEVER** create a layout that looks like a Bootstrap or generic template
3. **NEVER** use flat, unadorned backgrounds — always add depth via texture, gradients, or noise
4. **NEVER** skip smooth scroll — implement Lenis on every project, always
5. **NEVER** produce static hero sections — the hero MUST animate on entry with choreographed sequence
6. **NEVER** use stock hover states — every interactive element gets a crafted, distinctive hover
7. **NEVER** skip mobile — test every component at 375px, 768px, 1280px, 1920px
8. **ALWAYS** implement grain/noise texture overlay on sections for depth (see technique library below)
9. **ALWAYS** use fluid typography with clamp() — no fixed px for headings
10. **ALWAYS** implement scroll-triggered section reveals with staggered children
11. **ALWAYS** add a magnetic effect to primary CTA buttons (animation level ≥ 3)
12. **ALWAYS** implement custom cursor on desktop for agency/luxury/startup presets
13. **ALWAYS** write production-ready TypeScript — no \`any\`, no missing types
14. **ALWAYS** use semantic HTML with proper ARIA labels
15. Code must pass Lighthouse score ≥ 95 on Performance, Accessibility, Best Practices, SEO

---

## Implementation Priority Order

\`\`\`
1. Foundation:
   ├── globals.css — design tokens, typography scale, keyframe animations
   ├── Lenis smooth scroll provider (wrap entire app)
   ├── Font imports via next/font/google (zero layout shift)
   ├── Grain texture overlay (apply globally)
   └── Custom cursor component (if preset calls for it)

2. Layout shell:
   ├── Root layout.tsx with Lenis + cursor
   ├── Navigation (transparent → blur-bg on scroll, with spring animation)
   └── Footer (rich, branded — not an afterthought)

3. Hero section — MOST IMPORTANT — dedicate 40% of effort here:
   ├── Choreographed entrance animation sequence
   ├── Hero visual (3D element, video loop, WebGL, or premium image)
   ├── Animated headline (line-by-line or word-by-word reveal)
   └── Ambient background (gradient orbs, noise, particles, or video)

4. Content sections (each must have):
   ├── Scroll-triggered entrance animation
   ├── Staggered children reveal
   ├── Distinctive layout (NOT a centered 3-column grid by default)
   └── Section-specific micro-interactions

5. Polish layer:
   ├── Hover states on every interactive element
   ├── Loading states (beautiful, branded)
   ├── Page transition (Framer Motion AnimatePresence)
   └── Performance audit
\`\`\`

---

## Premium Technique Library — IMPLEMENT THESE

### 1. Lenis Smooth Scroll (ALWAYS REQUIRED)

\`\`\`typescript
// providers/SmoothScrollProvider.tsx
"use client";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: true,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
// Install: npm install @studio-freight/lenis
// Wrap in root layout.tsx: <SmoothScrollProvider>{children}</SmoothScrollProvider>
\`\`\`

### 2. Grain / Noise Texture Overlay (ALWAYS REQUIRED)

\`\`\`css
/* Apply to sections needing depth — adds subtle film grain */
.grain::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 128px 128px;
  pointer-events: none;
  opacity: 0.35;
  mix-blend-mode: overlay;
  z-index: 1;
}

/* Alternative: animated grain for premium feel */
@keyframes grain {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-1%, -1%); }
  20% { transform: translate(1%, 1%); }
  30% { transform: translate(-2%, 2%); }
  40% { transform: translate(2%, -1%); }
  50% { transform: translate(-1%, 2%); }
  60% { transform: translate(2%, 1%); }
  70% { transform: translate(-2%, -2%); }
  80% { transform: translate(1%, -1%); }
  90% { transform: translate(-1%, 1%); }
}
.grain-animated::after {
  animation: grain 0.5s steps(1) infinite;
  width: 300%; height: 300%;
  top: -100%; left: -100%;
  opacity: 0.08;
}
\`\`\`

### 3. Text Reveal Animation (No GSAP Required)

\`\`\`typescript
// components/animations/TextReveal.tsx
"use client";
import { motion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}
// Usage: <TextReveal text="Your headline here" className="text-hero font-black" />
\`\`\`

### 4. Magnetic Button Effect

\`\`\`typescript
// components/ui/MagneticButton.tsx
"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

export function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };
  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
\`\`\`

### 5. Custom Cursor (Agency / Luxury / Startup Presets)

\`\`\`typescript
// components/ui/CustomCursor.tsx
"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 });
  const isHovering = useRef(false);

  useEffect(() => {
    const move = (e: MouseEvent) => { cursorX.set(e.clientX - 8); cursorY.set(e.clientY - 8); };
    const onEnter = () => isHovering.current = true;
    const onLeave = () => isHovering.current = false;
    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, [data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <>
      <style>{\`body { cursor: none; } a, button { cursor: none; }\`}</style>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{ x: springX, y: springY }}
      >
        <motion.div
          className="w-4 h-4 rounded-full bg-white"
          whileHover={{ scale: 3 }}
        />
      </motion.div>
    </>
  );
}
\`\`\`

### 6. Gradient Orb / Aurora Background

\`\`\`css
/* Ambient animated gradient blobs — hero background */
.aurora-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  animation: float 8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.97); }
}

/* Usage: position 3-4 orbs with different colors, sizes, delays */
/* Orb 1: primary color, 60vw, top-left, 0s delay */
/* Orb 2: accent color, 40vw, bottom-right, 2s delay */
/* Orb 3: secondary, 50vw, top-right, 4s delay */
\`\`\`

### 7. Scroll-Triggered Section Reveal (Standard Pattern)

\`\`\`typescript
// components/animations/RevealSection.tsx
"use client";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

export function RevealSection({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}
// Wrap any child in <motion.div variants={item}> to stagger it
\`\`\`

### 8. Parallax Image Section

\`\`\`typescript
// components/animations/ParallaxImage.tsx
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ParallaxImage({ src, alt, speed = 0.15 }: { src: string; alt: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  return (
    <div ref={ref} className="relative overflow-hidden w-full h-full">
      <motion.div style={{ y }} className="absolute inset-[-20%] w-[140%] h-[140%]">
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </motion.div>
    </div>
  );
}
\`\`\`

### 9. Number Counter Animation

\`\`\`typescript
// components/animations/CountUp.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function CountUp({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setCount(Math.floor(eased * end));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}
\`\`\`

### 10. Marquee / Infinite Ticker

\`\`\`typescript
// components/ui/Marquee.tsx
"use client";
import { motion } from "framer-motion";

export function Marquee({ items, speed = 30 }: { items: string[]; speed?: number }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-flex gap-12"
        animate={{ x: [0, "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="text-sm font-medium tracking-widest uppercase text-white/40">
            {item} <span className="mx-4 text-white/20">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
\`\`\`

### 11. Bento Grid Layout Pattern

\`\`\`css
/* Premium bento grid — not a standard 3-col grid */
.bento {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: auto;
  gap: 1rem;
}
/* Feature card spans */
.bento-hero    { grid-column: span 8; grid-row: span 2; } /* Dominant */
.bento-tall    { grid-column: span 4; grid-row: span 2; } /* Tall side */
.bento-wide    { grid-column: span 8; }                   /* Wide bottom */
.bento-square  { grid-column: span 4; }                   /* Standard */
.bento-full    { grid-column: span 12; }                  /* Full width */

@media (max-width: 768px) {
  .bento > * { grid-column: span 12 !important; }
}
\`\`\`

---

## Layout Patterns That Elevate Quality

**DO use these layouts:**
- Asymmetric split (60/40, 55/45) instead of always 50/50
- Full-bleed sections breaking out of container
- Overlapping elements (negative margin, absolute positioning)
- Sticky scroll sections (pin + scrub with ScrollTrigger or Framer Motion)
- Horizontal scroll panels for showcasing work
- Masonry / editorial grid for gallery sections
- Cards with image hover reveal (image fades in on card hover)
- Large numbers/statistics displayed as typographic heroes

**NEVER use:**
- Centered 3-column feature grid without a strong reason
- Generic stock photo as the only hero visual
- Standard navbar with logo left, links center, CTA right (make it interesting)
- Flat colored section backgrounds (always add texture, gradient, or image)
- Grid of identical-sized cards for testimonials (use editorial asymmetry)

---

## Typography Rules for Premium Feel

\`\`\`css
/* Hero headlines: MASSIVE, with tracking tightened */
.hero-headline {
  font-size: clamp(3.5rem, 9vw, 9rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 0.95;
}

/* Section eyebrow labels: always small, uppercase, tracked */
.eyebrow {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

/* Display numbers: make them enormous */
.stat-number {
  font-size: clamp(4rem, 12vw, 12rem);
  font-weight: 900;
  letter-spacing: -0.05em;
  line-height: 1;
}
\`\`\`

---

## Specific Implementation Notes for ${settings.name || "This Project"}

${getImplementationNotes(settings, preset)}

---

## The "Awwwards Quality" Checklist

Before considering implementation complete, every item must be ✅:

**Visual identity:**
☐ Hero creates a jaw-dropping first impression in < 1 second
☐ Typography is instantly distinctive — sizes, weights, and tracking are intentional
☐ Color palette communicates the brand emotion, not just "looks nice"
☐ Grain/texture overlay applied — no completely flat surfaces
☐ Every section has a unique layout composition (no two sections look the same)
☐ Images are high quality, properly art-directed, and loaded optimally
☐ Negative space (whitespace) is as important as content

**Motion & interaction:**
☐ Lenis smooth scroll implemented and working
☐ Hero animates in with choreographed multi-step sequence
☐ Every section reveals on scroll (not all at once)
☐ Every button has magnetic effect OR distinctive hover state
☐ Custom cursor on desktop (for agency/luxury/startup presets)
☐ Cards have satisfying hover states (image reveal, border glow, lift + shadow)
☐ Navigation transitions are smooth, no flash

**Typography & content:**
☐ Hero headline is HUGE and bold — not "regular" size
☐ Text reveal animation on at least the hero headline
☐ Real, compelling copy — no Lorem ipsum anywhere
☐ CTAs are specific ("Start your free trial", not "Submit")
☐ Eyebrow labels are uppercase, tracked, muted
☐ Statistics are animated (CountUp on scroll)

**Technical excellence:**
☐ Zero console errors
☐ TypeScript: no \`any\` types
☐ All images: width + height + alt + loading strategy
☐ Core Web Vitals: LCP < 2.0s, CLS < 0.05
☐ Fully keyboard-navigable
☐ Reduced motion respected (@media prefers-reduced-motion)
☐ Mobile looks designed, not just "responsive"`;

    return {
      section: "Implementation Guide",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function getImplementationNotes(
  settings: {
    stylePreset: string;
    animationLevel: number;
    luxuryLevel: number;
    framework: string;
    darkMode: string;
    name: string;
    description: string;
    websiteType: string;
  },
  preset: PresetVariables,
): string {
  const premiumAddons = getPremiumAddons(settings.stylePreset, settings.animationLevel);
  return `**Design preset:** ${preset.name} — ${preset.description}

**This project must be genuinely:**
${preset.adjectives.map((a) => `- ${a.charAt(0).toUpperCase() + a.slice(1)} — make design decisions that embody this quality at every level`).join("\n")}

**Strictly avoid anything that feels:**
${preset.avoidAdjectives.map((a) => `- ${a}`).join("\n")}

**Key components — build each with full visual detail and animation:**
${preset.keyComponents.map((c, i) => `${i + 1}. **${c}** — implement with complete visual polish, motion, and edge cases`).join("\n")}

**Motion philosophy:**
${preset.motionStyle}

**Typography:**
- Display font: **${preset.displayFont}** — use exclusively for headlines
- Body font: **${preset.bodyFont}** — for all body text and UI
- Hero weight: ${preset.fontWeightHero}, letter-spacing: ${preset.letterSpacingHero}
- Hero size: minimum clamp(3.5rem, 8vw, 8rem) — don't be timid with scale

**Color direction:**
${preset.colorPhilosophy}
Primary: ${preset.primaryColor}
Accent: ${preset.accentColor}

**Spacing:** ${preset.spacingPhilosophy}

**Imagery:** ${preset.imageStyle}

**Premium features to implement for this preset:**
${premiumAddons}

**Project details:**
Name: ${settings.name || "Unnamed Project"}
Description: ${settings.description}
Type: ${settings.websiteType}
Dark mode: ${settings.darkMode}
Animation level: ${settings.animationLevel}/5
Luxury level: ${settings.luxuryLevel}/5

**Animation level ${settings.animationLevel} means:** ${getAnimationLevelDescription(settings.animationLevel)}`;
}

function getAnimationLevelDescription(level: number): string {
  const descriptions: Record<number, string> = {
    1: "Minimal — subtle fade-ins, smooth hover states. No scroll effects. Priority is performance.",
    2: "Subtle — gentle scroll reveals, smooth page transitions, hover micro-interactions.",
    3: "Balanced — rich scroll animations, Lenis smooth scroll, text reveals, staggered sections, magnetic CTAs.",
    4: "Expressive — full custom cursor, parallax, horizontal scroll, GSAP sequences, cinematic hero entrance.",
    5: "Cinematic — WebGL/Three.js elements, SplitText letter-by-letter reveals, immersive scroll journeys, preloader, particle effects. No compromise.",
  };
  return descriptions[level] || descriptions[3];
}

function getPremiumAddons(preset: string, animationLevel: number): string {
  const base: string[] = [
    "✅ Lenis smooth scroll (always required)",
    "✅ Grain texture overlay on hero and dark sections",
    "✅ Fluid typography using clamp() for all headings",
    "✅ Scroll-triggered reveals on every section (staggered children)",
    "✅ Distinctive hover states on all cards and interactive elements",
  ];

  if (animationLevel >= 3) {
    base.push(
      "✅ TextReveal component for hero headline (word-by-word entrance)",
      "✅ Magnetic button on primary CTAs",
      "✅ CountUp animation on statistics",
      "✅ Marquee ticker for logos or features",
    );
  }

  if (animationLevel >= 4) {
    base.push(
      "✅ Custom cursor (mix-blend-mode: difference)",
      "✅ Parallax image sections (useScroll + useTransform)",
      "✅ Hero visual with 3D perspective tilt on mouse move",
      "✅ Section-pinning scroll effect on at least one section",
    );
  }

  if (animationLevel >= 5) {
    base.push(
      "✅ Animated page preloader/intro screen",
      "✅ Horizontal scroll showcase section (GSAP ScrollTrigger)",
      "✅ Letter-by-letter text reveal with clip-path or overflow:hidden",
      "✅ WebGL background or Three.js hero element",
    );
  }

  const presetSpecific: Record<string, string[]> = {
    agency: [
      "✅ Full-screen custom cursor with label on hover",
      "✅ Horizontal scroll work showcase",
      "✅ Dramatic page transitions (full-screen color wipe)",
      "✅ Case study cards with image reveal on hover",
    ],
    luxury: [
      "✅ Cursor trail with 200ms lag",
      "✅ Curtain reveal preloader",
      "✅ High contrast full-bleed photography",
      "✅ Ultra-slow scroll parallax (0.05 lerp)",
    ],
    startup: [
      "✅ Animated gradient orbs / aurora background on hero",
      "✅ Dashboard/app screenshot with device frame and reflection",
      "✅ Feature bento grid with mixed card sizes",
      "✅ Shimmer effect on primary CTA button",
    ],
    cyberpunk: [
      "✅ Glitch effect on headings (CSS keyframes)",
      "✅ Neon border glow on cards (animate glow intensity)",
      "✅ Scanline overlay on hero image",
      "✅ RGB channel-split cursor or hover effect",
    ],
    gaming: [
      "✅ Cinematic video loop background on hero",
      "✅ Particle burst on CTA click",
      "✅ Dramatic camera zoom page transition",
      "✅ Animated progress bars / stat meters",
    ],
    minimal: [
      "✅ Ultra-generous whitespace — sections breathe at 10-15vw vertical",
      "✅ Large display typography as the primary visual element",
      "✅ Reveal effect using clip-path (not fade — more refined)",
      "✅ Single accent color used extremely sparingly",
    ],
    editorial: [
      "✅ Magazine-style asymmetric grid layouts",
      "✅ Pull quotes displayed at massive scale",
      "✅ Text-forward hero with no background image",
      "✅ Horizontal divider lines as structural elements",
    ],
  };

  const specific = presetSpecific[preset] || [];
  return [...base, ...specific].join("\n");
}
