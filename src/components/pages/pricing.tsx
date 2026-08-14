import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PricingPage } from "@/components/features/PricingPage";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

export default function PagePricing() {
  return (
    <AppShell>
      <Suspense>
        <PricingPage />
      </Suspense>
    </AppShell>
  );
}
