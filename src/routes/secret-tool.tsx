import { createFileRoute } from "@tanstack/react-router";
import PageSecretTool from "@/components/pages/secret-tool";

export const Route = createFileRoute("/secret-tool")({
  head: () => ({
    meta: [
      { title: "Secret Tool — Promptive AI" },
      {
        name: "description",
        content: "PIN-protected private tool inside the Promptive AI workspace.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Secret Tool — Promptive AI" },
      {
        property: "og:description",
        content: "PIN-protected private tool inside the Promptive AI workspace.",
      },
    ],
  }),
  component: PageSecretTool,
});
