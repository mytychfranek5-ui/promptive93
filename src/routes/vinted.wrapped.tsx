import { createFileRoute } from "@tanstack/react-router";
import PageVintedWrapped from "@/components/pages/vinted-wrapped";

const SITE_URL = "https://promptive.pl";
const TITLE = "Vinted Wrapped — Your Seller Year in Review | Promptive AI";
const DESCRIPTION =
  "Spotify Wrapped, but for Vinted sellers. Upload a profile screenshot and get items sold, earnings, seller spirit animal and your national ranking — free.";

export const Route = createFileRoute("/vinted/wrapped")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/vinted/wrapped` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/vinted/wrapped` }],
  }),
  component: PageVintedWrapped,
});
