import { createFileRoute } from "@tanstack/react-router";
import PageVintedBatch from "@/components/pages/vinted-batch";

const SITE_URL = "https://promptive.pl";
const TITLE = "Vinted Batch Mode — 10 Listings at Once | Promptive AI";
const DESCRIPTION =
  "Drag in up to 10 Vinted items at once. AI writes titles, descriptions, hashtags and suggested prices for every one — free and no account.";

export const Route = createFileRoute("/vinted/batch")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/vinted/batch` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/vinted/batch` }],
  }),
  component: PageVintedBatch,
});
