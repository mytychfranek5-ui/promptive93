"use client";
import { useState, useRef, useEffect } from "react";
import {
  PanelLeft,
  Plus,
  Globe,
  Wand2,
  ChevronDown,
  ShoppingBag,
  Clapperboard,
  ExternalLink,
  Crown,
  Sparkles,
  Zap,
  Rocket,
} from "lucide-react";
import { VintedBrand, VINTED_COLOR, VINTED_COLOR_DARK } from "@/components/ui/BrandLogos";
import { Button } from "@/components/ui/Button";
import { useUIStore } from "@/lib/store";
import { useAuthStore, PLAN_NAMES } from "@/lib/store/authStore";
import { useRouter, Link } from "@/lib/nav";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  title?: React.ReactNode;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function Header({ title, subtitle, actions }: HeaderProps) {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const { currentUser, getRemaining } = useAuthStore();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const plan = currentUser?.plan ?? "free";
  const planLabel = PLAN_NAMES[plan];
  const remaining = getRemaining();
  const PlanIcon = plan === "max" ? Crown : plan === "pro" ? Zap : Rocket;

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  const go = (href: string) => {
    setMenuOpen(false);
    router.push(href);
  };

  return (
    <header
      className="h-[52px] flex items-center px-4 gap-3 flex-shrink-0 sticky top-0 z-[100] relative"
      style={{
        background: "var(--p-bg)",
        borderBottom: "1px solid var(--p-border)",
      }}
    >
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="w-8 h-8 flex items-center justify-center rounded-md transition-colors"
        style={{
          color: "var(--p-text-muted)",
          background: "transparent",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--p-bg-muted)";
          e.currentTarget.style.color = "var(--p-text)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "var(--p-text-muted)";
        }}
        aria-label="Toggle sidebar"
      >
        <PanelLeft className="w-4 h-4" />
      </button>

      {title && (
        <div className="flex items-center gap-2">
          {subtitle && (
            <>
              <span className="text-sm" style={{ color: "var(--p-text-faint)" }}>
                /
              </span>
              <span className="text-[13px]" style={{ color: "var(--p-text-muted)" }}>
                {subtitle}
              </span>
            </>
          )}
          <span
            className="text-[13px] font-semibold tracking-[-0.01em]"
            style={{ color: "var(--p-text-strong)" }}
          >
            {title}
          </span>
        </div>
      )}

      {/* Global Model Indicator */}
      <div
        className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-zinc-200/90 text-xs text-zinc-700 select-none shadow-2xs transition-colors leading-snug"
        title={`Active Model: Forge 1.0 (${planLabel} Plan)`}
      >
        <span className="text-zinc-500 font-normal">Model:&nbsp;</span>
        <span className="font-semibold text-zinc-950">Forge 1.0</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {actions ?? (
          <Link
            href="/pricing"
            className="group relative flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all cursor-pointer shadow-2xs"
          >
            <div className="w-6 h-6 rounded-md bg-amber-400 text-zinc-950 flex items-center justify-center flex-shrink-0 font-bold border border-amber-500/40">
              <PlanIcon className="w-3.5 h-3.5 text-zinc-950" strokeWidth={2.2} />
            </div>
            <span className="font-semibold text-[12px] text-zinc-900 tracking-tight truncate">
              Plan {planLabel}
            </span>
            <span className="text-[10px] font-bold text-zinc-950 bg-amber-400 px-1.5 py-0.5 rounded border border-amber-500/40 flex-shrink-0">
              {remaining} left
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
