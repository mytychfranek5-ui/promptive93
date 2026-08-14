"use client";

import { Menu } from "lucide-react";
import type { DesignStyle } from "@/lib/types";

// 1:1 mockups of the six style cards on /new — matches the reference image
// (screenshot supplied by the user). Every text label, colour and layout
// element is picked to match what's shown in the reference, not a generic
// approximation.

interface Props {
  style: DesignStyle;
}

export function DesignStylePreview({ style }: Props) {
  switch (style) {
    case "claymorphism":
      return <ClaymorphismPreview />;
    case "glassmorphism":
      return <GlassmorphismPreview />;
    case "minimalism":
      return <MinimalismPreview />;
    case "spatial-ui":
      return <SpatialUIPreview />;
    case "brutalism":
      return <BrutalismPreview />;
    case "bento-ui":
      return <BentoUIPreview />;
  }
}

/* ─── Claymorphism ─────────────────────────────────────────────────── */
function ClaymorphismPreview() {
  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: "#f4eefc" }}>
      <div className="absolute inset-5 flex flex-col">
        {/* Nav row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: "linear-gradient(145deg,#c9b5ff,#9a72ff)" }}
            />
            <span className="text-[11px] font-semibold text-[#3a2d5c]">morph</span>
          </div>
          <div
            className="w-6 h-5 rounded-md flex flex-col items-center justify-center gap-[2px]"
            style={{
              background: "linear-gradient(145deg,#ffffff,#ece1ff)",
              boxShadow:
                "2px 2px 5px rgba(139,108,255,0.22), -1px -1px 3px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.95)",
            }}
          >
            <div className="w-2.5 h-[1.5px] bg-[#3a2d5c] rounded-full" />
            <div className="w-2.5 h-[1.5px] bg-[#3a2d5c] rounded-full" />
          </div>
        </div>

        {/* Two-column: text card + image card */}
        <div className="flex gap-3 flex-1">
          {/* Text card */}
          <div className="flex-1 flex flex-col justify-between">
            <div
              className="text-[15px] font-bold text-[#2a1c56] leading-[1.1]"
              style={{ letterSpacing: "-0.01em" }}
            >
              Build
              <br />
              beautiful
              <br />
              interfaces
            </div>
            <div
              className="inline-block w-fit px-3.5 py-1.5 rounded-2xl text-[10px] font-semibold text-white mt-2"
              style={{
                background: "linear-gradient(145deg,#b299ff,#7f5bff)",
                boxShadow:
                  "3px 3px 8px rgba(76,29,149,0.32), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 4px rgba(76,29,149,0.32)",
              }}
            >
              Get started
            </div>
          </div>

          {/* Image card with mountain shape */}
          <div
            className="w-24 rounded-2xl flex items-end justify-center overflow-hidden relative"
            style={{
              background: "linear-gradient(145deg,#faf5ff,#ebdfff)",
              boxShadow:
                "6px 6px 14px rgba(139,108,255,0.20), -3px -3px 10px rgba(255,255,255,0.95), inset 0 2px 0 rgba(255,255,255,0.95)",
            }}
          >
            {/* Mountain silhouette */}
            <svg viewBox="0 0 60 40" className="absolute bottom-3 w-4/5" preserveAspectRatio="none">
              <path d="M0 40 L15 18 L28 30 L40 10 L52 25 L60 20 L60 40 Z" fill="url(#mgrad)" />
              <defs>
                <linearGradient id="mgrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#c9b5ff" />
                  <stop offset="1" stopColor="#a889ff" />
                </linearGradient>
              </defs>
            </svg>
            <div
              className="absolute top-2 right-2 w-3 h-3 rounded-full"
              style={{
                background: "linear-gradient(145deg,#e6d9ff,#c9b5ff)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            />
          </div>
        </div>

        {/* Bottom slider */}
        <div
          className="rounded-2xl h-6 relative overflow-hidden flex items-center px-1 mt-3"
          style={{
            background: "linear-gradient(145deg,#e9d9ff,#d6c0ff)",
            boxShadow:
              "inset 3px 3px 6px rgba(139,108,255,0.20), inset -2px -2px 4px rgba(255,255,255,0.7)",
          }}
        >
          <div
            className="absolute left-1.5 w-4 h-4 rounded-full"
            style={{
              background: "linear-gradient(145deg,#ffffff,#e8dfff)",
              boxShadow: "2px 2px 5px rgba(76,29,149,0.32), inset 0 1px 0 rgba(255,255,255,0.95)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* ─── Glassmorphism ───────────────────────────────────────────────── */
function GlassmorphismPreview() {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg,#4a7dfa 0%,#7a5efa 42%,#a862e0 74%,#e169b8 100%)",
      }}
    >
      <div className="absolute inset-5 flex flex-col">
        {/* Nav */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full border-2 border-white/80" />
            <span className="text-[11px] font-semibold text-white">lucid</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[8.5px] font-medium text-white/90">Product</span>
            <span className="text-[8.5px] font-medium text-white/90">Pricing</span>
            <span className="text-[8.5px] font-medium text-white/90">About</span>
            <div
              className="px-2.5 py-1 rounded-full text-[8.5px] font-semibold text-white"
              style={{
                background: "rgba(255,255,255,0.20)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.35)",
              }}
            >
              Sign in
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex gap-3 flex-1 items-stretch">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div
                className="text-[15px] font-bold text-white leading-[1.05]"
                style={{ letterSpacing: "-0.01em" }}
              >
                Clarity
                <br />
                through
                <br />
                transparency
              </div>
              <div className="text-[8.5px] text-white/85 mt-2">
                Modern solutions for
                <br />
                modern teams.
              </div>
            </div>
            <div
              className="mt-2 inline-block w-fit px-3 py-1 rounded-full text-[9px] font-semibold text-white"
              style={{
                background: "rgba(255,255,255,0.24)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.40)",
              }}
            >
              Get started
            </div>
          </div>

          {/* Chart card */}
          <div
            className="w-24 rounded-2xl p-2 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.18)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.32)",
              boxShadow: "0 10px 28px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
          >
            <div className="flex justify-end">
              <span className="text-[7.5px] font-bold text-white bg-white/25 px-1.5 py-0.5 rounded-full">
                ↑ 24.5%
              </span>
            </div>
            <svg viewBox="0 0 70 24" className="w-full h-6 mt-1">
              <path
                d="M0 18 Q10 15 15 10 T30 13 T45 6 T70 4"
                fill="none"
                stroke="white"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.95"
              />
              <path
                d="M0 18 Q10 15 15 10 T30 13 T45 6 T70 4 L70 24 L0 24 Z"
                fill="rgba(255,255,255,0.18)"
              />
            </svg>
            <div className="flex justify-between mt-1.5 text-white text-[7.5px]">
              <div>
                <div className="opacity-75">Users</div>
                <div className="font-bold text-[8.5px]">8,432</div>
              </div>
              <div className="text-right">
                <div className="opacity-75">Revenue</div>
                <div className="font-bold text-[8.5px]">$128K</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Minimalism ──────────────────────────────────────────────────── */
function MinimalismPreview() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-white">
      <div className="absolute inset-5 flex flex-col">
        {/* Nav */}
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-[11px] font-semibold text-black"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: "0.01em" }}
          >
            Noiré
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[8.5px] text-black">Work</span>
            <span className="text-[8.5px] text-black">About</span>
            <span className="text-[8.5px] text-black">Contact</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex gap-3 flex-1 items-center">
          <div className="flex-1">
            <div
              className="text-[15px] font-medium text-black leading-[1.15]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                letterSpacing: "-0.015em",
              }}
            >
              Simplicity
              <br />
              is the ultimate
              <br />
              sophistication.
            </div>
            <div className="mt-3 text-[8.5px] text-neutral-500 leading-relaxed">
              We create meaningful
              <br />
              experiences.
            </div>
            <div className="mt-3 text-[8.5px] text-black font-medium flex items-center gap-1.5">
              Explore work <span>→</span>
            </div>
          </div>

          {/* Vase illustration */}
          <div className="w-16 h-20 bg-[#f5f4f0] flex items-end justify-center relative overflow-hidden">
            {/* Stem lines */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-end justify-center h-8">
              <div className="w-[0.5px] h-6 bg-neutral-500 origin-bottom -rotate-6" />
              <div className="w-[0.5px] h-8 bg-neutral-500 origin-bottom mx-[1px]" />
              <div className="w-[0.5px] h-5 bg-neutral-500 origin-bottom rotate-6" />
            </div>
            {/* Leaves */}
            <div
              className="absolute w-1.5 h-1.5 rounded-full bg-neutral-400"
              style={{ bottom: 42, left: 24 }}
            />
            <div
              className="absolute w-1 h-1.5 rounded-full bg-neutral-400"
              style={{ bottom: 46, left: 30 }}
            />
            <div
              className="absolute w-1.5 h-1 rounded-full bg-neutral-400"
              style={{ bottom: 50, left: 26 }}
            />
            {/* Vase */}
            <div
              className="relative w-4 h-6 bg-white rounded-t-md"
              style={{
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
                boxShadow: "inset 0 -3px 0 rgba(0,0,0,0.04)",
              }}
            />
            {/* Ground */}
            <div className="absolute bottom-2 left-2 right-2 h-[0.5px] bg-neutral-300" />
          </div>
        </div>

        {/* Bottom dot */}
        <div className="mt-3">
          <div className="w-4 h-4 rounded-full" style={{ border: "1px solid rgba(0,0,0,0.65)" }} />
        </div>
      </div>
    </div>
  );
}

/* ─── Spatial UI (visionOS) ───────────────────────────────────────── */
function SpatialUIPreview() {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 20% 15%, #6b7d80 0%, #3a4a4f 50%, #202a2e 100%)",
      }}
    >
      <div className="absolute inset-4 flex flex-col">
        {/* Nav */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-medium text-white/95">VisionOS</span>
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[7px] font-bold text-white/80"
            style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.30)",
            }}
          >
            👤
          </div>
        </div>

        <div className="flex gap-2 flex-1 items-stretch">
          {/* Sidebar */}
          <div
            className="w-7 rounded-2xl flex flex-col items-center pt-2 gap-2"
            style={{
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28)",
            }}
          >
            {["🏠", "📊", "👥", "📈"].map((e, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-md flex items-center justify-center text-[7px]"
                style={{
                  background: i === 0 ? "rgba(255,255,255,0.20)" : "transparent",
                  border: i === 0 ? "1px solid rgba(255,255,255,0.30)" : "none",
                }}
              >
                {e}
              </div>
            ))}
          </div>

          {/* Projects card */}
          <div
            className="flex-1 rounded-2xl p-2.5 flex flex-col justify-between"
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.38), 0 8px 24px rgba(0,0,0,0.35)",
            }}
          >
            <div className="text-[8px] text-white/85 font-medium">Projects</div>
            <div className="text-[22px] font-semibold text-white leading-none">12</div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <div className="text-[7.5px] text-white/80">Active</div>
            </div>
          </div>

          {/* Progress card */}
          <div
            className="w-16 rounded-2xl p-2 flex flex-col items-center justify-between"
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.38)",
            }}
          >
            <div className="text-[7.5px] text-white/85">Progress</div>
            <div className="relative w-9 h-9 flex items-center justify-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeDasharray="73 100"
                  strokeLinecap="round"
                  pathLength="100"
                />
              </svg>
              <span className="text-[8.5px] font-semibold text-white">78%</span>
            </div>
            <div />
          </div>

          {/* Team card */}
          <div
            className="w-16 rounded-2xl p-2 flex flex-col justify-between"
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.38)",
            }}
          >
            <div className="text-[7.5px] text-white/85">Team</div>
            <div className="flex items-end">
              <div className="flex -space-x-1.5">
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-pink-300 to-pink-500 border-[1.5px] border-white/40" />
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-300 to-blue-500 border-[1.5px] border-white/40" />
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-500 border-[1.5px] border-white/40" />
              </div>
              <div className="w-4 h-4 rounded-full bg-white/25 border-[1.5px] border-white/40 flex items-center justify-center text-[6.5px] font-bold text-white ml-1">
                +3
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Neo Brutalism ───────────────────────────────────────────────── */
function BrutalismPreview() {
  return (
    <div className="w-full h-full relative overflow-hidden" style={{ background: "#fbe94a" }}>
      <div className="absolute inset-3 flex flex-col">
        {/* Nav */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black text-black tracking-tighter">
            BOLD<sup className="text-[6px]">™</sup>
          </span>
          <div className="flex items-center gap-1.5">
            <span className="text-[7.5px] font-extrabold text-black">WORK</span>
            <span className="text-[7.5px] font-extrabold text-black">SERVICES</span>
            <span className="text-[7.5px] font-extrabold text-black">ABOUT</span>
            <span
              className="text-[7.5px] font-black text-white px-2 py-1"
              style={{ background: "#000" }}
            >
              CONTACT
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex gap-2 flex-1 items-stretch">
          <div
            className="flex-1 flex items-center text-black leading-[0.9]"
            style={{
              fontFamily: "'Archivo Black', system-ui, sans-serif",
              fontWeight: 900,
              fontSize: 32,
              letterSpacing: "-0.07em",
            }}
          >
            <div>
              MAKE
              <br />
              IT BOLD.
            </div>
          </div>
          <div className="w-20 flex flex-col justify-center gap-2">
            <div className="text-[7.5px] font-bold text-black leading-tight">
              We build digital experiences that don't blend in.
            </div>
            <div
              className="text-[8px] font-black text-white px-2 py-1.5 w-fit flex items-center gap-1"
              style={{ background: "#000" }}
            >
              LET'S TALK <span>→</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-2 flex items-center justify-between">
          <div
            className="px-2.5 py-1 text-[7.5px] font-extrabold text-white flex items-center justify-between gap-3"
            style={{ background: "#7a58ff" }}
          >
            <span>LATEST WORK</span>
            <span>→</span>
          </div>
          <div className="text-[7.5px] font-bold text-black flex items-center gap-2">
            <span>01 / 05</span>
            <span className="flex gap-1">
              <span>←</span>
              <span>→</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Bento UI ────────────────────────────────────────────────────── */
function BentoUIPreview() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-white">
      <div className="absolute inset-3 flex flex-col">
        {/* Nav */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
            <span className="text-[10px] font-bold text-neutral-900">Flow</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[7.5px] font-medium text-neutral-700">Dashboard</span>
            <span className="text-[7.5px] font-medium text-neutral-400">Analytics</span>
            <span className="text-[7.5px] font-medium text-neutral-400">Team</span>
            <span className="text-[7.5px] font-semibold text-white bg-violet-500 px-1.5 py-0.5 rounded-md">
              + New
            </span>
          </div>
        </div>

        {/* Bento grid 3×2 — matches reference (Revenue, Users, Activity / Tasks, AI Summary, Storage) */}
        <div className="grid grid-cols-3 grid-rows-2 gap-1.5 flex-1">
          {/* Revenue */}
          <div className="rounded-xl bg-neutral-50 p-1.5 flex flex-col">
            <div className="text-[6.5px] text-neutral-500">Total revenue</div>
            <div className="text-[12px] font-bold text-neutral-900 leading-tight">$24,680</div>
            <div className="text-[5.5px] text-emerald-600 mt-0.5">↑ 18.2% from last month</div>
            <svg viewBox="0 0 60 12" className="w-full h-3 mt-auto">
              <path
                d="M0 10 L10 8 L20 9 L30 5 L40 6 L50 3 L60 2"
                fill="none"
                stroke="#7c3aed"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Users */}
          <div className="rounded-xl bg-neutral-50 p-1.5 flex flex-col">
            <div className="text-[6.5px] text-neutral-500">Users</div>
            <div className="text-[12px] font-bold text-neutral-900 leading-tight">8,920</div>
            <div className="mt-auto flex items-end gap-[2px] h-3.5">
              {[3, 4.5, 3.5, 5.5, 4, 6, 5, 7].map((h, i) => (
                <div
                  key={i}
                  className="w-1 rounded-sm"
                  style={{
                    height: `${h * 2}px`,
                    background: i >= 5 ? "#8b5cf6" : "#c4b5fd",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-xl bg-neutral-50 p-1.5">
            <div className="text-[7px] font-semibold text-neutral-800 mb-1">Activity</div>
            <div className="space-y-0.5">
              {[
                { c: "bg-pink-400", n: "Sofia", a: "created a report", t: "2m ago" },
                { c: "bg-blue-400", n: "Liam", a: "uploaded a file", t: "10m ago" },
                { c: "bg-emerald-400", n: "Emma", a: "shared a link", t: "1h ago" },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-1">
                  <div className={`w-2 h-2 rounded-full mt-[1px] flex-shrink-0 ${a.c}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[5.5px] text-neutral-800 leading-tight">
                      <span className="font-semibold">{a.n}</span>{" "}
                      <span className="text-neutral-500">{a.a}</span>
                    </div>
                    <div className="text-[5px] text-neutral-400">{a.t}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="rounded-xl bg-neutral-50 p-1.5 flex items-start justify-between">
            <div>
              <div className="text-[6.5px] text-neutral-500">Tasks</div>
              <div className="text-[12px] font-bold text-neutral-900 leading-tight">23</div>
              <div className="text-[6px] text-neutral-500">in progress</div>
            </div>
            <div className="w-3.5 h-3.5 rounded-full border border-neutral-300 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
            </div>
          </div>

          {/* AI Summary (violet) */}
          <div className="rounded-xl p-1.5" style={{ background: "#a78bfa" }}>
            <div className="flex items-center justify-between mb-0.5">
              <div className="text-[6.5px] text-white/95 font-semibold">AI Summary</div>
              <span className="text-[7px]">✨</span>
            </div>
            <div className="text-[6px] text-white leading-tight">
              Your team is performing above average.
            </div>
          </div>

          {/* Storage */}
          <div className="rounded-xl bg-neutral-50 p-1.5 flex flex-col justify-between">
            <div className="text-[6.5px] text-neutral-500">Storage</div>
            <div className="text-[12px] font-bold text-neutral-900 leading-tight">64%</div>
            <div className="h-1 rounded-full bg-neutral-200 overflow-hidden">
              <div className="h-full bg-violet-500" style={{ width: "64%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
