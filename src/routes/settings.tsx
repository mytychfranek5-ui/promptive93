import { createFileRoute } from "@tanstack/react-router";
import PageSettings from "@/components/pages/settings";

const SITE_URL = "https://promptive.pl";
const TITLE = "Settings — Promptive AI";
const DESCRIPTION = "Manage your Promptive account, plan, and workspace preferences.";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/settings` }],
  }),
  component: PageSettings,
});
