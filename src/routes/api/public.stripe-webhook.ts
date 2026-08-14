import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@supabase/supabase-js";
import type Stripe from "stripe";

function getSupabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );
}

async function setUserPlan(userId: string, plan: "free" | "pro" | "max") {
  const { error } = await getSupabaseAdmin().from("profiles").update({ plan }).eq("id", userId);
  if (error) console.error("[webhook] supabase update error:", error);
}

async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !secret) {
    return NextResponse.json({ error: "Missing webhook signature or secret" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, secret);
  } catch (err) {
    console.error("[webhook] signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const { userId, plan } = session.metadata ?? {};
        if (session.mode === "subscription" && userId && plan) {
          await setUserPlan(userId, plan as "pro" | "max");
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const { userId, plan } = sub.metadata ?? {};
        if (!userId) break;
        if (sub.status === "active" || sub.status === "trialing") {
          await setUserPlan(userId, (plan as "pro" | "max") || "free");
        } else if (["past_due", "canceled", "unpaid", "paused"].includes(sub.status)) {
          await setUserPlan(userId, "free");
        }
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        const { userId } = sub.metadata ?? {};
        if (userId) await setUserPlan(userId, "free");
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const subId = (invoice as { subscription?: string }).subscription;
        if (subId) {
          const sub = await getStripe().subscriptions.retrieve(subId);
          const { userId } = sub.metadata ?? {};
          if (userId) await setUserPlan(userId, "free");
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[webhook] handler error:", error);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
