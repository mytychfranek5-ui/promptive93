import { AppShell } from "@/components/layout/AppShell";
import { TemplatesPage } from "@/components/features/TemplatesPage";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

export default function PageTemplates() {
  return (
    <AppShell>
      <TemplatesPage />
    </AppShell>
  );
}
