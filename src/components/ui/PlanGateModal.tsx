"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Zap, Crown, Rocket, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useAuthStore, PLAN_FEATURES, PLAN_PRICES, type Plan } from "@/lib/store/authStore";
import { Button } from "./Button";

const PLANS: { id: Plan; icon: typeof Zap; label: string; color: string }[] = [
  { id: "free", icon: Rocket, label: "Basic", color: "text-white/55" },
  { id: "pro", icon: Zap, label: "Pro", color: "text-violet-300" },
  { id: "max", icon: Crown, label: "Max", color: "text-amber-300" },
];

export function PlanGateModal() {
  const { planGateOpen, closePlanGate, currentUser, openAuth } = useAuthStore();
  const [loadingPlan, setLoadingPlan] = useState<Plan | null>(null);
  if (!planGateOpen) return null;

  const handleUpgrade = async (plan: Plan) => {
    if (!currentUser) {
      openAuth("register");
      closePlanGate();
      return;
    }
    if (plan === "free") {
      closePlanGate();
      return;
    }

    setLoadingPlan(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, userId: currentUser.id, email: currentUser.email }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        closePlanGate();
        window.location.href = data.url;
      } else {
        toast.error(data.error || "Failed to start checkout");
      }
    } catch {
      toast.error("Network error — please try again");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closePlanGate}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="relative w-full max-w-2xl z-10"
      >
        <div className="rounded-2xl border border-white/10 bg-[#eef5ff]/98 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div
            className="h-[2px] w-full"
            style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb, #f59e0b)" }}
          />
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-[18px] font-bold text-white/90">Unlock more prompts</h2>
                <p className="text-[12.5px] text-white/40 mt-0.5">
                  Choose the plan that fits your needs
                </p>
              </div>
              <button
                onClick={closePlanGate}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/8 text-white/40 hover:text-white/70 transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PLANS.map(({ id, icon: Icon, label, color }) => {
                const price = PLAN_PRICES[id];
                const features = PLAN_FEATURES[id];
                const isMax = id === "max";
                const isPro = id === "pro";
                const isCurrent = currentUser?.plan === id || (!currentUser && id === "free");
                return (
                  <div
                    key={id}
                    className={`relative rounded-xl border p-4 flex flex-col gap-3 ${
                      isMax
                        ? "border-amber-500/20 bg-amber-500/5"
                        : isPro
                          ? "border-violet-400/30 bg-violet-500/10"
                          : "border-white/8 bg-white/2"
                    }`}
                  >
                    {isPro && (
                      <div
                        className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-white text-[10px] font-bold px-3 py-0.5 rounded-full"
                        style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb)" }}
                      >
                        POPULAR
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${color}`} />
                      <span className={`text-[13px] font-bold ${color}`}>{label}</span>
                    </div>
                    <div>
                      {price ? (
                        <div>
                          <span className="text-[22px] font-bold text-white">{price}</span>
                          <span className="text-[11px] text-white/40"> PLN/mo</span>
                        </div>
                      ) : (
                        <span className="text-[22px] font-bold text-white">Free</span>
                      )}
                    </div>
                    <ul className="space-y-1.5 flex-1">
                      {features.map((f) => (
                        <li key={f} className="text-[11px] text-white/50 flex items-start gap-1.5">
                          <Check
                            className={cn(
                              "w-3 h-3 mt-0.5 flex-shrink-0",
                              isPro
                                ? "text-violet-300"
                                : isMax
                                  ? "text-amber-400"
                                  : "text-white/40",
                            )}
                            strokeWidth={3}
                          />
                          <span>{f.replace("⚡ ", "")}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={isCurrent ? "secondary" : isPro || isMax ? "gradient" : "secondary"}
                      size="sm"
                      disabled={isCurrent || loadingPlan !== null}
                      onClick={() => handleUpgrade(id)}
                      className="w-full"
                    >
                      {loadingPlan === id
                        ? "Redirecting…"
                        : isCurrent
                          ? "Current plan"
                          : `Choose ${label}`}
                    </Button>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-[11px] text-white/25 text-center">
              Secure payment via Stripe · Cancel anytime · Invoices included
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
