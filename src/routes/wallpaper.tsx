import { createFileRoute } from "@tanstack/react-router";
import PageWallpaper from "@/components/pages/wallpaper";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";
import { WALLPAPER_SEO } from "@/lib/seo-content";

const SITE_URL = "https://promptive.pl";
const TITLE = "Wallpaper Studio — Aurora & Gradient Wallpapers | Promptive AI";
const DESCRIPTION =
  "Design stunning aurora and gradient wallpapers for desktop, phone and tablet. 12 curated palettes, live preview and 4K/5K export — free and no account needed.";

const SOFTWARE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Promptive Wallpaper Studio",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}/wallpaper`,
  description: DESCRIPTION,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const FAQ_JSONLD = buildFaqJsonLd(WALLPAPER_SEO.faqs);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Wallpaper Studio", url: `${SITE_URL}/wallpaper` },
]);

export const Route = createFileRoute("/wallpaper")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/wallpaper` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/wallpaper` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(SOFTWARE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: PageWallpaper,
});
