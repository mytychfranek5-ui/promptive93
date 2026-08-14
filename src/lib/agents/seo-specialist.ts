import type { AgentDefinition, AgentContext, AgentResult } from "./types";
import { estimateTokens } from "@/lib/utils";

export const seoSpecialistAgent: AgentDefinition = {
  id: "seo-specialist",
  name: "SEO Specialist",
  role: "Discoverability",
  description:
    "Creates comprehensive SEO strategy with technical implementation and content optimization",
  icon: "🔍",
  color: "#fb923c",
  run: (ctx: AgentContext): AgentResult => {
    const { settings } = ctx;

    if (settings.includeSeoPositioning === false) {
      const output = `# SEO SPECIALIST — BASIC SEO ONLY\n\nImplement standard meta tags (title, description, og:image). No keyword strategy or advanced SEO positioning required for this project.`;
      return { section: "SEO", content: output, tokens: estimateTokens(output) };
    }

    const content = `# SEO SPECIALIST — COMPLETE SEO STRATEGY

## SEO Strategy Overview

**Priority level:** ${settings.seoPriority}/5
**Industry:** ${settings.industry}
**Target market:** ${settings.targetCountry || "Global"}
**Language:** ${settings.language || "English"}

${settings.seoPriority >= 4 ? "SEO is a primary success metric. Every technical and content decision should be evaluated for SEO impact." : "SEO is important but secondary to user experience. Implement best practices without compromising design."}

---

## Technical SEO Implementation

### Next.js Metadata API

\`\`\`typescript
// app/layout.tsx — Site-wide default metadata
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'),

  // Title template
  title: {
    template: '%s | ${settings.name || "Site Name"}',
    default: '${settings.name || "Site Name"} — ${settings.description ? settings.description.substring(0, 60) : "Brief description"}',
  },

  description: '${settings.description ? settings.description.substring(0, 160) : "Compelling meta description under 160 characters that includes primary keyword and value proposition"}',

  // Keywords (still relevant for some engines)
  keywords: [
    // Primary keywords
    '${settings.industry}',
    // Secondary keywords based on industry and offering
    // Long-tail variations
    // Location-based if local business
    ${settings.targetCountry !== "Global" ? `'${settings.targetCountry} ${settings.industry}'` : ""},
  ],

  // Canonical
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      ${settings.language !== "English" ? `'${settings.language.toLowerCase().slice(0, 2)}': '/${settings.language.toLowerCase().slice(0, 2)}',` : ""}
    },
  },

  // Open Graph
  openGraph: {
    type: 'website',
    locale: '${getLocale(settings.language || "English")}',
    url: '/',
    siteName: '${settings.name || "Site Name"}',
    title: '${settings.name || "Site Name"} — Primary Keyword',
    description: 'Compelling OG description. Include primary keyword. 160-200 chars.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '${settings.name || "Site Name"} — descriptive alt text',
        type: 'image/jpeg',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: '${settings.name || "Site Name"} — Primary Keyword',
    description: 'Twitter-optimized description. Action-oriented. Under 200 chars.',
    images: ['/og-image.jpg'],
    // creator: '@handle', // Add if applicable
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verification
  verification: {
    // google: 'verification-code',  // Add after verifying in GSC
    // bing: 'verification-code',
  },
};
\`\`\`

### Structured Data (JSON-LD)

\`\`\`typescript
// components/StructuredData.tsx
export function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': '${getSchemaType(settings.websiteType)}',
    name: '${settings.name || "Business Name"}',
    description: '${settings.description}',
    url: '${settings.targetCountry ? `https://example.${getCountryTld(settings.targetCountry)}` : "https://example.com"}',
    ${getSchemaExtensions(settings.websiteType)},

    // Sitelinks Searchbox (if applicable)
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: 'https://example.com/search?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
\`\`\`

---

## Content SEO Strategy

### Primary Keywords

${getKeywordStrategy(settings)}

### Page-Level Content Guidelines

**H1 Tag:**
- One H1 per page only
- Include primary keyword naturally
- Same or very similar to page title
- Appears above the fold

**H2 Tags:**
- Section headings that include secondary keywords
- Follow logical outline structure
- Answer user intent questions ("How to...", "What is...", "Best...")

**H3-H6 Tags:**
- Support H2 sections
- Can be question-format for FAQ targeting
- Don't skip heading levels

**Body Content:**
- Minimum 500-800 words for any page targeting organic traffic
- Include primary keyword in first 100 words
- Keyword density: 1-2% (never force keywords — write for humans)
- Include related terms (LSI keywords) naturally
- Use short paragraphs (3-4 sentences max)
- Include bulleted/numbered lists where appropriate

---

## Core Web Vitals Optimization

\`\`\`typescript
// Critical rendering path optimization
// 1. Preload hero image
<link rel="preload" as="image" href="/hero.webp" type="image/webp" fetchpriority="high" />

// 2. Preload critical fonts
<link rel="preload" as="font" href="/fonts/inter.woff2" type="font/woff2" crossOrigin="" />

// 3. Defer non-critical resources
<link rel="preload" as="script" href="/analytics.js" />

// 4. Resource hints
<link rel="dns-prefetch" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
\`\`\`

---

## Image SEO

\`\`\`typescript
// Every image must have:
<Image
  src="/product-photo.webp"
  alt="Descriptive alt text including keyword naturally — not keyword stuffed"
  title="Image title (optional but helpful)"
  width={800}
  height={600}
  loading="lazy"            // For below-fold images
  // priority               // For above-fold / hero images ONLY
  quality={85}              // Good quality/size balance
  placeholder="blur"        // Reduces CLS
  sizes="(max-width: 768px) 100vw, 50vw"  // Responsive images
/>

// Alt text best practices:
// ✅ "Red leather barber chair in modern barbershop"
// ❌ "chair" (too vague)
// ❌ "barber chair barber barbershop hair salon" (keyword stuffed)
// ❌ "" (missing alt — accessibility AND SEO fail)
\`\`\`

---

## Local SEO (${settings.targetCountry !== "Global" ? `Targeting ${settings.targetCountry}` : "If applicable"})

${getLocalSEO(settings)}

---

## XML Sitemap

\`\`\`typescript
// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: \`\${baseUrl}/about\`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    // Add all pages
  ];
}
\`\`\`

---

## Robots.txt

\`\`\`typescript
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
    ],
    sitemap: 'https://example.com/sitemap.xml',
  };
}
\`\`\`

---

## Analytics Setup

\`\`\`typescript
// lib/analytics.ts
// Use Google Analytics 4 via @next/third-parties (built-in Next.js optimization)
import { GoogleAnalytics } from '@next/third-parties/google';

// In root layout:
<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />

// Track custom events:
export const trackEvent = (action: string, category: string, label?: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};
\`\`\``;

    return {
      section: "SEO Strategy",
      content,
      tokens: estimateTokens(content),
    };
  },
};

function getLocale(language: string): string {
  const locales: Record<string, string> = {
    English: "en_US",
    Polish: "pl_PL",
    German: "de_DE",
    French: "fr_FR",
    Spanish: "es_ES",
    Italian: "it_IT",
    Portuguese: "pt_BR",
    Dutch: "nl_NL",
  };
  return locales[language] || "en_US";
}

function getSchemaType(websiteType: string): string {
  const types: Record<string, string> = {
    restaurant: "Restaurant",
    hotel: "Hotel",
    medical: "MedicalBusiness",
    ecommerce: "Store",
    portfolio: "Person",
    agency: "ProfessionalService",
    saas: "SoftwareApplication",
    corporate: "Organization",
    automotive: "AutoDealer",
    landing: "WebPage",
  };
  return types[websiteType] || "Organization";
}

function getSchemaExtensions(websiteType: string): string {
  const extensions: Record<string, string> = {
    restaurant: `    servesCuisine: 'Cuisine type',
    priceRange: '$$',
    menu: 'https://example.com/menu',
    hasMap: 'https://maps.google.com/...',
    openingHours: ['Mo-Fr 11:00-22:00', 'Sa-Su 10:00-23:00'],
    telephone: '+1-xxx-xxx-xxxx',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main St',
      addressLocality: 'City',
      addressRegion: 'State',
      postalCode: '12345',
      addressCountry: 'US',
    }`,
    saas: `    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    }`,
    agency: `    serviceType: ['Web Design', 'Development', 'Branding'],
    areaServed: 'Worldwide',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'hello@example.com',
    }`,
  };
  return (
    extensions[websiteType] ||
    `    logo: {
      '@type': 'ImageObject',
      url: 'https://example.com/logo.png',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'hello@example.com',
    }`
  );
}

function getKeywordStrategy(settings: {
  industry: string;
  websiteType: string;
  targetCountry: string;
}): string {
  return `**Keyword Research Framework:**

1. **Primary Keyword (1-2 per page):**
   - High search volume, directly describes your offering
   - Example for ${settings.industry}: "[main service/product] ${settings.targetCountry !== "Global" ? "in " + settings.targetCountry : ""}"

2. **Secondary Keywords (3-5 per page):**
   - Related terms and synonyms
   - Different ways users describe the same thing
   - Include variations and common misspellings

3. **Long-tail Keywords (unlimited):**
   - "best [service] for [specific audience]"
   - "[comparison] vs [alternative]"
   - "how to [achieve result with your product]"
   - Question-format: "what is the best [service] in [location]"

4. **LSI (Latent Semantic Indexing) Keywords:**
   - Topically related terms that prove content depth
   - Include naturally in content
   - Don't force — write naturally and these appear organically`;
}

function getLocalSEO(settings: { targetCountry: string; websiteType: string }): string {
  if (settings.targetCountry === "Global") {
    return `This site targets a global audience. For local SEO, if physical locations are added later:
- Create Google Business Profile for each location
- Add LocalBusiness structured data
- Create location-specific landing pages`;
  }
  return `**Google Business Profile:**
- Claim and optimize GBP listing for ${settings.targetCountry}
- Add all NAP (Name, Address, Phone) information consistently
- Add hours, photos, and service descriptions
- Collect and respond to reviews

**NAP Consistency:**
\`\`\`
Business Name: [Exact same across ALL mentions]
Address: [Exact same format across ALL mentions]
Phone: [Exact same format across ALL mentions]
Website: [Always with www or without — pick one]
\`\`\`

**Location Pages:**
For ${settings.targetCountry}-specific targeting, create dedicated location landing pages with local keywords, local testimonials, and embedded Google Maps.`;
}

function getCountryTld(country: string): string {
  const tlds: Record<string, string> = {
    "United Kingdom": "co.uk",
    Poland: "pl",
    Germany: "de",
    France: "fr",
    Australia: "com.au",
    Canada: "ca",
    Spain: "es",
    Italy: "it",
    Netherlands: "nl",
    Brazil: "com.br",
  };
  return tlds[country] || "com";
}
