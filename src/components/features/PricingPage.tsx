"use client";
import { useState, useEffect } from "react";
import { useSearchParams, Link } from "@/lib/nav";
import { motion } from "framer-motion";
import {
  Check,
  Zap,
  Crown,
  Rocket,
  ExternalLink,
  Download,
  Monitor,
  Apple,
  Laptop,
  ArrowRight,
  Headphones,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { useAuthStore, PLAN_FEATURES, type Plan } from "@/lib/store/authStore";

const PLANS = [
  {
    id: "free" as Plan,
    icon: Rocket,
    name: "Basic",
    price: null,
    priceLabel: "Free",
    period: "",
    desc: "Perfect for trying out the platform",
    cardClass: "border-zinc-200 hover:border-zinc-300",
    btnLabel: "Get started free",
  },
  {
    id: "pro" as Plan,
    icon: Zap,
    name: "Pro",
    price: 39.99,
    priceLabel: "39.99",
    period: "PLN / month",
    desc: "For professionals and agencies",
    cardClass: "border-2 border-zinc-900 shadow-md",
    btnLabel: "Choose Pro",
    badge: "Most popular",
  },
  {
    id: "max" as Plan,
    icon: Crown,
    name: "Max",
    price: 79.99,
    priceLabel: "79.99",
    period: "PLN / month",
    desc: "Full power multi-page generation",
    cardClass: "border border-amber-300 hover:border-amber-400",
    btnLabel: "Choose Max",
    badge: "OVERDRIVE",
  },
];

const FAQ = [
  {
    q: "Can I change my plan at any time?",
    a: "Yes, plan changes take effect immediately and are applied from the next month.",
  },
  {
    q: "What is Suite Mode in the Max plan?",
    a: "Generates a full set of prompts for 5 sub-pages at once: Home, Features, Pricing, About, Blog.",
  },
  {
    q: "Does the prompt limit reset monthly?",
    a: "Yes, the prompt counter resets on the first day of each month.",
  },
  {
    q: "How does simple vs advanced graphics work?",
    a: "AI agents choose specs — simple (stock photos) or advanced (3D/WebGL) before generation.",
  },
];

export function PricingPage() {
  const { currentUser, openAuth, upgradePlan } = useAuthStore();
  const searchParams = useSearchParams();
  const [loadingPlan, setLoadingPlan] = useState<Plan | null>(null);

  // Handle return from Stripe checkout
  useEffect(() => {
    const success = searchParams.get("success");
    const plan = searchParams.get("plan") as Plan | null;
    const canceled = searchParams.get("canceled");

    if (success && plan) {
      upgradePlan(plan);
      toast.success(`You're now on the ${plan === "pro" ? "Pro" : "Max"} plan!`);
      window.history.replaceState({}, "", "/pricing");
    } else if (canceled) {
      toast.error("Payment canceled — no charge was made.");
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams, upgradePlan]);

  const handleSelect = async (plan: Plan) => {
    if (plan === "free") return;
    if (!currentUser) {
      openAuth("register");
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

  const handleManageBilling = async () => {
    if (!currentUser) return;
    try {
      const res = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentUser.email }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) window.location.href = data.url;
      else toast.error("No active subscription found");
    } catch {
      toast.error("Could not open billing portal");
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-zinc-50/50 text-zinc-900">
      <Header title="Pricing" subtitle="Plans" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-8 max-w-5xl mx-auto space-y-10">
          {/* Hero */}
          <div className="text-center pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 mb-3">
                Choose your plan
              </h1>
              <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
                From free prompts to full multi-page packages — find the perfect tool for your
                workflow.
              </p>
            </motion.div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan, i) => {
              const Icon = plan.icon;
              const features = PLAN_FEATURES[plan.id];
              const isCurrent =
                currentUser?.plan === plan.id || (!currentUser && plan.id === "free");
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className={`relative rounded-2xl bg-white p-6 flex flex-col shadow-xs transition-all ${plan.cardClass}`}
                >
                  {plan.badge && (
                    <div
                      className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-0.5 rounded-full shadow-xs whitespace-nowrap uppercase tracking-wider ${
                        plan.id === "pro"
                          ? "bg-amber-400 text-zinc-950 border border-amber-500/40"
                          : "bg-zinc-900 text-amber-400 border border-zinc-800"
                      }`}
                    >
                      {plan.badge}
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-zinc-100 text-zinc-700 border border-zinc-200/80">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-base font-bold text-zinc-900">{plan.name}</span>
                  </div>

                  <div className="mb-2">
                    <span className="text-3xl font-black text-zinc-950 tracking-tight">
                      {plan.priceLabel}
                    </span>
                    {plan.period && (
                      <span className="text-xs font-medium text-zinc-500"> {plan.period}</span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 mb-6 min-h-[32px]">{plan.desc}</p>

                  <ul className="space-y-2.5 flex-1 mb-6">
                    {features.map((f) => {
                      const isMax = f.startsWith("⚡");
                      return (
                        <li key={f} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                              isMax ? "text-amber-500" : "text-emerald-600"
                            }`}
                          />
                          <span
                            className={`text-xs leading-relaxed ${
                              isMax ? "text-zinc-900 font-semibold" : "text-zinc-600 font-medium"
                            }`}
                          >
                            {f.replace("⚡ ", "")}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <button
                    type="button"
                    disabled={isCurrent || loadingPlan !== null}
                    onClick={() => handleSelect(plan.id)}
                    className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs transition-all shadow-xs disabled:opacity-60 disabled:cursor-not-allowed ${
                      plan.id === "pro"
                        ? "bg-amber-400 hover:bg-amber-500 text-zinc-950"
                        : plan.id === "max"
                          ? "bg-white hover:bg-zinc-50 text-zinc-950 border border-zinc-300"
                          : "bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200/80"
                    }`}
                  >
                    {loadingPlan === plan.id
                      ? "Redirecting…"
                      : isCurrent
                        ? "Current plan"
                        : plan.btnLabel}
                  </button>
                  {isCurrent && plan.id !== "free" && (
                    <button
                      onClick={handleManageBilling}
                      className="mt-2.5 w-full flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Manage billing
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Enterprise / Contact Sales Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950">
                  Looking for Enterprise or Custom Pipelines?
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Get dedicated SLAs, bespoke design systems, high-volume prompt suites, and
                  white-label generation.
                </p>
              </div>
            </div>
            <Link
              href="/contact-sales"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-zinc-50 text-zinc-950 border border-zinc-300 font-semibold text-xs transition-colors whitespace-nowrap shadow-xs"
            >
              <span>Contact Sales</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs"
          >
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-5">
              Frequently asked questions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="space-y-1.5">
                  <div className="text-sm font-bold text-zinc-900">{q}</div>
                  <div className="text-xs text-zinc-600 leading-relaxed font-normal">{a}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Download the App — desktop only */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="hidden sm:block rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Download className="w-4 h-4 text-amber-600" />
                  <span className="text-sm font-bold text-zinc-950">Download Desktop App</span>
                </div>
                <p className="text-xs text-zinc-500">
                  Native desktop app for a faster, distraction-free experience. Available for all
                  major platforms.
                </p>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <a
                  href="https://github.com/mytychfranek5-ui/promptforge-desktop/releases/latest/download/PromptForge.AI.Setup.1.0.0.exe"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 transition-all text-xs font-semibold text-zinc-800 shadow-2xs"
                  title="Download for Windows"
                >
                  <Monitor className="w-3.5 h-3.5 text-blue-600" />
                  <span>Windows</span>
                  <span className="text-[10px] text-zinc-400 font-mono">.exe</span>
                </a>
                <a
                  href="https://github.com/mytychfranek5-ui/promptforge-desktop/releases/latest/download/PromptForge.AI-1.0.0-universal.dmg"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 transition-all text-xs font-semibold text-zinc-800 shadow-2xs"
                  title="Download for macOS"
                >
                  <Apple className="w-3.5 h-3.5 text-zinc-700" />
                  <span>macOS</span>
                  <span className="text-[10px] text-zinc-400 font-mono">.dmg</span>
                </a>
                <a
                  href="https://github.com/mytychfranek5-ui/promptforge-desktop/releases/latest/download/PromptForge.AI-1.0.0.AppImage"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-300 transition-all text-xs font-semibold text-zinc-800 shadow-2xs"
                  title="Download for Linux"
                >
                  <Laptop className="w-3.5 h-3.5 text-amber-600" />
                  <span>Linux</span>
                  <span className="text-[10px] text-zinc-400 font-mono">.AppImage</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
