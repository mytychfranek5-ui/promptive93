import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "violet" | "green" | "amber" | "red" | "blue" | "outline";
  dot?: boolean;
}

export function Badge({ variant = "default", dot, className, children, ...props }: BadgeProps) {
  const variants = {
    default:
      "bg-white text-[rgba(20,41,76,0.7)] border-white shadow-[0_6px_12px_-8px_rgba(52,102,180,0.5),inset_0_2px_0_rgba(255,255,255,0.9)]",
    violet:
      "bg-[#e6efff] text-[#1d4ed8] border-white shadow-[0_6px_12px_-8px_rgba(37,99,235,0.5),inset_0_2px_0_rgba(255,255,255,0.9)]",
    green:
      "bg-[#ddf6ec] text-[#047857] border-white shadow-[0_6px_12px_-8px_rgba(4,120,87,0.45),inset_0_2px_0_rgba(255,255,255,0.9)]",
    amber:
      "bg-[#fdefd6] text-[#b45309] border-white shadow-[0_6px_12px_-8px_rgba(180,83,9,0.45),inset_0_2px_0_rgba(255,255,255,0.9)]",
    red: "bg-[#ffe3e9] text-[#be123c] border-white shadow-[0_6px_12px_-8px_rgba(190,18,60,0.45),inset_0_2px_0_rgba(255,255,255,0.9)]",
    blue: "bg-[#e0f0ff] text-[#0369a1] border-white shadow-[0_6px_12px_-8px_rgba(3,105,161,0.45),inset_0_2px_0_rgba(255,255,255,0.9)]",
    outline: "bg-white/60 text-[rgba(20,41,76,0.65)] border-[rgba(126,166,220,0.4)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11.5px] font-semibold border",
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />}
      {children}
    </span>
  );
}
