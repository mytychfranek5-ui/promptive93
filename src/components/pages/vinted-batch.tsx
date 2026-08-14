import { AppShell } from "@/components/layout/AppShell";
import { VintedBatchPage } from "@/components/features/VintedBatchPage";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

export default function PageVintedBatch() {
  return (
    <AppShell>
      <VintedBatchPage />
    </AppShell>
  );
}
