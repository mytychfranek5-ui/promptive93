"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { Link } from "@/lib/nav";
import { useRouter } from "@/lib/nav";
import {
  Plus,
  Zap,
  ArrowRight,
  Globe,
  BookOpen,
  Download,
  Smartphone,
  Monitor,
  Apple,
  Wand2,
  ChevronDown,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AIChatStudio } from "@/components/features/AIChatStudio";

export function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const accent = useTransform(
    scrollYProgress,
    [0, 0.28, 0.5, 0.72, 1],
    ["#fef08a", "#fde047", "#fef9c3", "#fde68a", "#fef08a"],
  );
  const ambientBg = useMotionTemplate`radial-gradient(120% 80% at 50% 20%, ${accent} 0%, rgba(254, 249, 195, 0.25) 42%, transparent 72%)`;

  const item = {
    hidden: { y: 16, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <div className="relative flex flex-col h-full overflow-hidden bg-zinc-50/50 text-zinc-900">
      <div className="relative z-[100] flex-shrink-0">
        <Header title="Promptive" />
      </div>
      {/* scroll-adaptive ambient warm yellow-white wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.35] transition-opacity"
        style={{ background: ambientBg }}
      />
      <div ref={scrollRef} className="relative z-[1] flex-1 overflow-y-auto">
        {/* Full-screen initial view: AI Chat centerpiece */}
        <div className="w-full min-h-[calc(100vh-65px)] flex flex-col justify-center px-4 sm:px-8 max-w-5xl mx-auto py-4">
          <motion.div
            id="ai-chat-studio"
            variants={item}
            initial="hidden"
            animate="show"
            className="w-full flex-1 flex flex-col justify-center"
          >
            <AIChatStudio />
          </motion.div>
        </div>

        {/* Subsequent sections below the fold */}
        <div className="px-4 sm:px-8 pb-14 max-w-6xl mx-auto space-y-12">
          {/* Tools Showcase */}
          <motion.div variants={item} className="pt-6">
            <ToolsShowcase />
          </motion.div>

          {/* Download section */}
          <motion.div variants={item}>
            <DownloadSection />
          </motion.div>

          {/* Hero */}
          <motion.div variants={item} initial="hidden" animate="show">
            <HeroCard />
          </motion.div>

          {/* SEO Content */}
          <SeoBottomSection />
        </div>
      </div>
    </div>
  );
}

function SeoBottomSection() {
  return (
    <section className="mx-auto mt-12 max-w-2xl px-4 py-8 border-t border-zinc-200 text-center text-xs text-zinc-500 space-y-2">
      <p className="font-semibold text-zinc-800 text-sm">
        Promptive — AI Website Studio &amp; Multi-Agent Engine
      </p>
      <p className="text-zinc-500 max-w-md mx-auto">
        Build modern web prompts and complete interactive websites in seconds.
      </p>
      <div className="pt-2 text-[11px] text-zinc-400">
        &copy; 2026 Promptive. Rapid deployment for Claude Code, Lovable, Cursor, and ChatGPT.
      </div>
    </section>
  );
}

type Tool = {
  label: React.ReactNode;
  desc: string;
  href: string;
  external?: boolean;
  grad: string;
  glow: string;
  icon: React.ReactNode;
  span: string;
  featured?: boolean;
  tag?: string;
  bullets?: string[];
  fillIcon?: boolean;
};

// ── Replit & Cursor inspired visual showcase ───────────────────────────────────

function ToolsShowcase() {
  return (
    <section className="relative space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono tracking-widest text-amber-600 uppercase mb-1 font-semibold">
            WORKSPACE TOOLS
          </div>
          <h2 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-zinc-900">
            Engineered for AI Web Craft
          </h2>
        </div>
        <p className="text-[13px] text-zinc-500 max-w-sm">
          Live website generator &amp; multi-agent specification engine.
        </p>
      </div>

      {/* Asymmetric 2-column visual composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Card 1: Live Web Generator (Span 7) */}
        <Link href="/new?mode=site" className="lg:col-span-7 block group">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 hover:border-zinc-400 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between h-full min-h-[380px]">
            {/* Top info */}
            <div className="relative z-10 max-w-md space-y-2 mb-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
                Instant Live Websites
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                Generate production-grade HTML/CSS/JS bundles with real-time browser preview &amp;
                1-click ZIP export.
              </p>
            </div>

            {/* Visual Graphic Image */}
            <div className="relative my-2">
              <div className="rounded-2xl border border-zinc-200/90 overflow-hidden shadow-sm bg-zinc-950">
                <img
                  src="/acquabrutal.png"
                  alt="Generated page example in Neo Brutalism style"
                  className="w-full h-auto object-cover rounded-2xl scale-[1.04] transform transition-transform duration-300 group-hover:scale-[1.06]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Bottom action link */}
            <div className="mt-4 pt-2 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-amber-600 transition-colors">
              <span>Open Live Studio</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        {/* Main Card 2: Master Web Specs & Presets (Span 5) */}
        <Link href="/new?mode=prompt" className="lg:col-span-5 block group">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 hover:border-zinc-400 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between h-full">
            {/* Top info */}
            <div className="relative z-10 space-y-2 mb-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
                Master Web Prompts
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                Architectural specs engineered for Claude Code, Lovable, Cursor, and ChatGPT.
              </p>
            </div>

            {/* Visual Graphic Image */}
            <div className="relative my-2">
              <div className="rounded-2xl border border-zinc-200/90 overflow-hidden shadow-sm bg-zinc-950">
                <img
                  src="/designstyle.png"
                  alt="Prompt architecture with 21 multi-agent presets"
                  className="w-full h-auto object-cover rounded-2xl scale-[1.04] transform transition-transform duration-300 group-hover:scale-[1.06]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Bottom action link */}
            <div className="mt-4 pt-2 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:text-indigo-600 transition-colors">
              <span>Generate Master Spec</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}

function HeroCard() {
  const router = useRouter();

  const handleGoToChat = () => {
    const chatElement = document.getElementById("ai-chat-studio");
    if (chatElement) {
      chatElement.scrollIntoView({ behavior: "smooth", block: "start" });
      const textarea = chatElement.querySelector("textarea");
      if (textarea) {
        setTimeout(() => textarea.focus(), 300);
      }
    } else {
      router.push("/");
      setTimeout(() => {
        const el = document.getElementById("ai-chat-studio");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        el?.querySelector("textarea")?.focus();
      }, 200);
    }
  };

  return (
    <div className="relative z-30 rounded-2xl border border-zinc-200 bg-white p-8 sm:p-12 shadow-xs text-center">
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
        <h1 className="text-[32px] sm:text-[46px] font-extrabold tracking-tight leading-tight text-zinc-900 mb-4">
          Generate production-ready websites in seconds.
        </h1>
        <p className="text-[14px] sm:text-[15px] text-zinc-600 leading-relaxed mb-6 max-w-lg">
          The AI Website Studio — generate, edit, and launch production-ready websites in seconds.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="gradient"
            icon={<Sparkles className="w-3.5 h-3.5" />}
            onClick={handleGoToChat}
          >
            Start with AI Chat
          </Button>
          <Link href="/templates">
            <Button variant="ghost" icon={<BookOpen className="w-3.5 h-3.5" />}>
              Templates
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

type Platform = "windows" | "mac" | "ios" | "android";

function DownloadSection() {
  const [platform, setPlatform] = useState<Platform | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [installed, setInstalled] = useState(false);
  const [iosGuide, setIosGuide] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (/android/.test(ua)) setPlatform("android");
    else if (/iphone|ipad|ipod/.test(ua)) setPlatform("ios");
    else if (/win/.test(ua)) setPlatform("windows");
    else setPlatform("mac");

    if (window.matchMedia("(display-mode: standalone)").matches) setInstalled(true);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setInstalled(true);
      setDeferredPrompt(null);
    } else if (platform === "ios") {
      setIosGuide(true);
    } else {
      import("react-hot-toast").then(({ default: toast }) =>
        toast("Open this page in Chrome or Edge and click the install icon in the address bar ⬇", {
          duration: 5000,
        }),
      );
    }
  };

  if (installed) return null;

  const isMobile = platform === "ios" || platform === "android";
  const isDesktop = platform === "windows" || platform === "mac";

  const RELEASE_BASE =
    "https://github.com/mytychfranek5-ui/promptforge-desktop/releases/latest/download";
  const desktopButtons = [
    {
      os: "macOS" as const,
      icon: <Apple className="w-3.5 h-3.5" />,
      accent: "group-hover:text-[#12294d] group-hover:border-white/20",
      href: `${RELEASE_BASE}/PromptForge.AI-1.0.0-universal.dmg`,
    },
    {
      os: "Windows" as const,
      icon: <Monitor className="w-3.5 h-3.5" />,
      accent: "group-hover:text-[#12294d] group-hover:border-white/20",
      href: `${RELEASE_BASE}/PromptForge.AI.Setup.1.0.0.exe`,
    },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.25,
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        }}
        className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Download className="w-3.5 h-3.5 text-[#3f5f8e]" />
              <span className="text-[11.5px] font-semibold text-[#3f5f8e] uppercase tracking-[0.07em]">
                Download the app
              </span>
            </div>
            <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#12294d] mb-1">
              Promptive AI — everywhere
            </h2>
            <p className="text-[12.5px] text-[#3f5f8e] max-w-sm">
              {isMobile
                ? "Install the app on your phone — works like a native app, no browser needed."
                : "Install on your computer as a standalone app — same experience, no browser."}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
            {/* Desktop: macOS + Windows */}
            {(isDesktop || !platform) &&
              desktopButtons.map(({ os, icon, accent, href }) => (
                <a
                  key={os}
                  href={href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 transition-all group ${accent}`}
                >
                  <span
                    className={`text-[#3f5f8e] transition-colors ${accent.replace("group-hover:border-", "group-hover:")} text-[#3f5f8e]`}
                  >
                    {icon}
                  </span>
                  <div className="text-left">
                    <div className="text-[9px] text-[#6b87ae] uppercase tracking-widest">
                      Download for
                    </div>
                    <div className="text-[12px] font-semibold text-[#12294d]">{os}</div>
                  </div>
                </a>
              ))}

            {/* Mobile: single button */}
            {(isMobile || !platform) && (
              <button
                onClick={handleInstall}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/4 hover:bg-white/7 hover:border-blue-500/30 transition-all group"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#3f5f8e] group-hover:text-blue-400 transition-colors" />
                <div className="text-left">
                  <div className="text-[9px] text-[#6b87ae] uppercase tracking-widest">
                    {platform === "ios" ? "Add to" : "Install for"}
                  </div>
                  <div className="text-[12px] font-semibold text-[#12294d]">
                    {platform === "ios"
                      ? "Home Screen"
                      : platform === "android"
                        ? "Android"
                        : "Mobile"}
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* iOS install guide modal */}
      <AnimatePresence>
        {iosGuide && (
          <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIosGuide(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{
                duration: 0.2,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
              className="relative w-full max-w-sm z-10 rounded-2xl border border-white/10 bg-[#eef5ff]/98 backdrop-blur-xl overflow-hidden shadow-2xl"
            >
              <div className="h-px w-full bg-white/12" />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Smartphone className="w-4 h-4 text-[#3f5f8e]" />
                  <span className="text-[13px] font-bold text-[#12294d]">Add to Home Screen</span>
                </div>
                <ol className="space-y-3 text-[13px] text-[#12294d]">
                  {[
                    "Open this page in Safari (not Chrome).",
                    "Tap the Share icon (⬆) at the bottom of the screen.",
                    'Scroll down and tap "Add to Home Screen".',
                    'Tap "Add" — the app will appear like a native app.',
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-white/8 border border-white/15 text-[#3f5f8e] text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <button
                  onClick={() => setIosGuide(false)}
                  className="mt-5 w-full py-2.5 rounded-xl bg-white/6 hover:bg-white/10 text-[13px] font-medium text-[#12294d] transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
