import { AppShell } from "@/components/layout/AppShell";
import { VintedWrappedPage } from "@/components/features/VintedWrappedPage";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

export default function PageVintedWrapped() {
  return (
    <AppShell>
      <VintedWrappedPage />
    </AppShell>
  );
}
