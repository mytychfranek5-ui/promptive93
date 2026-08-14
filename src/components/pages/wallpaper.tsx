import { AppShell } from "@/components/layout/AppShell";
import { WallpaperStudioPage } from "@/components/features/WallpaperStudioPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { WALLPAPER_SEO } from "@/lib/seo-content";

export default function PageWallpaper() {
  return (
    <AppShell>
      <WallpaperStudioPage />
      <div className="sr-only">
        <SeoContent {...WALLPAPER_SEO} />
      </div>
    </AppShell>
  );
}
