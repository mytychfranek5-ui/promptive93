import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { getStripe } from "@/lib/stripe";

async function POST(req: NextRequest) {
  try {
    const { email } = (await req.json()) as { email: string };

    if (!email) {
      return NextResponse.json({ error: "Missing email" }, { status: 400 });
    }

    const customers = await getStripe().customers.list({ email, limit: 1 });
    if (customers.data.length === 0) {
      return NextResponse.json(
        { error: "No Stripe customer found for this email" },
        { status: 404 },
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";
    const portalSession = await getStripe().billingPortal.sessions.create({
      customer: customers.data[0].id,
      return_url: `${appUrl}/pricing`,
    });

    return NextResponse.json({ url: portalSession.url });
  } catch (error) {
    console.error("[stripe/portal]", error);
    return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/stripe/portal")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
