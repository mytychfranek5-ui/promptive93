import { createFileRoute } from "@tanstack/react-router";
import PageTemplates from "@/components/pages/templates";

const SITE_URL = "https://promptive.pl";
const TITLE = "Prompt Templates for Claude Code, SaaS & Roblox | Promptive AI";
const DESCRIPTION =
  "Ready-made AI prompt templates for websites, SaaS apps, portfolios, e-commerce and Roblox games. Start shipping in one click.";

export const Route = createFileRoute("/templates")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/templates` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/templates` }],
  }),
  component: PageTemplates,
});
