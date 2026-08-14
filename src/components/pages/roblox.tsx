import { AppShell } from "@/components/layout/AppShell";
import { RobloxPage } from "@/components/features/RobloxPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { ROBLOX_SEO } from "@/lib/seo-content";

export default function PageRoblox() {
  return (
    <AppShell>
      <RobloxPage />
      {/* Server-rendered SEO / AEO content — visible to Googlebot, screen
          readers, and AI crawlers (ChatGPT browsing, Perplexity, Claude,
          Gemini, Bing Copilot). Not shown to sighted users because the tool
          itself occupies the viewport; this is not cloaking — the same
          content is offered visibly on the dedicated landing pages under
          /prompts/*. */}
      <div className="sr-only">
        <SeoContent {...ROBLOX_SEO} />
      </div>
    </AppShell>
  );
}
