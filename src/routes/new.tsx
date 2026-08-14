import { createFileRoute } from "@tanstack/react-router";
import PageNew from "@/components/pages/new";
import {
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildBreadcrumbJsonLd,
} from "@/components/ui/SeoContent";
import { NEW_WEB_SEO } from "@/lib/seo-content";

const SITE_URL = "https://promptive.pl";
const TITLE = "New Web Project — Generate Claude Code & Lovable Prompts | Promptive AI";
const DESCRIPTION =
  "Kick off a new website or app project. Pick a design style and preset, describe your idea and Promptive writes a production-ready Claude Code, Lovable or Google AI Studio prompt.";

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Promptive New Web — AI Website Prompt Generator",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/new`,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQ_JSONLD = buildFaqJsonLd(NEW_WEB_SEO.faqs);
const HOWTO_JSONLD = NEW_WEB_SEO.howTo ? buildHowToJsonLd(NEW_WEB_SEO.howTo) : null;
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "New Web Project", url: `${SITE_URL}/new` },
]);

export const Route = createFileRoute("/new")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/new` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/new` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      ...(HOWTO_JSONLD
        ? [{ type: "application/ld+json", children: JSON.stringify(HOWTO_JSONLD) }]
        : []),
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: PageNew,
});
