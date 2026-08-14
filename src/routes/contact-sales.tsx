import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import ContactSalesPage from "@/components/pages/contact-sales";

const SITE_URL = "https://promptive.pl";
const TITLE = "Contact Sales — Enterprise & Custom AI Solutions | Promptive";
const DESCRIPTION =
  "Partner with Promptive AI for enterprise licensing, multi-agent AI pipelines, custom design engines, and high-performance SLAs.";

function PageContactSales() {
  return (
    <AppShell>
      <div className="flex-1 overflow-y-auto">
        <ContactSalesPage />
      </div>
    </AppShell>
  );
}

export const Route = createFileRoute("/contact-sales")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/contact-sales` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact-sales` }],
  }),
  component: PageContactSales,
});
