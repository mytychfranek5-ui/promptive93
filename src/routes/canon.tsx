import { createFileRoute } from "@tanstack/react-router";
import PageCanon from "@/components/pages/canon";

const SITE_URL = "https://promptive.pl";
const TITLE = "Promptive Canon — The Open Library of Canonical AI Prompts";
const DESCRIPTION =
  "Verified, production-tested AI prompts for websites, Roblox games and professional workflows. Each entry documents what it produces, why it works, and what weaker prompts get wrong.";

export const Route = createFileRoute("/canon")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/canon` },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/canon` }],
  }),
  component: PageCanon,
});
