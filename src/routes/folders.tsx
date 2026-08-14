import { createFileRoute } from "@tanstack/react-router";
import PageFolders from "@/components/pages/folders";

const SITE_URL = "https://promptive.pl";
const TITLE = "Folders — Organize Your Prompt Projects | Promptive AI";
const DESCRIPTION =
  "Group your prompts into folders by project, client or campaign. Keep your Promptive workspace tidy and easy to navigate.";

export const Route = createFileRoute("/folders")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/folders` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/folders` }],
  }),
  component: PageFolders,
});
