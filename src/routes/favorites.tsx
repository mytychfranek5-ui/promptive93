import { createFileRoute } from "@tanstack/react-router";
import PageFavorites from "@/components/pages/favorites";

const SITE_URL = "https://promptive.pl";
const TITLE = "Favorites — Your Saved Prompts | Promptive AI";
const DESCRIPTION =
  "Every prompt you have starred, in one place. Quickly access, reuse and remix your best Promptive work.";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/favorites` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/favorites` }],
  }),
  component: PageFavorites,
});
