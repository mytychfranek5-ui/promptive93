import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";

export const motionDesignerAgent: AgentDefinition = {
  id: "motion-designer",
  name: "Motion Designer",
  role: "Animation & Interaction",
  description:
    "Defines animations, scroll interactions, hover effects, and the complete motion language",
  icon: "✨",
  color: "#22d3ee",
  run: (ctx: AgentContext): AgentResult => {
    const { settings, preset } = ctx;
    const level = settings.animationLevel;
    const lib = settings.animationLib[0] || "framer-motion";

    const content = `# MOTION DESIGNER — ANIMATION SYSTEM

## Motion Philosophy

**${preset.motionStyle}**

Animation level: ${level}/5 — ${getAnimationLevelDescription(level)}

**Reference standard: Awwwards SOTD / Dribbble "web-animation" tag.** Every animation must feel deliberate, physics-based, and cinematic — not "CSS transition on hover". If a competitor's site could pass for yours with only static screenshots, we've failed. Motion IS the differentiator.

Every animation serves a purpose:
${getMotionPurposes(settings.stylePreset)}

**Golden rules:**
- Every animation must have a purpose: orient, attract, delight, or inform
- Never animate for its own sake — motion that doesn't serve the user removes it
- Respect prefers-reduced-motion — all animations must be skippable
- 60fps minimum — if it can't run at 60fps, remove it
- Animation duration: ${preset.transitionDuration}
- **Do NOT ship a site with only fade-in-on-scroll.** That is the bare minimum from 2018. Modern sites (see Signature Animations below) layer 4-6 different animation systems.

---

## 🔥 SIGNATURE ANIMATIONS — MANDATORY

These are non-negotiable. Implement ALL of them (or ${level >= 4 ? "ALL" : "the ones marked ★ for this animation level"}). This is what separates a Dribbble-tier site from a template.

${getSignatureAnimations(settings.stylePreset, level, lib)}

---

## Animation Library Setup

${getLibrarySetup(lib, settings.stylePreset)}

---

## Global Easing Functions

\`\`\`javascript
// Standard easings for ${settings.name || "this project"}
export const easing = {
  // Primary transitions — feels natural and physical
  spring: { type: "spring", stiffness: ${getSpringStiffness(settings.stylePreset)}, damping: ${getSpringDamping(settings.stylePreset)}, mass: 0.8 },
  springBouncy: { type: "spring", stiffness: 400, damping: 20 },
  springGentle: { type: "spring", stiffness: 100, damping: 30 },

  // Bezier easings — for elements that need precise control
  out: [0.0, 0.0, 0.2, 1.0],
  inOut: [0.4, 0.0, 0.2, 1.0],
  easeApple: [0.25, 0.46, 0.45, 0.94],     // Apple's signature
  easeExpoOut: [0.16, 1, 0.3, 1],            // Snappy out
  easeExpoIn: [0.7, 0, 0.84, 0],
  easeOvershoot: [0.34, 1.56, 0.64, 1],     // Subtle bounce
  ${settings.stylePreset === "luxury" ? "easeLuxury: [0.16, 1, 0.3, 1],             // Slow, dignified" : ""}
  ${settings.stylePreset === "cyberpunk" ? "easeGlitch: 'linear',                    // Digital, mechanical" : ""}
};

export const duration = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.2,
  moderate: 0.3,
  slow: 0.45,
  deliberate: 0.65,
  dramatic: ${getDramaticDuration(settings.stylePreset)},
  section: ${getSectionDuration(settings.stylePreset)},
};

// Stagger helpers
export const stagger = {
  fast: 0.05,
  normal: 0.08,
  slow: 0.12,
  dramatic: 0.2,
};
\`\`\`

---

## Page Transitions

${getPageTransitions(settings.stylePreset, lib)}

---

## Hero Section Animation Sequence

The hero animates in a precise, choreographed sequence:

\`\`\`javascript
// Hero entrance sequence — elements appear in order, building anticipation
const heroSequence = {
  // 1. Background/visual loads first (0ms)
  background: { opacity: [0, 1], transition: { duration: 0.8, ease: 'easeOut' } },

  // 2. Eyebrow label fades up (200ms delay)
  eyebrow: {
    y: [20, 0], opacity: [0, 1],
    transition: { delay: 0.2, duration: 0.5, ease: easing.easeExpoOut }
  },

  // 3. Main headline — larger movement, more drama (400ms)
  headline: {
    y: [${getHeadlineY(settings.stylePreset)}, 0], opacity: [0, 1],
    transition: { delay: 0.4, duration: ${getHeadlineDuration(settings.stylePreset)}, ease: easing.easeExpoOut }
  },

  // 4. Subheadline (600ms)
  subheadline: {
    y: [16, 0], opacity: [0, 1],
    transition: { delay: 0.6, duration: 0.5, ease: easing.out }
  },

  // 5. CTA buttons (750ms)
  ctas: {
    y: [12, 0], opacity: [0, 1],
    transition: { delay: 0.75, duration: 0.4, ease: easing.easeExpoOut }
  },

  // 6. Supporting elements (900ms)
  support: {
    opacity: [0, 1],
    transition: { delay: 0.9, duration: 0.4 }
  },

  // 7. Hero visual/image (optional: simultaneous or staggered)
  heroVisual: {
    scale: [${getHeroVisualScale(settings.stylePreset)}, 1], opacity: [0, 1],
    transition: { delay: 0.3, duration: 0.8, ease: easing.easeExpoOut }
  },
};
\`\`\`

${getHeroSpecialEffects(settings.stylePreset, level)}

---

## Scroll-Triggered Animations

### Section Entry Animations

\`\`\`javascript
// Standard scroll reveal — works for most content sections
const scrollReveal = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: {
    duration: 0.6,
    ease: easing.easeExpoOut,
    staggerChildren: stagger.normal,
    delayChildren: 0.1,
  },
};

// For cards/grid items — stagger on entry
const cardReveal = {
  initial: { y: 24, opacity: 0, scale: 0.98 },
  animate: { y: 0, opacity: 1, scale: 1 },
  transition: {
    duration: 0.5,
    ease: easing.spring,
    staggerChildren: stagger.fast,
  },
};

// For statistics/numbers
const countUp = {
  initial: { y: 16, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  // Use a counter animation library or custom useEffect + requestAnimationFrame
};
\`\`\`

### Scroll-Specific Effects

${getScrollEffects(settings.stylePreset, level)}

---

## Hover Interactions

\`\`\`javascript
// Button hover states
const buttonHover = {
  scale: 1.02,
  transition: { duration: duration.fast, ease: easing.easeExpoOut },
};
const buttonTap = {
  scale: 0.98,
  transition: { duration: duration.instant },
};

// Card hover
const cardHover = {
  ${getCardHoverAnimation(settings.stylePreset)}
  transition: { duration: duration.normal, ease: easing.out },
};

// Link hover — underline animation
const linkHoverStyles = \`
  .animated-link {
    position: relative;
    text-decoration: none;
  }
  .animated-link::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 0;
    height: 1.5px;
    background: currentColor;
    transition: width \${duration.normal}s \${easing.out};
  }
  .animated-link:hover::after {
    width: 100%;
  }
\`;

${getMagneticButton(settings.stylePreset, level)}
\`\`\`

---

## Navigation Animation

\`\`\`javascript
// Mobile menu animation
const menuOverlay = {
  initial: { opacity: 0, backdropFilter: "blur(0px)" },
  animate: { opacity: 1, backdropFilter: "blur(20px)" },
  exit: { opacity: 0 },
  transition: { duration: 0.3 },
};

const menuItems = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -10, opacity: 0 },
  // Each item staggers
};

// Scroll-triggered nav background
// Add class 'scrolled' to nav after window.scrollY > 60
// Then transition: background-color 0.3s, backdrop-filter 0.3s
\`\`\`

---

## Loading Experience

${getLoadingExperience(settings.stylePreset, level)}

---

## Special Effects

${getSpecialEffects(settings.stylePreset, level)}

---

## Micro-Interactions

${getMicroInteractions(settings.stylePreset, level)}

---

## Performance Guidelines for Animations

\`\`\`
Animation Performance Budget:
- Only animate: transform, opacity, filter (GPU-composited properties)
- NEVER animate: width, height, top, left, margin, padding (triggers layout)
- Use will-change: transform on elements about to animate (add/remove dynamically)
- Remove will-change after animation completes
- Use requestAnimationFrame for JavaScript animations
- Use Intersection Observer for scroll-triggered animations (not scroll events)
- Debounce resize handlers
- Test at 3x CPU throttle in DevTools — if jank visible, optimize or remove
\`\`\`

---

## Reduced Motion Support

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
\`\`\`

\`\`\`javascript
// React hook for respecting user preferences
const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return prefersReducedMotion;
};
\`\`\``;

    return {
      section: "Motion System",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function getSignatureAnimations(preset: string, level: number, lib: string): string {
  const isGSAP =
    lib === "gsap" || ["agency", "luxury", "cyberpunk", "gaming"].includes(preset) || level >= 4;

  return `### 1. ★ Split-text hero reveal (letter or word by word)
The hero headline animates in **per character or per word** — never as a single block. This is THE signature move of Awwwards sites.

\`\`\`tsx
// Framer Motion — no GSAP license needed
const headline = "Your Big Headline Here";
const words = headline.split(" ");

export function AnimatedHeadline() {
  return (
    <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-[-0.04em]">
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: 0.2 + wi * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
\`\`\`
Each word sits inside a \`overflow-hidden\` mask and slides up from below. **The mask is what makes it feel premium** — without it, it's just a fade.

---

### 2. ★ Custom animated cursor (with hover state morphing)
Replace the OS cursor with a custom one. It follows the mouse with spring physics and morphs when hovering interactive elements.

\`\`\`tsx
"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [variant, setVariant] = useState<"default" | "hover" | "text">("default");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { damping: 25, stiffness: 300, mass: 0.5 });
  const smoothY = useSpring(y, { damping: 25, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX - 16); y.set(e.clientY - 16); };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [role=button]")) setVariant("hover");
      else if (t.closest("h1, h2, p")) setVariant("text");
      else setVariant("default");
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.body.style.cursor = "none";
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.style.cursor = "";
    };
  }, [x, y]);

  const variants = {
    default: { width: 32, height: 32, backgroundColor: "rgba(255,255,255,0.15)", mixBlendMode: "difference" as const },
    hover:   { width: 80, height: 80, backgroundColor: "rgba(255,255,255,0.9)", mixBlendMode: "difference" as const },
    text:    { width: 4,  height: 24, backgroundColor: "rgba(255,255,255,1)",   mixBlendMode: "difference" as const },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
      style={{ x: smoothX, y: smoothY }}
      animate={variants[variant]}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
    />
  );
}
\`\`\`
Mount this once at the root layout. Hide on touch devices (\`matchMedia("(pointer:coarse)")\`).

---

### 3. ★ Magnetic buttons
Primary CTAs attract the cursor when it's near them — the button follows the mouse within a ~40px radius.

\`\`\`tsx
"use client";
import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MagneticButton({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 15, stiffness: 150 });
  const sy = useSpring(y, { damping: 15, stiffness: 150 });

  const move = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      ref={ref}
      onMouseMove={move}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
\`\`\`
Use on ALL primary CTAs. Optional: nest a second inner \`<motion.span>\` that moves at 0.6× the outer to create a "lag" between button surface and label — this is what luxury/agency sites do.

---

### 4. ★ Clip-path image reveal on scroll
Images don't fade in — they're revealed by an expanding clip-path mask (like a curtain).

\`\`\`tsx
"use client";
import { motion } from "framer-motion";

export function RevealImage({ src, alt }: { src: string; alt: string }) {
  return (
    <motion.div
      className="overflow-hidden"
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        initial={{ scale: 1.3 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}
\`\`\`
The **outer mask** unwraps left-to-right (1.2s) while the **inner image** zooms from 1.3 to 1.0 (1.6s) — this creates the illusion the mask is revealing something with depth.

---

### 5. ★ Sticky "story" scroll with word/paragraph highlighting
A tall section pins to the viewport; text or images change based on scroll progress. The Apple product pages / Linear.app landing use this constantly.

${
  isGSAP
    ? `\`\`\`tsx
"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function StickyStory({ paragraphs }: { paragraphs: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!wrap.current) return;
    const words = gsap.utils.toArray<HTMLElement>(".sw", wrap.current);
    gsap.set(words, { opacity: 0.15 });
    ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "+=3000",
      pin: ".sticky-inner",
      scrub: 0.6,
      onUpdate: (self) => {
        const idx = Math.floor(self.progress * words.length);
        words.forEach((w, i) => gsap.to(w, { opacity: i < idx ? 1 : 0.15, duration: 0.3 }));
      },
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={wrap} className="relative">
      <div className="sticky-inner min-h-screen flex items-center justify-center">
        <p className="text-4xl md:text-6xl leading-tight max-w-4xl px-6">
          {paragraphs.join(" ").split(" ").map((w, i) => (
            <span key={i} className="sw inline-block mr-[0.2em]">{w}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
\`\`\``
    : `\`\`\`tsx
"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export function StickyStory({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = paragraphs.join(" ").split(" ");

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <p className="text-4xl md:text-6xl leading-tight max-w-4xl px-6">
          {words.map((w, i) => {
            const start = i / words.length;
            const end = (i + 1) / words.length;
            const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
            return <motion.span key={i} style={{ opacity }} className="inline-block mr-[0.2em]">{w}</motion.span>;
          })}
        </p>
      </div>
    </section>
  );
}
\`\`\``
}

Use this for the "manifesto" section, product story, or value proposition. The pinned scroll is what makes it feel intentional instead of just a big text block.

---

### 6. ★ Infinite marquee (ticker)
A row of logos, images, or words scrolling infinitely horizontally. Pauses on hover.

\`\`\`tsx
export function Marquee({ items, speed = 30 }: { items: string[]; speed?: number }) {
  return (
    <div className="relative overflow-hidden py-6 group">
      <div
        className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]"
        style={{ animationDuration: \`\${speed}s\` }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-6xl font-black mx-8 opacity-80">{item}</span>
        ))}
      </div>
    </div>
  );
}
// tailwind.config or global.css:
// @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
// .animate-marquee { animation: marquee linear infinite; }
\`\`\`
Doubled content + \`translateX(-50%)\` creates the seamless loop. Perfect for logos, "client" strip, or big-word aesthetic sections.

---

### 7. ${level >= 3 ? "★ " : ""}Scroll-scrubbed hero video/image expand
As the user scrolls, an element scales from small→fullscreen, or a video plays frame-by-frame based on scroll position. Apple's product pages are the reference.

\`\`\`tsx
"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export function ScrubExpand({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.5]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], ["48px", "0px"]);

  return (
    <div ref={ref} className="h-[200vh] relative">
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <motion.img
          src={src}
          style={{ scale, opacity, borderRadius }}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
\`\`\`

---

### 8. ${level >= 3 ? "★ " : ""}Stagger card grid with hover reveal
A grid of cards where each card scales an image + slides up a title on hover. Uses layoutId for smooth transitions.

\`\`\`tsx
"use client";
import { motion } from "framer-motion";

export function CardGrid({ items }: { items: { title: string; image: string; tag: string }[] }) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
    >
      {items.map((item, i) => (
        <motion.a
          key={i}
          href="#"
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl block"
          variants={{ hidden: { y: 40, opacity: 0 }, show: { y: 0, opacity: 1 } }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.img
            src={item.image}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 overflow-hidden">
            <motion.h3
              className="text-2xl font-bold text-white"
              initial={{ y: "100%" }}
              whileHover={{ y: "0%" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {item.title}
            </motion.h3>
          </div>
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-white/70">{item.tag}</span>
        </motion.a>
      ))}
    </motion.div>
  );
}
\`\`\`

---

### 9. ${level >= 4 ? "★ " : ""}Text scramble/decode effect on load
Text characters scramble through random glyphs before settling to the final string — creates a "loading" or "hacking" feel.

\`\`\`tsx
"use client";
import { useEffect, useState } from "react";

const CHARS = "!<>-_\\\\/[]{}—=+*^?#________";
export function ScrambleText({ text, duration = 1500 }: { text: string; duration?: number }) {
  const [display, setDisplay] = useState(text);
  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const id = setInterval(() => {
      frame++;
      setDisplay(
        text.split("").map((c, i) => {
          const settleAt = Math.floor((i / text.length) * totalFrames * 0.7);
          return frame > settleAt ? c : CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join("")
      );
      if (frame >= totalFrames) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [text, duration]);
  return <span className="font-mono">{display}</span>;
}
\`\`\`
Use for section labels, hero eyebrow, or the "loading" percentage.

---

### 10. ${level >= 4 ? "★ " : ""}Page transition curtain
When navigating between pages, a colored panel slides across the viewport, covers the content, new page loads underneath, then panel slides off.

\`\`\`tsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={path}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        exit={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
\`\`\`

Wrap this inside the root layout around \`{children}\`. Alternatively use \`translateY\` on a colored overlay panel that slides in from below over 0.5s, page changes underneath, then slides out over 0.5s.

---

**Ranking priority if you must skip any (never skip #1-4):**
1. Split-text reveal (★★★★★ — hero)
2. Custom cursor (★★★★★ — sets tone immediately)
3. Magnetic buttons (★★★★★ — every CTA)
4. Clip-path image reveal (★★★★★ — every image)
5. Sticky story scroll (★★★★☆)
6. Marquee (★★★★☆)
7. Scroll-scrub expand (★★★★☆)
8. Card grid hover reveal (★★★☆☆)
9. Scramble text (★★★☆☆)
10. Page transition curtain (★★★☆☆)`;
}

function getAnimationLevelDescription(level: number): string {
  const descriptions = [
    "minimal — only essential feedback",
    "subtle — gentle reveals and hovers",
    "balanced — rich but purposeful",
    "expressive — immersive motion language",
    "cinematic — premium choreographed experiences",
  ];
  return descriptions[level - 1] || descriptions[2];
}

function getMotionPurposes(preset: string): string {
  const baseList = [
    "- **Orient:** Help users understand where they are in the flow",
    "- **Attract:** Guide attention to important elements",
    "- **Feedback:** Confirm interactions immediately",
  ];
  if (["startup", "agency", "gaming", "cyberpunk"].includes(preset)) {
    return [
      ...baseList,
      "- **Express personality:** Motion IS the brand voice here",
      "- **Delight:** Surprise and reward exploration",
    ].join("\n");
  }
  if (["minimal", "luxury", "architecture"].includes(preset)) {
    return [...baseList, "- **Breathing:** Create rhythm and pace that feels premium"].join("\n");
  }
  return [...baseList, "- **Delight:** Reward careful attention with moments of beauty"].join("\n");
}

function getPageTransitions(preset: string, lib: string): string {
  const isGSAP = lib === "gsap";
  const transitions: Record<string, string> = {
    apple: `Smooth opacity fade with subtle upward drift — understated, content-first.`,
    luxury: `Cinematic curtain wipe: a dark overlay slides off to reveal the new page. Slow, dignified (0.8s).`,
    startup: `Snappy slide-in from the right with spring physics. Fast, energetic.`,
    agency: `Full-screen color flash for 80ms, then the new page snaps in. Theatrical.`,
    cyberpunk: `Glitch distortion — RGB channel split, scanline flicker, then the page slams into place.`,
    minimal: `Pure opacity — 200ms fade out, 200ms fade in. Nothing more.`,
    gaming: `Scale up + fade — like zooming into a portal to the next level.`,
    editorial: `Horizontal slide with parallax: old page exits left as new page enters right at 1.1x speed.`,
  };
  const style =
    transitions[preset] || `Fade transition with a 20px upward drift. Clean and professional.`;

  if (isGSAP) {
    return `**Transition style:** ${style}

\`\`\`javascript
// GSAP page transition
const pageTransition = {
  enter: () => gsap.fromTo('main', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }),
  exit: () => gsap.to('main', { opacity: 0, y: -10, duration: 0.25, ease: 'power3.in' }),
};
\`\`\``;
  }

  return `**Transition style:** ${style}

\`\`\`javascript
// Framer Motion page transition variants
export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8,  transition: { duration: 0.2,  ease: [0.4, 0, 1, 1]  } },
};

// Wrap your page root with:
// <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
\`\`\``;
}

function getLibrarySetup(lib: string, preset: string): string {
  if (lib === "gsap") {
    return `\`\`\`javascript
// GSAP Setup
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText"; // Premium plugin
import Lenis from "@studio-freight/lenis";

// Register plugins
gsap.registerPlugin(ScrollTrigger, SplitText);

// Lenis smooth scroll
const lenis = new Lenis({
  lerp: ${preset === "luxury" ? "0.05" : "0.1"},
  smoothWheel: true,
});
function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
\`\`\``;
  }
  return `\`\`\`javascript
// Framer Motion Setup
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import Lenis from "@studio-freight/lenis";

// Smooth scroll setup
useEffect(() => {
  const lenis = new Lenis({
    lerp: ${preset === "luxury" ? "0.05" : preset === "minimal" ? "0.08" : "0.12"},
    smoothWheel: true,
    syncTouch: true,
  });
  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  const rafId = requestAnimationFrame(raf);
  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
  };
}, []);
\`\`\``;
}

function getSpringStiffness(preset: string): number {
  const vals: Record<string, number> = {
    apple: 300,
    luxury: 120,
    startup: 350,
    agency: 280,
    gaming: 400,
    minimal: 200,
    cyberpunk: 500,
  };
  return vals[preset] || 280;
}

function getSpringDamping(preset: string): number {
  const vals: Record<string, number> = {
    apple: 30,
    luxury: 40,
    startup: 25,
    agency: 28,
    gaming: 20,
    minimal: 35,
    cyberpunk: 15,
  };
  return vals[preset] || 28;
}

function getDramaticDuration(preset: string): string {
  const vals: Record<string, string> = {
    luxury: "1.2",
    agency: "0.9",
    minimal: "0.8",
    gaming: "0.6",
    apple: "0.75",
  };
  return vals[preset] || "0.8";
}

function getSectionDuration(preset: string): string {
  const vals: Record<string, string> = {
    luxury: "0.9",
    agency: "0.7",
    minimal: "0.6",
    gaming: "0.5",
    apple: "0.65",
  };
  return vals[preset] || "0.6";
}

function getHeadlineY(preset: string): number {
  const vals: Record<string, number> = {
    luxury: 60,
    agency: 80,
    startup: 40,
    minimal: 30,
    apple: 32,
  };
  return vals[preset] || 40;
}

function getHeadlineDuration(preset: string): string {
  const vals: Record<string, string> = {
    luxury: "0.9",
    agency: "1.0",
    minimal: "0.7",
    apple: "0.75",
    startup: "0.65",
  };
  return vals[preset] || "0.7";
}

function getHeroVisualScale(preset: string): string {
  const vals: Record<string, string> = {
    luxury: "1.05",
    startup: "0.95",
    minimal: "1.02",
    apple: "0.97",
  };
  return vals[preset] || "0.96";
}

function getHeroSpecialEffects(preset: string, level: number): string {
  if (level < 3) return "";
  const effects: Record<string, string> = {
    agency: `**Text reveal effect:** Use GSAP SplitText to reveal headline letter by letter or line by line.
\`\`\`javascript
const tl = gsap.timeline();
const split = new SplitText(".hero-headline", { type: "lines,words" });
tl.from(split.words, { y: 100, opacity: 0, stagger: 0.03, duration: 0.7, ease: "expo.out" });
\`\`\``,
    cyberpunk: `**Glitch effect on headline:**
\`\`\`css
@keyframes glitch {
  0%, 100% { clip-path: inset(0 0 100% 0); }
  20% { clip-path: inset(0 0 80% 0); transform: translate(-2px, 0); }
  40% { clip-path: inset(20% 0 60% 0); transform: translate(2px, 0); }
  60% { clip-path: inset(40% 0 40% 0); transform: translate(-1px, 0); }
  80% { clip-path: inset(60% 0 20% 0); transform: translate(1px, 0); }
}
\`\`\``,
    luxury: `**Curtain reveal:** Content is hidden behind a full-screen element that slides up, revealing the page.
\`\`\`javascript
gsap.to(".curtain", { y: "-100%", duration: 1.4, ease: "expo.inOut", delay: 0.3 });
\`\`\``,
    startup: `**Gradient orb animation:** Animated background orbs that slowly drift and change.
\`\`\`javascript
// Three orbs with aurora animation, positioned at different coordinates
// Use CSS @keyframes aurora for each orb with different delays
\`\`\``,
    gaming: `**Screen flash entrance:** Brief white flash, then scene settles. Epic entrance.
\`\`\`javascript
gsap.fromTo(".flash-overlay", { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "power2.out" });
\`\`\``,
  };
  return effects[preset] || "";
}

function getScrollEffects(preset: string, level: number): string {
  const base = `\`\`\`javascript
// Intersection Observer for section reveals
const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealOnScroll.unobserve(entry.target); // Only animate once
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach(el => revealOnScroll.observe(el));
\`\`\``;

  const advanced: Record<string, string> = {
    agency: `**Horizontal scroll section:**
\`\`\`javascript
// GSAP horizontal scroll panel
gsap.to(".horizontal-container", {
  x: () => -(el.scrollWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal-wrapper",
    pin: true,
    scrub: 1,
    end: () => "+=" + el.scrollWidth,
  }
});
\`\`\``,
    luxury: `**Parallax image depth:**
\`\`\`javascript
gsap.to(".parallax-image", {
  y: "-20%",
  ease: "none",
  scrollTrigger: { trigger: ".section", scrub: true }
});
\`\`\``,
    startup: `**Bento grid reveal with stagger:**
\`\`\`javascript
gsap.from(".bento-card", {
  y: 60, opacity: 0, scale: 0.96,
  stagger: 0.1, duration: 0.7, ease: "expo.out",
  scrollTrigger: { trigger: ".bento-grid", start: "top 80%" }
});
\`\`\``,
  };

  if (level >= 4) return base + "\n\n" + (advanced[preset] || "");
  return base;
}

function getCardHoverAnimation(preset: string): string {
  const anims: Record<string, string> = {
    luxury:
      "// No scale — instead, gold border brightens\n    borderColor: 'rgba(201,169,110,0.5)',",
    apple: "y: -2,\n    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',",
    startup:
      "y: -4,\n    boxShadow: '0 0 0 1px rgba(59,130,246,0.3), 0 16px 40px rgba(0,0,0,0.3)',",
    cyberpunk:
      "boxShadow: '0 0 30px rgba(0,255,255,0.3)',\n    borderColor: 'rgba(0,255,255,0.6)',",
    minimal: "// No scale\n    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',",
  };
  return anims[preset] || "y: -3,\n    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',";
}

function getMagneticButton(preset: string, level: number): string {
  if (level < 4 || !["agency", "luxury", "gaming"].includes(preset)) return "";
  return `
// Magnetic button effect
const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = \`translate(\${x * 0.35}px, \${y * 0.35}px)\`;
  };
  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = '';
    ref.current.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
  };
  return (
    <button ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {children}
    </button>
  );
};`;
}

function getLoadingExperience(preset: string, level: number): string {
  if (level < 3) {
    return `**Simple loading:** Next.js default loading state. No custom loader needed at this animation level.`;
  }
  const loaders: Record<string, string> = {
    luxury: `**Curtain reveal loader:**
A full-screen dark panel with the brand logo centered. On load complete, the curtain splits and slides off vertically, revealing the site. Duration: 2.5 seconds total.
\`\`\`
0ms: Full-screen black curtain with logo fadeIn
800ms: Logo fades out
1000ms: Curtain begins splitting (top half goes up, bottom half goes down)
1500ms: Curtain fully gone, site revealed with subtle zoom-in of hero image
\`\`\``,
    agency: `**Preloader with percentage:**
Dark screen with animated logo and loading percentage counter from 0 to 100.
\`\`\`
0ms: Dark background appears, logo draws in with SVG stroke animation
400ms: Percentage counter starts incrementing (random speed, ends at 100)
1500ms: Counter reaches 100, brief pause
1700ms: Screen scales up and disappears (scale 1 → scale 3, opacity 0)
\`\`\``,
    startup: `**Gradient dissolve:**
Animated gradient background that pulses, then dissolves into the hero section.
Duration: 1.8 seconds.`,
    gaming: `**Boot sequence:**
CRT screen flicker, then green text terminal typing: SYSTEM LOADING... GAME READY. Then epic reveal.
Duration: 3 seconds.`,
  };
  return (
    loaders[preset] ||
    `**Progressive reveal:** Content loads section by section from top, each with a quick fade-in (200ms stagger between sections).`
  );
}

function getSpecialEffects(preset: string, level: number): string {
  const effects: Record<string, string> = {
    agency: `**Custom cursor:**
\`\`\`javascript
const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  // Follows mouse with spring physics via Framer Motion useSpring
  return (
    <motion.div
      className="custom-cursor"
      style={{ x: smoothX, y: smoothY, scale: isHovering ? 3 : 1 }}
    />
  );
};
\`\`\``,
    luxury: `**Cursor trail:**
A 12px circle that follows the mouse with 200ms lag, changing color on interactive elements. CSS cursor: none on body.`,
    cyberpunk: `**Glitch text effect on hover:**
\`\`\`css
.glitch:hover::before, .glitch:hover::after {
  content: attr(data-text);
  position: absolute;
  animation: glitch-1 0.3s infinite, glitch-2 0.3s 0.1s infinite;
  color: #0ff;
  clip-path: inset(30% 0 50% 0);
}
\`\`\``,
    startup: `**Animated gradient orbs:**
3-4 large blurred gradient circles positioned absolutely, animating slowly via CSS keyframes (aurora animation). Creates the characteristic startup "glow" effect.`,
    gaming: `**Particle system on CTA click:**
Brief particle burst effect when clicking primary CTA. 20-30 small particles explode from click point, fade out in 500ms.`,
  };
  return (
    effects[preset] ||
    `**Standard micro-interactions:** Smooth hover states on all interactive elements.`
  );
}

function getMicroInteractions(preset: string, level: number): string {
  const base = `
**Button press feedback:** Scale 0.97 on mousedown, return to 1 on release. Duration: 100ms.
**Form focus:** Border color transition + subtle box-shadow appearance. Duration: 150ms.
**Toggle switch:** Spring animation on state change.
**Toast notifications:** Slide in from bottom-right, auto-dismiss after 3s.
**Tooltip:** Fade + 4px upward shift. Duration: 150ms.
**Navigation active state:** Smooth background fill animation.`;

  if (level >= 4) {
    const advanced: Record<string, string> = {
      apple: `**Number counters:** Statistics count up from 0 to final value when scrolled into view. Duration: 1.5s with ease-out.
**Tab switching:** Active tab has a sliding pill underline that animates to new position using layoutId in Framer Motion.`,
      startup: `**CTA button shimmer:** Animated shimmer effect continuously runs on primary CTA button using pseudo-element + @keyframes.
**Feature card rotation:** On hover, cards have very subtle 3D perspective tilt (rotateX: 3deg, rotateY: 5deg) based on mouse position within card.`,
      gaming: `**Health bar animation:** Stat bars fill from 0 to value with pulse at end. Achievement unlocked animation when user completes a section.`,
    };
    return base + "\n\n" + (advanced[preset] || "");
  }
  return base;
}
