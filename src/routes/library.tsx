import { createFileRoute } from "@tanstack/react-router";
import PageLibrary from "@/components/pages/library";

const SITE_URL = "https://promptive.pl";
const TITLE = "Prompt Library — Curated AI Prompts | Promptive AI";
const DESCRIPTION =
  "Explore a curated library of high-quality AI prompts across coding, marketing, design and gaming — copy, remix and ship.";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/library` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/library` }],
  }),
  component: PageLibrary,
});
