import { createFileRoute } from "@tanstack/react-router";
import PageHistory from "@/components/pages/history";

const SITE_URL = "https://promptive.pl";
const TITLE = "Prompt History — Promptive AI";
const DESCRIPTION =
  "Browse every prompt you have generated with Promptive AI. Search, filter and reuse past work in seconds.";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/history` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/history` }],
  }),
  component: PageHistory,
});
