"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── Soft blurred colour orbs — drop into any relative container ───────── */
export function ClayOrbs({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <span
        className="absolute -top-24 -left-20 h-72 w-72 rounded-full blur-[70px] opacity-70 animate-clay-glow"
        style={{
          background: "radial-gradient(circle, rgba(147,197,253,0.55) 0%, transparent 70%)",
        }}
      />
      <span
        className="absolute -bottom-28 -right-16 h-80 w-80 rounded-full blur-[80px] opacity-60 animate-clay-glow"
        style={{
          background: "radial-gradient(circle, rgba(196,190,255,0.5) 0%, transparent 70%)",
          animationDelay: "1.4s",
        }}
      />
      <span
        className="absolute top-1/3 right-1/4 h-52 w-52 rounded-full blur-[60px] opacity-50 animate-clay-glow"
        style={{
          background: "radial-gradient(circle, rgba(224,236,255,0.7) 0%, transparent 70%)",
          animationDelay: "2.6s",
        }}
      />
    </div>
  );
}

/* ── Puffy clay pebbles + rings layered inside a section ──────────────── */
export function ClayPebbles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <span
        className="clay-blob animate-clay-float"
        style={{
          ["--blob" as string]: "#cfe3ff",
          width: 92,
          height: 92,
          top: "12%",
          left: "-26px",
        }}
      />
      <span
        className="clay-blob animate-clay-float-slow"
        style={{
          ["--blob" as string]: "#dcd6ff",
          width: 64,
          height: 64,
          bottom: "16%",
          right: "6%",
          animationDelay: "1.2s",
        }}
      />
      <span
        className="clay-blob animate-clay-float"
        style={{
          ["--blob" as string]: "#e3ecff",
          width: 44,
          height: 44,
          top: "62%",
          left: "10%",
          animationDelay: "2.1s",
        }}
      />
      <span
        className="absolute animate-clay-float-slow rounded-full opacity-45"
        style={{
          width: 120,
          height: 120,
          top: "-30px",
          right: "18%",
          border: "14px solid #e7efff",
          boxShadow: "0 24px 44px -26px rgba(46,94,170,0.5), inset 0 3px 0 rgba(255,255,255,0.9)",
        }}
      />
    </div>
  );
}

/* ── Layered clay illustration: stacked plates, orbit, sparks ─────────── */
export function ClayIllustration({ className, size = 260 }: { className?: string; size?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 260 260"
      width={size}
      height={size}
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <radialGradient id="cdWhite" cx="34%" cy="26%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#f2f8ff" />
          <stop offset="100%" stopColor="#dbe9fd" />
        </radialGradient>
        <radialGradient id="cdBlue" cx="34%" cy="26%">
          <stop offset="0%" stopColor="#a9ccff" />
          <stop offset="55%" stopColor="#6aa2f7" />
          <stop offset="100%" stopColor="#2f6fe0" />
        </radialGradient>
        <radialGradient id="cdLilac" cx="34%" cy="26%">
          <stop offset="0%" stopColor="#ded6ff" />
          <stop offset="60%" stopColor="#b9a9fb" />
          <stop offset="100%" stopColor="#8a76ee" />
        </radialGradient>
        <filter id="cdSoft" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#2e5eaa" floodOpacity="0.32" />
        </filter>
        <filter id="cdSoftSm" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#2e5eaa" floodOpacity="0.35" />
        </filter>
      </defs>

      <g filter="url(#cdSoft)">
        <ellipse cx="130" cy="176" rx="86" ry="26" fill="url(#cdWhite)" />
        <ellipse cx="130" cy="160" rx="72" ry="22" fill="url(#cdWhite)" />
        <ellipse cx="130" cy="146" rx="56" ry="17" fill="url(#cdBlue)" opacity="0.9" />
      </g>
      <g filter="url(#cdSoftSm)">
        <circle cx="130" cy="96" r="40" fill="url(#cdWhite)" />
        <circle cx="130" cy="96" r="26" fill="url(#cdBlue)" />
        <circle cx="121" cy="86" r="8" fill="#ffffff" opacity="0.75" />
      </g>
      <g opacity="0.6">
        <ellipse
          cx="130"
          cy="96"
          rx="76"
          ry="30"
          fill="none"
          stroke="#c9dcfb"
          strokeWidth="7"
          strokeLinecap="round"
          transform="rotate(-18 130 96)"
        />
      </g>
      <g filter="url(#cdSoftSm)">
        <circle cx="56" cy="72" r="14" fill="url(#cdLilac)" />
        <circle cx="206" cy="118" r="11" fill="url(#cdBlue)" />
        <rect
          x="182"
          y="46"
          width="34"
          height="34"
          rx="12"
          fill="url(#cdWhite)"
          transform="rotate(14 199 63)"
        />
        <rect
          x="40"
          y="132"
          width="30"
          height="30"
          rx="11"
          fill="url(#cdWhite)"
          transform="rotate(-12 55 147)"
        />
      </g>
    </svg>
  );
}

/* ── Floating clay widget: a tiny stat/label card that hovers in space ── */
export function ClayWidget({
  label,
  value,
  icon,
  className,
  style,
  delay = 0,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "clay hidden lg:flex items-center gap-3 px-4 py-3 animate-clay-float",
        className,
      )}
      style={style}
    >
      {icon && (
        <span
          className="flex h-9 w-9 items-center justify-center rounded-2xl"
          style={{
            background: "linear-gradient(150deg,#e8f2ff 0%,#cfe4ff 55%,#b6d5fb 100%)",
            boxShadow:
              "inset 0 2.5px 0 rgba(255,255,255,0.95), inset 0 -7px 12px rgba(80,133,205,0.28), 0 10px 18px -10px rgba(46,94,170,0.5)",
          }}
        >
          {icon}
        </span>
      )}
      <span className="text-left leading-tight">
        <span className="block text-[15px] font-black tracking-[-0.02em] tabular-nums">
          {value}
        </span>
        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.08em] opacity-60">
          {label}
        </span>
      </span>
    </motion.div>
  );
}
