import { createFileRoute } from "@tanstack/react-router";
import PageSecretTools from "@/components/pages/secret-tools";

export const Route = createFileRoute("/secret-tools")({
  head: () => ({
    meta: [
      { title: "Secret Tools — Promptive AI" },
      {
        name: "description",
        content: "Private tools hidden from the main Promptive AI navigation.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Secret Tools — Promptive AI" },
      {
        property: "og:description",
        content: "Private tools hidden from the main Promptive AI navigation.",
      },
    ],
  }),
  component: PageSecretTools,
});
