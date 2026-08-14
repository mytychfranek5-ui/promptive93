import { AppShell } from "@/components/layout/AppShell";
import { VintedPage } from "@/components/features/VintedPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { VINTED_SEO } from "@/lib/seo-content";

export default function PageVinted() {
  return (
    <AppShell>
      <VintedPage />
      <div className="sr-only">
        <SeoContent {...VINTED_SEO} />
      </div>
    </AppShell>
  );
}
