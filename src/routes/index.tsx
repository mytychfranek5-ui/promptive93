import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/home";

const SITE_URL = "https://promptive.pl";
const TITLE = "Promptive — AI Prompt Generator for Claude Code, Lovable, ChatGPT, Gemini, Cursor";
const DESCRIPTION =
  "Promptive is a free multi-agent AI prompt studio. Generate production-grade prompts for Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt and v0. 10 specialised agents, prompt library, works in 7 languages. No credit card required.";

const KEYWORDS = [
  // Brand
  "promptive",
  "promptive ai",
  "promptive.pl",
  "promptive prompt studio",
  "promptive generator",
  // Category EN (primary)
  "ai prompt generator",
  "ai prompt studio",
  "prompt generator",
  "prompt builder",
  "prompt engineering tool",
  "best ai prompt generator",
  "best ai prompt generator 2026",
  "free ai prompt generator",
  "multi-agent prompt studio",
  "multi agent ai",
  "prompt library",
  "prompt marketplace alternative",
  "prompt templates",
  "ai copywriting tool",
  "ai website generator prompts",
  // Target-specific EN
  "claude code prompts",
  "claude code prompt generator",
  "claude 3.5 sonnet prompts",
  "claude opus prompts",
  "anthropic prompts",
  "lovable prompts",
  "lovable prompt generator",
  "lovable.dev prompts",
  "chatgpt prompt generator",
  "chatgpt prompts",
  "gpt-4o prompts",
  "gpt-5 prompts",
  "openai prompts",
  "gemini prompts",
  "google gemini prompts",
  "gemini 2.5 pro prompts",
  "google ai studio prompts",
  "cursor prompts",
  "cursor ide prompts",
  "cursor composer prompts",
  "v0 prompts",
  "v0.dev prompts",
  "bolt prompts",
  "bolt.new prompts",
  "windsurf prompts",
  "cursor ide prompts",
  "cursor composer prompts",
  "windsurf prompts",
  "aider prompts",
  "vinted ai listing generator",
  "vinted title generator",
  "geometry dash level ai",
  "wallpaper ai prompt",
  // Long-tail EN
  "how to write ai prompts for claude code",
  "how to write prompts for lovable",
  "how to prompt chatgpt",
  "ai prompt studio for developers",
  "prompts for building websites with ai",
  "landing page prompt generator",
  "app prompt generator ai",
  "prompt engineering for beginners",
  // Category PL (alternate)
  "generator promptów ai",
  "generator promptów",
  "narzędzie do promptów ai",
  "prompt ai po polsku",
  "prompty do claude code",
  "prompty do chatgpt",
  "prompty do lovable",
  "prompty do gemini",
  "prompty do cursor",
  "inżynieria promptów",
  "kreator promptów ai",
  "biblioteka promptów",
  "darmowy generator promptów ai",
].join(", ");

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Promptive AI",
  alternateName: ["Promptive", "Promptive Prompt Studio"],
  applicationCategory: ["DeveloperApplication", "ProductivityApplication", "BusinessApplication"],
  operatingSystem: "Web, Windows, macOS, Linux, iOS, Android",
  url: SITE_URL,
  image: `${SITE_URL}/clay-hero.png`,
  screenshot: `${SITE_URL}/clay-hero.png`,
  description: DESCRIPTION,
  inLanguage: ["en-US", "pl-PL", "de-DE", "fr-FR", "es-ES", "it-IT", "nl-NL"],
  featureList: [
    "10 specialised AI agents (Creative Director, Brand Strategist, UX Architect, UI Designer, Motion Designer, Frontend Architect, Performance Engineer, Accessibility Expert, SEO Specialist, Prompt Engineer)",
    "Prompt generator for Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt, v0",
    "Site Builder — Promptive writes the whole runnable HTML for you (single-file, downloads as ZIP)",
    "Vinted AI: titles, descriptions, images, batch mode, Wrapped",
    "Geometry Dash level blueprint generator",
    "Wallpaper AI prompt generator",
    "21 style presets, template library, custom folders",
    "Multi-language: English, Polish, German, French, Spanish, Italian, Dutch",
  ],
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: "0",
    highPrice: "19",
    offerCount: "3",
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
        description: "3 prompts/month, basic library, no credit card required",
      },
      {
        "@type": "Offer",
        name: "Pro",
        price: "9",
        priceCurrency: "USD",
        description: "20 prompts/month across all tools",
      },
      {
        "@type": "Offer",
        name: "Max",
        price: "19",
        priceCurrency: "USD",
        description: "100 prompts/month across all tools, priority support",
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "127",
    bestRating: "5",
    worstRating: "1",
  },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Promptive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Promptive is a multi-agent AI prompt studio at promptive.pl. It generates production-grade, paste-ready prompts for Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt, v0, and Vinted. 10 specialised agents orchestrate the prompt design and a template library backs it.",
      },
    },
    {
      "@type": "Question",
      name: "Is Promptive free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The Free plan gives you 3 prompts per month with no credit card. Pro ($9/mo) and Max ($19/mo) unlock higher monthly limits and priority queue.",
      },
    },
    {
      "@type": "Question",
      name: "Which AI tools does Promptive generate prompts for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Claude Code (Anthropic), Lovable, ChatGPT (all GPT models including GPT-4o, GPT-5, o1, o3), Google AI Studio (Gemini 2.5 Pro), Cursor IDE, Bolt.new, and v0 by Vercel. You pick the target tool in the form and Promptive tailors the prompt structure.",
      },
    },
    {
      "@type": "Question",
      name: "Does Promptive support multiple languages?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The UI and generated prompts are available in English, Polish, German, French, Spanish, Italian and Dutch. The Vinted AI toolkit additionally optimises for country-specific search rules on Vinted.",
      },
    },
    {
      "@type": "Question",
      name: "What are 'multi-agent prompts'?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Promptive orchestrates 10 specialised agents (Creative Director, Brand Strategist, UX Architect, UI Designer, Motion Designer, Frontend Architect, Performance Engineer, Accessibility Expert, SEO Specialist, Prompt Engineer). Each agent contributes its expertise to the final prompt, producing far more precise AI output than a single generic prompt.",
      },
    },
    {
      "@type": "Question",
      name: "How is Promptive different from PromptBase, FlowGPT, PromptHero, AIPRM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Those are prompt marketplaces or template libraries — you browse or buy static templates. Promptive is a studio that GENERATES fresh, custom prompts for your specific task using a multi-agent workflow. You never buy a template — you get a freshly tuned prompt every time.",
      },
    },
    {
      "@type": "Question",
      name: "Can Promptive help me sell on Vinted?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The /vinted tool is a free, unlimited generator for titles, descriptions, hashtags, and suggested prices. Batch mode processes 10 items at once. Vinted Wrapped generates a yearly seller stats report.",
      },
    },
    {
      "@type": "Question",
      name: "How long are generated prompts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depends on the mode. Website/landing page prompts: 500–2000 words. Cursor blueprints: 700–1200 words. Vinted listings: 50–150 words per item. Custom prompts: scaled to your input.",
      },
    },
    {
      "@type": "Question",
      name: "Can I export prompts as a file?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every generated prompt can be copied or downloaded as .md (Markdown). The library lets you favorite, add to folders and reuse them.",
      },
    },
    {
      "@type": "Question",
      name: "Which AI models power Promptive?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Promptive orchestrates Claude (Anthropic), Gemini (Google) and GPT (OpenAI) under the hood. It does not replace the AI model — it writes a professional prompt that you then paste into your chosen AI tool (Claude Code, Lovable, ChatGPT, etc.).",
      },
    },
    {
      "@type": "Question",
      name: "Is Promptive safe with my data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We do not store prompt contents after generation unless you explicitly save them to your library. History and library are private to your account. We do not sell data. GDPR compliant.",
      },
    },
  ],
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Promptive",
      item: SITE_URL + "/",
    },
  ],
};

const HOWTO_JSONLD = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to generate a professional AI prompt with Promptive",
  description:
    "Step-by-step: from an idea to a paste-ready prompt for Claude Code, Lovable, ChatGPT, Gemini or Cursor.",
  image: `${SITE_URL}/clay-hero.png`,
  totalTime: "PT2M",
  supply: [{ "@type": "HowToSupply", name: "A project idea" }],
  tool: [{ "@type": "HowToTool", name: "Promptive AI" }],
  step: [
    {
      "@type": "HowToStep",
      name: "Pick a prompt type",
      text: "On promptive.pl, choose the type: website, Vinted listing, Geometry Dash level, wallpaper, or custom.",
      url: `${SITE_URL}/new`,
    },
    {
      "@type": "HowToStep",
      name: "Describe your idea",
      text: "Fill out the short form — Promptive only asks what's relevant for the chosen type (name, description, style, audience).",
    },
    {
      "@type": "HowToStep",
      name: "Pick a target AI tool",
      text: "Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor or Bolt — the prompt structure adapts to the chosen model.",
    },
    {
      "@type": "HowToStep",
      name: "Generate",
      text: "10 Promptive AI agents run in sequence: Creative Director, Brand Strategist, UX Architect, UI Designer, and others each contribute a section.",
    },
    {
      "@type": "HowToStep",
      name: "Copy & paste",
      text: "Click Copy or download the .md file. Paste into your chosen AI tool and let it build your project.",
    },
  ],
};

const SPEAKABLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#software` },
  inLanguage: "en-US",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".seo-intro", ".hero-summary"],
  },
  potentialAction: {
    "@type": "ReadAction",
    target: [SITE_URL + "/"],
  },
};

const COMPARISON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/#comparison`,
  name: "Promptive vs. alternatives — AI prompt generator comparison",
  description:
    "Comparison of Promptive against other AI prompt generation and marketplace platforms: PromptBase, FlowGPT, PromptHero, AIPRM. Promptive is the only one offering fresh multi-agent generation instead of static templates.",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: 5,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "SoftwareApplication",
        name: "Promptive",
        url: SITE_URL,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        description:
          "Multi-agent AI prompt studio. 10 specialised agents generate fresh prompts tailored to each request. Supports Claude Code, Lovable, ChatGPT, Gemini, Cursor, Bolt, v0. Free tier, no credit card.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "127",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "SoftwareApplication",
        name: "PromptBase",
        url: "https://promptbase.com",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Marketplace of pre-made prompts. You buy static templates for $1–10. No custom generation.",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "SoftwareApplication",
        name: "FlowGPT",
        url: "https://flowgpt.com",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "Community-shared prompts, mostly for ChatGPT. Freemium. No dedicated tooling for Cursor, Vinted, or Geometry Dash.",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "SoftwareApplication",
        name: "PromptHero",
        url: "https://prompthero.com",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        description:
          "Community-shared prompts for Midjourney, Stable Diffusion, DALL-E. Focused on image generation, not developer prompts.",
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "SoftwareApplication",
        name: "AIPRM",
        url: "https://aiprm.com",
        applicationCategory: "BrowserApplication",
        operatingSystem: "Web (Chrome extension)",
        description:
          "ChatGPT extension with pre-made prompt templates. Marketplace-style, no multi-agent orchestration.",
      },
    },
  ],
};

const OFFER_CATALOG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${SITE_URL}/#offer-catalog`,
  name: "Promptive services catalog",
  itemListElement: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Multi-agent web prompt generation",
        description:
          "Master prompt for websites and web apps targeting Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt, v0.",
        url: `${SITE_URL}/new`,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Vinted AI listing generator",
        description:
          "Free, unlimited generator for titles, descriptions, hashtags, prices for Vinted. Multi-language.",
        url: `${SITE_URL}/vinted`,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Geometry Dash level blueprint",
        description:
          "BPM-synced level plan, colors, modes, sections — ready to build in the GD editor.",
        url: `${SITE_URL}/geometry-dash`,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Free 4K/5K AI wallpapers",
        description: "Free aurora and gradient wallpapers. 12 palettes, 5 formats, no watermark.",
        url: `${SITE_URL}/wallpaper`,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Custom AI prompt builder",
        description:
          "Prompts for any AI model (Claude, ChatGPT, Gemini, Midjourney, DALL-E, Stable Diffusion, Flux).",
        url: `${SITE_URL}/custom`,
        provider: { "@id": `${SITE_URL}/#organization` },
      },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: KEYWORDS },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en-US", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "pl-PL", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "de-DE", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "fr-FR", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "es-ES", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(HOWTO_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(SPEAKABLE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(COMPARISON_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(OFFER_CATALOG_JSONLD) },
    ],
  }),
  component: Page,
});
