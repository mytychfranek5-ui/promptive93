import { createFileRoute } from "@tanstack/react-router";
import PagePricing from "@/components/pages/pricing";

const SITE_URL = "https://promptive.pl";
const TITLE = "Pricing — Free, Pro & Max Plans | Promptive AI";
const DESCRIPTION =
  "Simple pricing for every builder. Start free with 3 prompts/month, upgrade to Pro for unlimited access, or scale with Max for agencies and teams.";

const PRODUCT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Promptive AI",
  description: DESCRIPTION,
  brand: { "@type": "Brand", name: "Promptive AI" },
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "9",
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Max",
      price: "29",
      priceCurrency: "USD",
      url: `${SITE_URL}/pricing`,
      availability: "https://schema.org/InStock",
    },
  ],
};

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/pricing` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(PRODUCT_JSONLD),
      },
    ],
  }),
  component: PagePricing,
});
