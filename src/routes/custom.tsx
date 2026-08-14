import { createFileRoute } from "@tanstack/react-router";
import PageCustom from "@/components/pages/custom";
import {
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildBreadcrumbJsonLd,
} from "@/components/ui/SeoContent";
import { CUSTOM_SEO } from "@/lib/seo-content";

const SITE_URL = "https://promptive.pl";
const TITLE = "Custom AI Prompt Builder — Guided Q&A | Promptive AI";
const DESCRIPTION =
  "Answer a few guided questions and get a perfectly structured prompt for Claude, ChatGPT, Gemini or Midjourney — no prompt engineering experience required.";

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Promptive Custom Prompt Builder",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/custom`,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQ_JSONLD = buildFaqJsonLd(CUSTOM_SEO.faqs);
const HOWTO_JSONLD = CUSTOM_SEO.howTo ? buildHowToJsonLd(CUSTOM_SEO.howTo) : null;
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Custom AI Prompt Builder", url: `${SITE_URL}/custom` },
]);

export const Route = createFileRoute("/custom")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/custom` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/custom` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      ...(HOWTO_JSONLD
        ? [{ type: "application/ld+json", children: JSON.stringify(HOWTO_JSONLD) }]
        : []),
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: PageCustom,
});
