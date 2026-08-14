import { AppShell } from "@/components/layout/AppShell";
import { NewProjectPage } from "@/components/features/NewProjectPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { NEW_WEB_SEO } from "@/lib/seo-content";

export const dynamic = "force-dynamic";

export default function PageNew() {
  return (
    <AppShell>
      <NewProjectPage />
      <div className="sr-only">
        <SeoContent {...NEW_WEB_SEO} />
      </div>
    </AppShell>
  );
}
