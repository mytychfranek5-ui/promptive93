"use client";
import { useState, useEffect } from "react";
import { Link, useRouter } from "@/lib/nav";
import { usePathname } from "@/lib/nav";
import {
  LayoutDashboard,
  History,
  BookOpen,
  Layers,
  Settings,
  Star,
  FolderOpen,
  Library,
  Crown,
  Zap,
  Rocket,
  LogOut,
  LogIn,
  Tag,
  Wand2,
  Clapperboard,
  ChevronRight,
  Headphones,
  Plus,
  Trash2,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/lib/store";
import { useAuthStore, PLAN_NAMES, type Plan } from "@/lib/store/authStore";
import { useChatStore } from "@/lib/store/chatStore";
import beeLogo from "@/assets/images/bee_logo_1786551799702.jpg";

type NavItem = {
  icon: typeof LayoutDashboard;
  label: string;
  href: string;
  color: string;
  external?: boolean;
  roblox?: boolean;
  trackly?: boolean;
};

const MAIN_ITEMS: NavItem[] = [
  { icon: LayoutDashboard, label: "Promptive", href: "/", color: "#60a5fa" },
  {
    icon: Clapperboard,
    label: "Trackly Video",
    href: "https://trackly.promptive.pl",
    color: "#818cf8",
    trackly: true,
    external: true,
  },
  { icon: Wand2, label: "Prompts", href: "/custom", color: "#fb7185" },
];

const LIBRARY_SUB_ITEMS: NavItem[] = [
  { icon: BookOpen, label: "Templates", href: "/templates", color: "#f59e0b" },
  { icon: Library, label: "Prompt Library", href: "/library", color: "#38bdf8" },
  { icon: Layers, label: "Web Style Presets", href: "/presets", color: "#60a5fa" },
  { icon: Star, label: "Favorites", href: "/favorites", color: "#fbbf24" },
  { icon: FolderOpen, label: "Folders", href: "/folders", color: "#93c5fd" },
];

const SYSTEM_ITEMS: NavItem[] = [
  { icon: Tag, label: "Pricing", href: "/pricing", color: "#c4b5fd" },
  { icon: Settings, label: "Settings", href: "/settings", color: "#94a3b8" },
  { icon: Headphones, label: "Contact Sales", href: "/contact-sales", color: "#64748b" },
];

const PLAN_COLORS: Record<Plan, string> = {
  free: "text-zinc-600 bg-zinc-100 border border-zinc-200",
  pro: "text-zinc-900 bg-amber-200 font-bold border border-amber-300",
  max: "text-zinc-950 bg-amber-400 font-bold border border-amber-500",
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setSidebarOpen } = useUIStore();
  const { currentUser, guestAvatarUrl, logout, openAuth, getRemaining } = useAuthStore();
  const { sessions, activeSessionId, setActiveSessionId, deleteSession, newChat } = useChatStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isInsideLibrary = LIBRARY_SUB_ITEMS.some(
    (item) => pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)),
  );
  const [libraryOpen, setLibraryOpen] = useState(isInsideLibrary);

  useEffect(() => {
    if (isInsideLibrary) {
      setLibraryOpen(true);
    }
  }, [isInsideLibrary]);

  const plan = currentUser?.plan ?? "free";
  const planLabel = PLAN_NAMES[plan];
  const remaining = mounted ? getRemaining() : "—";
  const initial = currentUser?.name?.[0]?.toUpperCase() ?? "G";
  const PlanIcon = plan === "max" ? Crown : plan === "pro" ? Zap : Rocket;

  const handleNavClick = () => {
    if (window.innerWidth < 768) setSidebarOpen(false);
  };

  const handleSelectSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
    if (pathname !== "/") {
      router.push("/");
    }
    setTimeout(() => {
      const el = document.getElementById("ai-chat-studio");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    handleNavClick();
  };

  const handleStartNewChat = () => {
    newChat();
    if (pathname !== "/") {
      router.push("/");
    }
    setTimeout(() => {
      const el = document.getElementById("ai-chat-studio");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.querySelector("textarea")?.focus();
    }, 150);
    handleNavClick();
  };

  return (
    <div
      className="relative w-[220px] h-full flex flex-col overflow-hidden"
      style={{
        background: "var(--p-bg)",
        borderRight: "1px solid var(--p-border)",
      }}
    >
      {/* ── Logo ────────────────────────────────────────────────────────── */}
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="relative flex items-center gap-2.5 px-4 h-[60px] flex-shrink-0 w-full text-left hover:opacity-80 transition-opacity cursor-pointer group"
        title="Refresh page"
        style={{ borderBottom: "1px solid var(--p-border)" }}
      >
        <img
          src={beeLogo}
          alt="Promptive logo"
          className="w-8 h-8 object-contain rounded-full shadow-sm"
          referrerPolicy="no-referrer"
        />
        <span
          className="text-[15px] font-bold tracking-[-0.02em]"
          style={{ color: "var(--p-text-strong)" }}
        >
          Promptive
        </span>
        <span
          className="ml-auto text-[9.5px] font-bold px-2 py-0.5 rounded"
          style={{
            background: "var(--p-accent)",
            color: "var(--p-accent-fg)",
          }}
        >
          AI
        </span>
      </button>

      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <nav className="relative flex-1 overflow-y-auto py-2.5 px-2.5 space-y-3">
        {/* Main Section */}
        <div>
          <div className="px-2.5 mb-1.5 flex items-center justify-between">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--p-text-faint)" }}
            >
              Main
            </span>
          </div>
          <div className="space-y-0.5">
            {MAIN_ITEMS.map((item) => {
              const isExternal = item.external;
              const isActive =
                !isExternal &&
                (pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)));
              const Icon = item.icon;

              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const Wrapper: any = isExternal ? "a" : Link;
              const wrapperProps = isExternal
                ? { href: item.href, target: "_blank", rel: "noreferrer" }
                : { href: item.href };

              return (
                <Wrapper
                  key={item.href}
                  {...wrapperProps}
                  onClick={handleNavClick}
                  className="group relative flex items-center gap-2.5 pl-3 pr-2.5 py-[7px] rounded-md transition-colors"
                  style={{
                    color: isActive ? "var(--p-text-strong)" : "var(--p-text-muted)",
                    background: isActive ? "var(--p-bg-muted)" : "transparent",
                    fontWeight: isActive ? 600 : 500,
                  }}
                  onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                    if (!isActive) e.currentTarget.style.background = "var(--p-bg-subtle)";
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r"
                      style={{ background: "var(--p-accent)" }}
                    />
                  )}
                  <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={isActive ? 2 : 1.75} />
                  <span className="truncate flex items-center gap-1 text-[13px]">
                    {item.trackly ? "Trackly" : item.label}
                  </span>
                  {item.trackly && (
                    <span
                      className="ml-auto text-[8.5px] font-bold px-1.5 py-0.5 rounded"
                      style={{
                        background: "var(--p-accent)",
                        color: "var(--p-accent-fg)",
                      }}
                    >
                      NEW
                    </span>
                  )}
                </Wrapper>
              );
            })}
          </div>
        </div>

        {/* ── AI Chat History Section (ChatGPT style) ── */}
        <div className="-mt-1">
          <button
            type="button"
            onClick={handleStartNewChat}
            className="group relative flex items-center gap-2.5 pl-3 pr-2.5 py-[7px] mb-1.5 rounded-md transition-colors w-full text-left cursor-pointer"
            style={{
              color:
                pathname === "/" && !activeSessionId
                  ? "var(--p-text-strong)"
                  : "var(--p-text-muted)",
              background:
                pathname === "/" && !activeSessionId ? "var(--p-bg-muted)" : "transparent",
              fontWeight: pathname === "/" && !activeSessionId ? 600 : 500,
            }}
            onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
              if (!(pathname === "/" && !activeSessionId)) {
                e.currentTarget.style.background = "var(--p-bg-subtle)";
                e.currentTarget.style.color = "var(--p-text-strong)";
              }
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
              if (!(pathname === "/" && !activeSessionId)) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--p-text-muted)";
              }
            }}
          >
            {pathname === "/" && !activeSessionId && (
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r"
                style={{ background: "var(--p-accent)" }}
              />
            )}
            <Plus
              className="w-4 h-4 flex-shrink-0"
              strokeWidth={pathname === "/" && !activeSessionId ? 2 : 1.75}
            />
            <span className="truncate flex items-center gap-1 text-[13px]">New chat</span>
          </button>

          <div className="px-2.5 mb-1.5 flex items-center justify-between">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--p-text-faint)" }}
            >
              Recent Chats
            </span>
          </div>

          <div className="space-y-0.5 max-h-[102px] overflow-y-auto custom-scrollbar pr-1">
            {mounted && sessions.length > 0 ? (
              sessions.map((session) => {
                const isActive = pathname === "/" && activeSessionId === session.id;
                return (
                  <div
                    key={session.id}
                    className="group relative flex items-center gap-2 pl-3 pr-1.5 py-[6px] rounded-md transition-colors text-left cursor-pointer"
                    style={{
                      color: isActive ? "var(--p-text-strong)" : "var(--p-text-muted)",
                      background: isActive ? "var(--p-bg-muted)" : "transparent",
                      fontWeight: isActive ? 600 : 450,
                    }}
                    onClick={() => handleSelectSession(session.id)}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.background = "var(--p-bg-subtle)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r"
                        style={{ background: "var(--p-accent)" }}
                      />
                    )}
                    <span className="truncate flex-1 text-[12.5px]">{session.title}</span>

                    <button
                      type="button"
                      aria-label="Delete chat"
                      title="Delete chat"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSession(session.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-200 text-zinc-400 hover:text-red-500 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })
            ) : (
              <button
                type="button"
                onClick={handleStartNewChat}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-zinc-200 hover:border-zinc-300 text-left text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer group"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <span className="text-[11.5px] truncate">Start a new AI chat…</span>
              </button>
            )}
          </div>
        </div>

        {/* Library Section: Single collapsible button */}
        <div>
          <div className="px-2.5 mb-1.5">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--p-text-faint)" }}
            >
              Library
            </span>
          </div>
          <div className="space-y-0.5">
            <button
              type="button"
              onClick={() => setLibraryOpen((v) => !v)}
              className="group relative w-full flex items-center gap-2.5 pl-3 pr-2.5 py-[7px] rounded-md transition-colors text-left cursor-pointer"
              style={{
                color: isInsideLibrary ? "var(--p-text-strong)" : "var(--p-text-muted)",
                background: isInsideLibrary ? "var(--p-bg-muted)" : "transparent",
                fontWeight: isInsideLibrary ? 600 : 500,
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                if (!isInsideLibrary) e.currentTarget.style.background = "var(--p-bg-subtle)";
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                if (!isInsideLibrary) e.currentTarget.style.background = "transparent";
              }}
            >
              {isInsideLibrary && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r"
                  style={{ background: "var(--p-accent)" }}
                />
              )}
              <Library
                className="w-4 h-4 flex-shrink-0 text-amber-500"
                strokeWidth={isInsideLibrary ? 2 : 1.75}
              />
              <span className="truncate flex-1 text-[13px]">Library</span>
              <ChevronRight
                className={`w-3.5 h-3.5 transition-transform duration-200 text-zinc-400 ${
                  libraryOpen ? "rotate-90" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {libraryOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18, ease: "easeInOut" }}
                  className="overflow-hidden pl-3 border-l border-zinc-200/80 ml-4 my-1 space-y-0.5"
                >
                  {LIBRARY_SUB_ITEMS.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={handleNavClick}
                        className="group relative flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors text-left"
                        style={{
                          color: isActive ? "var(--p-text-strong)" : "var(--p-text-muted)",
                          background: isActive ? "var(--p-bg-muted)" : "transparent",
                          fontWeight: isActive ? 600 : 400,
                        }}
                        onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                          if (!isActive) e.currentTarget.style.background = "var(--p-bg-subtle)";
                        }}
                        onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                          if (!isActive) e.currentTarget.style.background = "transparent";
                        }}
                      >
                        <Icon
                          className="w-3.5 h-3.5 flex-shrink-0"
                          strokeWidth={isActive ? 2 : 1.5}
                        />
                        <span className="truncate text-[12.5px]">{item.label}</span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* System Section */}
        <div>
          <div className="px-2.5 mb-1.5">
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--p-text-faint)" }}
            >
              System
            </span>
          </div>
          <div className="space-y-0.5">
            {SYSTEM_ITEMS.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="group relative flex items-center gap-2.5 pl-3 pr-2.5 py-[7px] rounded-md transition-colors"
                  style={{
                    color: isActive ? "var(--p-text-strong)" : "var(--p-text-muted)",
                    background: isActive ? "var(--p-bg-muted)" : "transparent",
                    fontWeight: isActive ? 600 : 500,
                  }}
                  onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
                    if (!isActive) e.currentTarget.style.background = "var(--p-bg-subtle)";
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r"
                      style={{ background: "var(--p-accent)" }}
                    />
                  )}
                  <Icon className="w-4 h-4 flex-shrink-0" strokeWidth={isActive ? 2 : 1.75} />
                  <span className="truncate text-[13px]">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* ── Footer / User ───────────────────────────────────────────────── */}
      <div className="relative p-3 pt-2">
        {/* User Current Plan Box */}
        <Link
          href="/pricing"
          onClick={handleNavClick}
          className="group relative flex items-center gap-2 px-2.5 py-1.5 mb-2 rounded-lg bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all duration-150 w-full"
        >
          <div className="w-5 h-5 rounded-md bg-amber-400 text-zinc-950 flex items-center justify-center flex-shrink-0 font-bold border border-amber-500/40">
            <PlanIcon className="w-3 h-3 text-zinc-950" strokeWidth={2.2} />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="text-[11.5px] font-semibold text-zinc-900 truncate">
              Plan {planLabel}
            </div>
            <div className="text-[10px] text-zinc-500 truncate leading-tight">
              {remaining} remaining
            </div>
          </div>
          <span className="text-[9.5px] font-bold text-zinc-950 bg-amber-400 px-1.5 py-0.5 rounded border border-amber-500/40 flex-shrink-0">
            Upgrade
          </span>
        </Link>

        <div className="mx-1 mb-2 h-px bg-zinc-200" />
        {currentUser ? (
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-zinc-50 border border-zinc-200 cursor-default">
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full object-cover border border-zinc-300 flex-shrink-0"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-zinc-900 text-amber-300 font-bold text-[12px] flex items-center justify-center flex-shrink-0">
                {initial}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-semibold text-zinc-900 truncate">
                {currentUser.name}
              </div>
              <div
                className={`text-[10px] font-medium px-1.5 py-0 rounded inline-block ${PLAN_COLORS[plan]}`}
              >
                {planLabel}
              </div>
            </div>
            <button
              type="button"
              aria-label="Log out"
              onClick={logout}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-zinc-200 text-zinc-500 hover:text-red-600 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              openAuth("login");
              setSidebarOpen(false);
            }}
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-zinc-200 text-zinc-700 flex items-center justify-center text-[11px] font-bold flex-shrink-0">
              G
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-[12px] font-medium text-zinc-800">Guest</div>
              <div className="text-[11px] text-zinc-500">Sign in →</div>
            </div>
            <LogIn className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
