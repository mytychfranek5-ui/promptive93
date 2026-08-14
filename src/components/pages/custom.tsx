import { AppShell } from "@/components/layout/AppShell";
import { CustomPromptPage } from "@/components/features/CustomPromptPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { CUSTOM_SEO } from "@/lib/seo-content";

export default function PageCustom() {
  return (
    <AppShell>
      <CustomPromptPage />
      <div className="sr-only">
        <SeoContent {...CUSTOM_SEO} />
      </div>
    </AppShell>
  );
}
