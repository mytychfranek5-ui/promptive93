import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";

export const frontendArchitectAgent: AgentDefinition = {
  id: "frontend-architect",
  name: "Frontend Architect",
  role: "Code Architecture",
  description: "Defines the technical stack, folder structure, and code architecture",
  icon: "🏗️",
  color: "#34d399",
  run: (ctx: AgentContext): AgentResult => {
    const { settings } = ctx;

    const content = `# FRONTEND ARCHITECT — CODE ARCHITECTURE

## Technology Stack

### Core Framework
**${getFrameworkDescription(settings.framework)}**

${getFrameworkSetup(settings.framework)}

### Animation & Interaction
${getAnimationStack(settings)}

### Styling
${getStylingStack(settings)}

### Additional Tools
${getAdditionalTools(settings)}

---

## Project Structure

\`\`\`
${getProjectStructure(settings)}
\`\`\`

---

## Architecture Patterns

### Component Architecture

${getComponentArchitecture(settings)}

### Data Layer

${getDataLayer(settings)}

### Performance Architecture

${getPerformanceArchitecture(settings)}

---

## Key Implementation Guidelines

### Code Quality Standards

\`\`\`typescript
// All components must follow this pattern:
// 1. TypeScript interfaces at top
// 2. Component function with clear return type
// 3. Custom hooks in separate files
// 4. No business logic in components

interface ${settings.name ? settings.name.replace(/\s/g, "") : "Component"}Props {
  // All props typed explicitly
  className?: string; // Optional className for composition
}

export function ${settings.name ? settings.name.replace(/\s/g, "") : "Component"}({ className, ...props }: ${settings.name ? settings.name.replace(/\s/g, "") : "Component"}Props) {
  return (
    <div className={cn("base-classes", className)} {...props}>
      {/* Implementation */}
    </div>
  );
}
\`\`\`

### File Naming Conventions

\`\`\`
Components:    PascalCase.tsx        (e.g., HeroSection.tsx)
Hooks:         useKebabCase.ts       (e.g., useScrollPosition.ts)
Utilities:     kebab-case.ts         (e.g., format-date.ts)
Types:         kebab-case.types.ts   (e.g., project.types.ts)
Constants:     SCREAMING_SNAKE.ts    (e.g., ANIMATION_DURATIONS.ts)
Stores:        kebab-case.store.ts   (e.g., user.store.ts)
\`\`\`

### Import Organization

\`\`\`typescript
// 1. React/framework imports
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 2. Third-party libraries
import { cn } from '@/lib/utils';

// 3. Internal components (absolute paths)
import { Button } from '@/components/ui/Button';
import { HeroSection } from '@/components/sections/HeroSection';

// 4. Types
import type { Project, Settings } from '@/lib/types';

// 5. Assets (last)
import heroImage from '@/assets/hero.webp';
\`\`\`

---

## Environment & Configuration

\`\`\`
.env.local:
  NEXT_PUBLIC_SITE_URL=https://example.com
  NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  (if analytics needed)
  # Add other env vars as needed
\`\`\`

---

## Build & Deployment

${getBuildConfig(settings.framework)}

---

## State Management

${getStateManagement(settings)}

---

## Error Handling

\`\`\`typescript
// Error boundary for sections
class SectionErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <FallbackUI />;
    return this.props.children;
  }
}

// Next.js error.tsx for route-level error handling
// Next.js not-found.tsx for 404 pages
// Global error boundaries for critical sections
\`\`\``;

    return {
      section: "Code Architecture",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function getFrameworkDescription(framework: string): string {
  const descriptions: Record<string, string> = {
    nextjs: "Next.js 15+ (App Router) — The production standard for React applications",
    react: "React 19 with Vite — For pure client-side applications",
    astro: "Astro 5 — Perfect for content-heavy sites with partial hydration",
    vue: "Vue 3 with Composition API — Progressive JavaScript framework",
    nuxt: "Nuxt 3 — Vue.js with SSR/SSG capabilities",
    svelte: "SvelteKit — Compiler-based framework with minimal JavaScript",
    html: "Vanilla HTML/CSS/JavaScript — Maximum control and performance",
  };
  return descriptions[framework] || "Next.js (App Router) — Recommended for production use";
}

function getFrameworkSetup(framework: string): string {
  if (framework === "nextjs") {
    return `\`\`\`bash
# Create project
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# Key Next.js features to use:
# ✅ App Router (not Pages Router)
# ✅ Server Components by default
# ✅ Client Components only where interactivity needed
# ✅ Image optimization with next/image
# ✅ Font optimization with next/font
# ✅ Metadata API for SEO
# ✅ Route Groups for layout organization
\`\`\`

**next.config.ts:**
\`\`\`typescript
import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [], // Add CDN domains
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
};

export default config;
\`\`\``;
  }
  if (framework === "astro") {
    return `\`\`\`bash
npm create astro@latest . -- --template minimal --typescript strict --install
npx astro add react tailwind # Add React islands + Tailwind
\`\`\``;
  }
  return `\`\`\`bash
# Framework setup for ${framework}
# Use official CLI tooling for ${framework}
\`\`\``;
}

function getAnimationStack(settings: {
  animationLib: string[];
  animationLevel: number;
  stylePreset: string;
}): string {
  const libs = settings.animationLib;
  const results: string[] = [];

  // Always include Framer Motion
  results.push(`**Framer Motion** — Primary animation library
\`\`\`bash
npm install framer-motion
\`\`\`
Use for: component animations, page transitions, scroll-based transforms, layout animations, magnetic effects`);

  // Always include Lenis — required on every project
  results.push(`**Lenis** — Smooth scroll (ALWAYS REQUIRED)
\`\`\`bash
npm install @studio-freight/lenis
\`\`\`
Physics-based smooth scroll. Wrap entire app in SmoothScrollProvider. lerp: 0.08 for most presets, 0.05 for luxury.`);

  if (
    libs.includes("gsap") ||
    ["agency", "luxury", "gaming", "cyberpunk"].includes(settings.stylePreset) ||
    settings.animationLevel >= 4
  ) {
    results.push(`**GSAP + ScrollTrigger** — Complex scroll timelines and text animations
\`\`\`bash
npm install gsap
# ScrollTrigger is free; SplitText requires GSAP Club license (use CSS clip-path alternative for free)
\`\`\`
Use for: horizontal scroll panels, pinned sections, scrub animations, complex sequenced timelines`);
  }

  if (
    libs.includes("three.js") ||
    ["ai", "gaming", "cyberpunk"].includes(settings.stylePreset) ||
    settings.animationLevel >= 5
  ) {
    results.push(`**React Three Fiber / Three.js** — 3D elements and WebGL effects
\`\`\`bash
npm install three @react-three/fiber @react-three/drei
\`\`\`
Use for: 3D hero elements, particle systems, interactive 3D backgrounds`);
  }

  return results.join("\n\n");
}

function getStylingStack(settings: { stylePreset: string; framework: string }): string {
  return `**Tailwind CSS v4** — Utility-first CSS framework
\`\`\`bash
npm install tailwindcss @tailwindcss/postcss
\`\`\`
- Use CSS \`@theme\` for design token definition
- Custom CSS for complex component styles
- CSS Modules for component-scoped styles when needed

**Additional CSS utilities:**
\`\`\`bash
npm install clsx tailwind-merge # Class merging utilities
\`\`\``;
}

function getAdditionalTools(settings: {
  websiteType: string;
  stylePreset: string;
  animationLevel: number;
}): string {
  const tools = [
    "**Lucide React** — Consistent, beautiful icon library\n```bash\nnpm install lucide-react\n```",
    "**Sonner** — Beautiful, minimal toast notifications\n```bash\nnpm install sonner\n```",
    "**clsx + tailwind-merge** — Safe class merging\n```bash\nnpm install clsx tailwind-merge\n```",
  ];

  if (settings.animationLevel >= 3) {
    tools.push(
      `**Embla Carousel** — Performant, touch-enabled carousel\n\`\`\`bash\nnpm install embla-carousel-react\n\`\`\``,
    );
  }

  if (
    ["agency", "luxury", "startup", "gaming", "cyberpunk"].includes(settings.stylePreset) ||
    settings.animationLevel >= 4
  ) {
    tools.push(
      `**@react-spring/web** — Physics-based spring animations (complement to Framer Motion)\n\`\`\`bash\nnpm install @react-spring/web\n\`\`\``,
    );
  }

  if (["restaurant", "hotel", "medical"].includes(settings.websiteType)) {
    tools.push(
      `**React Hook Form + Zod** — Form handling and validation\n\`\`\`bash\nnpm install react-hook-form zod @hookform/resolvers\n\`\`\``,
    );
  }

  if (["ecommerce"].includes(settings.websiteType)) {
    tools.push(
      "**Embla Carousel** — Performant product carousel\n```bash\nnpm install embla-carousel-react\n```",
    );
  }

  return tools.join("\n\n");
}

function getProjectStructure(settings: {
  framework: string;
  stylePreset: string;
  websiteType: string;
  name: string;
}): string {
  return `${settings.name || "project"}/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (marketing)/              # Route group - no layout
│   │   │   ├── layout.tsx            # Marketing layout (header + footer)
│   │   │   ├── page.tsx              # Homepage
│   │   │   ├── about/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── globals.css               # Global styles + design tokens
│   │   ├── layout.tsx                # Root layout
│   │   └── not-found.tsx             # 404 page
│   │
│   ├── components/
│   │   ├── ui/                       # Primitive UI components
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Card/
│   │   │   ├── Badge/
│   │   │   ├── Input/
│   │   │   ├── Modal/
│   │   │   └── index.ts              # Barrel export
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── Navigation/
│   │   │   │   ├── Navigation.tsx    # Desktop nav
│   │   │   │   ├── MobileMenu.tsx    # Mobile overlay
│   │   │   │   └── index.ts
│   │   │   └── Footer/
│   │   │
│   │   ├── sections/                 # Page sections (Server Components)
│   │   │   ├── HeroSection/
│   │   │   ├── FeaturesSection/
│   │   │   ├── TestimonialsSection/
│   │   │   ├── CTASection/
│   │   │   └── ...
│   │   │
│   │   └── animations/               # Animation wrappers
│   │       ├── FadeIn/
│   │       ├── StaggerList/
│   │       ├── ParallaxSection/
│   │       └── CountUp/
│   │
│   ├── lib/
│   │   ├── utils.ts                  # cn(), formatDate(), etc.
│   │   ├── constants.ts              # Site config, nav items, etc.
│   │   └── types.ts                  # Global TypeScript types
│   │
│   ├── hooks/
│   │   ├── useScrollPosition.ts
│   │   ├── useIntersectionObserver.ts
│   │   ├── useMediaQuery.ts
│   │   └── useReducedMotion.ts
│   │
│   └── assets/
│       ├── images/                   # Optimized images
│       └── icons/                    # Custom SVG icons
│
├── public/
│   ├── fonts/                        # Self-hosted fonts
│   ├── og-image.jpg                  # Open Graph image
│   └── favicon.ico
│
├── next.config.ts
├── tailwind.config.ts                # Extended theme (if using v3)
├── tsconfig.json
└── package.json`;
}

function getComponentArchitecture(settings: { framework: string }): string {
  return `### Server vs Client Components (Next.js)

\`\`\`
Server Components (default — no "use client"):
  ✅ Static content sections
  ✅ Data fetching
  ✅ Layout components
  ✅ Navigation structure (not the interactive parts)
  ✅ Footer
  ✅ Any component that doesn't need state/events

Client Components ("use client"):
  ✅ Navigation mobile menu toggle
  ✅ Animated components (Framer Motion)
  ✅ Interactive forms
  ✅ Modals/overlays
  ✅ Carousels/sliders
  ✅ Theme toggles
  ✅ Any component with useState, useEffect, event handlers

Rule: Push "use client" as far down the tree as possible.
\`\`\`

### Component Composition Pattern

\`\`\`typescript
// Compound components for flexibility
export const Card = ({ children, className }: CardProps) => (
  <div className={cn("card", className)}>{children}</div>
);
Card.Header = ({ children }: { children: React.ReactNode }) => (
  <div className="card-header">{children}</div>
);
Card.Body = ({ children }: { children: React.ReactNode }) => (
  <div className="card-body">{children}</div>
);

// Usage: <Card><Card.Header>Title</Card.Header><Card.Body>Content</Card.Body></Card>
\`\`\``;
}

function getDataLayer(settings: { websiteType: string; framework: string }): string {
  return `For a primarily static/marketing site, data is managed through:

\`\`\`typescript
// src/lib/constants.ts — centralized site data
export const siteConfig = {
  name: "${settings.websiteType}",
  description: "",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  ogImage: "/og-image.jpg",
  links: { /* social links */ },
};

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  // ...
];

// For content-heavy sites: use a CMS (Contentlayer, Sanity, or similar)
// For e-commerce: integrate Shopify Storefront API or similar
\`\`\``;
}

function getPerformanceArchitecture(settings: { performancePriority: number }): string {
  return `### Core Web Vitals Targets

\`\`\`
LCP (Largest Contentful Paint):   < 1.5s  (target: < 1.0s)
FID (First Input Delay):          < 50ms  (target: < 20ms)
CLS (Cumulative Layout Shift):    < 0.05  (target: < 0.01)
INP (Interaction to Next Paint):  < 150ms
\`\`\`

### Critical Performance Patterns

\`\`\`typescript
// 1. Lazy load below-fold sections
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection'), {
  loading: () => <SectionSkeleton />,
});

// 2. Priority image for hero (above fold)
<Image src={heroImage} alt="Hero" priority quality={90} />

// 3. Defer non-critical JavaScript
<Script src="/analytics.js" strategy="lazyOnload" />

// 4. Font optimization — next/font handles FOIT/FOUT
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap', preload: true });
\`\`\``;
}

function getBuildConfig(framework: string): string {
  if (framework === "nextjs") {
    return `\`\`\`bash
# Development
npm run dev         # Fast refresh dev server

# Production
npm run build       # Build with type checking + lint
npm run start       # Production server

# Deployment targets:
# ✅ Vercel (recommended — zero config for Next.js)
# ✅ AWS Amplify
# ✅ Cloudflare Pages
# ✅ Railway / Render (for server features)

# Bundle analysis
npm install @next/bundle-analyzer
# Analyze bundle to find optimization opportunities
\`\`\``;
  }
  return `\`\`\`bash
npm run build
npm run preview
\`\`\``;
}

function getStateManagement(settings: { websiteType: string }): string {
  return `For a marketing/showcase website, minimize global state:

\`\`\`typescript
// Prefer: React useState for local UI state
const [menuOpen, setMenuOpen] = useState(false);
const [activeTab, setActiveTab] = useState(0);

// If global state needed: Zustand (lightweight, no boilerplate)
// npm install zustand
import { create } from 'zustand';
const useUIStore = create<UIState>((set) => ({
  theme: 'dark',
  menuOpen: false,
  setMenuOpen: (open) => set({ menuOpen: open }),
}));

// Avoid: Redux, MobX, Context for everything
// Context is fine for: theme, user session, layout configuration
\`\`\``;
}
