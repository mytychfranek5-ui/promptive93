import Stripe from "stripe";

let _stripe: Stripe | null = null;
export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
      apiVersion: "2025-06-30.basil" as never,
      typescript: true,
    });
  }
  return _stripe;
}

// Price in groszy (PLN × 100)
export const PLAN_AMOUNT: Record<"pro" | "max", number> = {
  pro: 3999, // 39.99 PLN
  max: 7999, // 79.99 PLN
};

export const PLAN_PRODUCT_NAME: Record<"pro" | "max", string> = {
  pro: "Promptive AI Pro",
  max: "Promptive AI Max",
};

export const PLAN_PRODUCT_DESC: Record<"pro" | "max", string> = {
  pro: "7 prompts/month · all presets · Roblox generator",
  max: "22 prompts/month · Suite Mode · everything in Pro",
};
