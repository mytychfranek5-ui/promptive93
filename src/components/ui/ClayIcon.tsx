"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  xs: { box: 26, icon: 13, radius: 9 },
  sm: { box: 32, icon: 16, radius: 11 },
  md: { box: 40, icon: 19, radius: 14 },
  lg: { box: 52, icon: 24, radius: 18 },
  xl: { box: 68, icon: 31, radius: 24 },
} as const;

export type ClayIconSize = keyof typeof SIZES;
export type ClayIconTone = "blue" | "lilac" | "mint" | "peach" | "rose" | "lemon" | "plain";

const TONES: Record<ClayIconTone, { bg: string; fg: string; ring: string }> = {
  blue: {
    bg: "linear-gradient(150deg,#e8f2ff 0%,#cfe4ff 55%,#b6d5fb 100%)",
    fg: "#2563eb",
    ring: "rgba(80,133,205,0.22)",
  },
  lilac: {
    bg: "linear-gradient(150deg,#f1edff 0%,#ded4ff 55%,#cdc0fb 100%)",
    fg: "#6d5bd0",
    ring: "rgba(122,104,205,0.22)",
  },
  mint: {
    bg: "linear-gradient(150deg,#e6fbf3 0%,#c9f2e2 55%,#b0e9d3 100%)",
    fg: "#199a75",
    ring: "rgba(60,160,130,0.22)",
  },
  peach: {
    bg: "linear-gradient(150deg,#fff1e8 0%,#ffdcc6 55%,#ffcbb0 100%)",
    fg: "#d1723f",
    ring: "rgba(200,120,80,0.22)",
  },
  rose: {
    bg: "linear-gradient(150deg,#fff0f5 0%,#ffd7e5 55%,#ffc4d7 100%)",
    fg: "#d1497c",
    ring: "rgba(200,80,130,0.22)",
  },
  lemon: {
    bg: "linear-gradient(150deg,#fff8e6 0%,#ffeec2 55%,#ffe3a4 100%)",
    fg: "#b8801c",
    ring: "rgba(190,150,60,0.22)",
  },
  plain: {
    bg: "linear-gradient(150deg,#ffffff 0%,#f4f9ff 55%,#e9f2fd 100%)",
    fg: "#2f5382",
    ring: "rgba(90,130,180,0.18)",
  },
};

interface ClayIconProps {
  icon: LucideIcon;
  size?: ClayIconSize;
  tone?: ClayIconTone;
  className?: string;
}

/** Puffy clay tile that holds a line icon — the claymorphic stand-in for emoji. */
export function ClayIcon({ icon: Icon, size = "md", tone = "blue", className }: ClayIconProps) {
  const s = SIZES[size];
  const t = TONES[tone];
  return (
    <span
      className={cn("inline-flex items-center justify-center flex-shrink-0", className)}
      style={{
        width: s.box,
        height: s.box,
        borderRadius: s.radius,
        background: t.bg,
        boxShadow: `0 10px 20px -10px ${t.ring}, inset 0 2px 0 rgba(255,255,255,0.95), inset 0 -6px 12px ${t.ring}`,
      }}
    >
      <Icon size={s.icon} strokeWidth={2.1} style={{ color: t.fg }} />
    </span>
  );
}

export default ClayIcon;
