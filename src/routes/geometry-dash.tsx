import { createFileRoute } from "@tanstack/react-router";
import PageGeometryDash from "@/components/pages/geometry-dash";
import {
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildBreadcrumbJsonLd,
} from "@/components/ui/SeoContent";
import { GEOMETRY_DASH_SEO } from "@/lib/seo-content";

const SITE_URL = "https://promptive.pl";
const TITLE = "Geometry Dash Level Blueprint Generator | Promptive AI";
const DESCRIPTION =
  "AI-generated Geometry Dash level blueprints: BPM sync map, color channel palette, mode plan and section-by-section build order — with a playable procedural preview.";

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Promptive Geometry Dash Blueprint Generator",
  applicationCategory: "GameApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/geometry-dash`,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQ_JSONLD = buildFaqJsonLd(GEOMETRY_DASH_SEO.faqs);
const HOWTO_JSONLD = GEOMETRY_DASH_SEO.howTo ? buildHowToJsonLd(GEOMETRY_DASH_SEO.howTo) : null;
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Geometry Dash Blueprint Generator", url: `${SITE_URL}/geometry-dash` },
]);

export const Route = createFileRoute("/geometry-dash")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/geometry-dash` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/geometry-dash` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      ...(HOWTO_JSONLD
        ? [{ type: "application/ld+json", children: JSON.stringify(HOWTO_JSONLD) }]
        : []),
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: PageGeometryDash,
});
