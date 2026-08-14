import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { getStripe, PLAN_AMOUNT, PLAN_PRODUCT_NAME, PLAN_PRODUCT_DESC } from "@/lib/stripe";

async function POST(req: NextRequest) {
  try {
    const { plan, userId, email } = (await req.json()) as {
      plan: "pro" | "max";
      userId: string;
      email: string;
    };

    if (!plan || !userId || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!(plan in PLAN_AMOUNT)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

    // Reuse existing Stripe customer to avoid duplicates
    const existing = await getStripe().customers.list({ email, limit: 1 });
    let customerId: string;
    if (existing.data.length > 0) {
      customerId = existing.data[0].id;
    } else {
      const customer = await getStripe().customers.create({ email, metadata: { userId } });
      customerId = customer.id;
    }

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      customer: customerId,
      line_items: [
        {
          price_data: {
            currency: "pln",
            unit_amount: PLAN_AMOUNT[plan],
            recurring: { interval: "month" },
            product_data: {
              name: PLAN_PRODUCT_NAME[plan],
              description: PLAN_PRODUCT_DESC[plan],
            },
          },
          quantity: 1,
        },
      ],
      metadata: { userId, plan },
      subscription_data: { metadata: { userId, plan } },
      success_url: `${appUrl}/pricing?success=1&plan=${plan}`,
      cancel_url: `${appUrl}/pricing?canceled=1`,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[stripe/checkout]", error);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/stripe/checkout")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
