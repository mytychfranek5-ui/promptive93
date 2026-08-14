import { AppShell } from "@/components/layout/AppShell";
import { GeometryDashPage } from "@/components/features/GeometryDashPage";
import { SeoContent } from "@/components/ui/SeoContent";
import { GEOMETRY_DASH_SEO } from "@/lib/seo-content";

export default function PageGeometryDash() {
  return (
    <AppShell>
      <GeometryDashPage />
      <div className="sr-only">
        <SeoContent {...GEOMETRY_DASH_SEO} />
      </div>
    </AppShell>
  );
}
