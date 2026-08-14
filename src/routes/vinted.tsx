import { createFileRoute } from "@tanstack/react-router";
import PageVinted from "@/components/pages/vinted";
import {
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildBreadcrumbJsonLd,
} from "@/components/ui/SeoContent";
import { VINTED_SEO } from "@/lib/seo-content";

const SITE_URL = "https://promptive.pl";
const TITLE = "Vinted AI Toolkit — Free Photo & Listing Generator | Promptive AI";
const DESCRIPTION =
  "Turn phone snaps into studio-grade Vinted photos and write titles, descriptions and hashtags that convert — free and unlimited AI toolkit for resellers.";

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Promptive Vinted AI Toolkit",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/vinted`,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQ_JSONLD = buildFaqJsonLd(VINTED_SEO.faqs);
const HOWTO_JSONLD = VINTED_SEO.howTo ? buildHowToJsonLd(VINTED_SEO.howTo) : null;
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Vinted AI Toolkit", url: `${SITE_URL}/vinted` },
]);

export const Route = createFileRoute("/vinted")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/vinted` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/vinted` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      ...(HOWTO_JSONLD
        ? [{ type: "application/ld+json", children: JSON.stringify(HOWTO_JSONLD) }]
        : []),
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: PageVinted,
});
