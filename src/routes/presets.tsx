import { createFileRoute } from "@tanstack/react-router";
import PagePresets from "@/components/pages/presets";

const SITE_URL = "https://promptive.pl";
const TITLE = "Presets — One-Click Prompt Recipes | Promptive AI";
const DESCRIPTION =
  "Battle-tested prompt presets for websites, apps, games and marketing. Pick one, tweak the details and get a ready-to-ship AI brief.";

export const Route = createFileRoute("/presets")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/presets` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/presets` }],
  }),
  component: PagePresets,
});
