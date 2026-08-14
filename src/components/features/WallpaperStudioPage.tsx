"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Shuffle,
  Palette as PaletteIcon,
  Monitor,
  Smartphone,
  Square as SquareIcon,
  Tablet,
  Wand2,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useForgeBrief } from "@/lib/forge-brief";
import { useAuthStore } from "@/lib/store/authStore";
import { Lock } from "lucide-react";

type Palette = { name: string; base: string; blobs: string[]; theme: "dark" | "light" };
type Aspect = { name: string; icon: React.ReactNode; w: number; h: number };
type ResPreset = { name: string; scale: number };

// ── Curated palettes — hand-picked to always look premium ──────────────────
const PALETTES: Palette[] = [
  {
    name: "Aurora",
    base: "#04061a",
    blobs: ["#2563eb", "#22d3ee", "#ec4899", "#3b82f6", "#06b6d4"],
    theme: "dark",
  },
  {
    name: "Sunset",
    base: "#1a0a0a",
    blobs: ["#f97316", "#ec4899", "#eab308", "#f43f5e", "#fbbf24"],
    theme: "dark",
  },
  {
    name: "Deep Ocean",
    base: "#020617",
    blobs: ["#0ea5e9", "#06b6d4", "#0891b2", "#3b82f6", "#14b8a6"],
    theme: "dark",
  },
  {
    name: "Peach Bloom",
    base: "#fdf4f0",
    blobs: ["#fca5a5", "#fb923c", "#f9a8d4", "#fda4af", "#fed7aa"],
    theme: "light",
  },
  {
    name: "Neon Cyber",
    base: "#050014",
    blobs: ["#6366f1", "#ec4899", "#22d3ee", "#facc15", "#3b82f6"],
    theme: "dark",
  },
  {
    name: "Zen Beige",
    base: "#faf5ec",
    blobs: ["#d6d3d1", "#e7e5e4", "#fed7aa", "#d4d4d8", "#f5deb3"],
    theme: "light",
  },
  {
    name: "Forest",
    base: "#020e08",
    blobs: ["#059669", "#10b981", "#84cc16", "#22c55e", "#14b8a6"],
    theme: "dark",
  },
  {
    name: "Grape",
    base: "#0a0016",
    blobs: ["#9333ea", "#c026d3", "#2563eb", "#6366f1", "#e879f9"],
    theme: "dark",
  },
  {
    name: "Nordic Ice",
    base: "#f0f4f8",
    blobs: ["#93c5fd", "#a5b4fc", "#cbd5e1", "#e0e7ff", "#bae6fd"],
    theme: "light",
  },
  {
    name: "Terminal",
    base: "#000000",
    blobs: ["#22c55e", "#84cc16", "#14b8a6", "#059669", "#4ade80"],
    theme: "dark",
  },
  {
    name: "Vaporwave",
    base: "#1a0033",
    blobs: ["#ec4899", "#818cf8", "#22d3ee", "#f9a8d4", "#a5f3fc"],
    theme: "dark",
  },
  {
    name: "Molten Gold",
    base: "#0a0500",
    blobs: ["#fbbf24", "#f59e0b", "#f97316", "#ea580c", "#facc15"],
    theme: "dark",
  },
];

// Starting values for the custom-palette picker (Pro/Max feature).
const CUSTOM_DEFAULT: Palette = {
  name: "Custom",
  base: "#eef5ff",
  blobs: ["#6366f1", "#ec4899", "#22d3ee", "#f97316", "#34d399"],
  theme: "dark",
};

const ASPECTS: Aspect[] = [
  { name: "Desktop 16:9", icon: <Monitor className="w-3.5 h-3.5" />, w: 16, h: 9 },
  { name: "Ultrawide 21:9", icon: <Monitor className="w-3.5 h-3.5" />, w: 21, h: 9 },
  { name: "Phone 9:19.5", icon: <Smartphone className="w-3.5 h-3.5" />, w: 9, h: 19.5 },
  { name: "Tablet 4:3", icon: <Tablet className="w-3.5 h-3.5" />, w: 4, h: 3 },
  { name: "Square 1:1", icon: <SquareIcon className="w-3.5 h-3.5" />, w: 1, h: 1 },
];

// scale multiplies the base 720p short-side to get final pixel dimensions
const RESOLUTIONS: ResPreset[] = [
  { name: "HD", scale: 1 }, // ~720p short
  { name: "2K", scale: 2 }, // 1440p short
  { name: "4K", scale: 3 }, // 2160p short
  { name: "5K", scale: 4 }, // ~2880p short
];

// Seeded PRNG — mulberry32 (deterministic, well-distributed).
function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Draw an aurora-mesh wallpaper into a canvas.
function drawWallpaper(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: Palette,
  seed: number,
  opts: { grain: number; blobs: number; vibrance: number; vignette: boolean },
) {
  const rng = makeRng(seed);
  ctx.clearRect(0, 0, w, h);

  // Layer 1 — base fill
  ctx.fillStyle = palette.base;
  ctx.fillRect(0, 0, w, h);

  // Layer 2 — big soft blobs. Blur for atmosphere, screen-composite for
  // colour blooms (dark base) or multiply for light base.
  ctx.save();
  const blurPx = Math.max(w, h) * 0.14;
  ctx.filter = `blur(${blurPx}px)`;
  ctx.globalCompositeOperation = palette.theme === "dark" ? "lighter" : "multiply";
  const alpha = 0.55 + (opts.vibrance / 100) * 0.4;
  ctx.globalAlpha = alpha;

  for (let i = 0; i < opts.blobs; i++) {
    const cx = rng() * w;
    const cy = rng() * h;
    const radius = (0.3 + rng() * 0.35) * Math.max(w, h);
    const color = palette.blobs[Math.floor(rng() * palette.blobs.length)];
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Layer 3 — soft vignette for depth (skip on light themes)
  if (opts.vignette && palette.theme === "dark") {
    const g = ctx.createRadialGradient(
      w / 2,
      h / 2,
      Math.max(w, h) * 0.35,
      w / 2,
      h / 2,
      Math.max(w, h) * 0.75,
    );
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,0.55)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Layer 4 — film grain. Cheap per-pixel noise applied via ImageData;
  // amount scales with opts.grain. Uses a stable RNG so the grain is
  // reproducible with the seed.
  if (opts.grain > 0) {
    const grainRng = makeRng(seed ^ 0x9e3779b1);
    const strength = (opts.grain / 100) * 42;
    // Draw grain to a small canvas and stamp — MUCH faster than pixel loop
    // over the full resolution for 4K/5K exports.
    const gsize = Math.max(96, Math.floor(Math.min(w, h) / 8));
    const g = document.createElement("canvas");
    g.width = gsize;
    g.height = gsize;
    const gctx = g.getContext("2d")!;
    const gd = gctx.createImageData(gsize, gsize);
    for (let i = 0; i < gd.data.length; i += 4) {
      const n = (grainRng() - 0.5) * strength * 2;
      gd.data[i] = 128 + n;
      gd.data[i + 1] = 128 + n;
      gd.data[i + 2] = 128 + n;
      gd.data[i + 3] = Math.min(255, strength * 3);
    }
    gctx.putImageData(gd, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    const pattern = ctx.createPattern(g, "repeat");
    if (pattern) {
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }
}

// Compute final pixel dimensions for a given aspect + resolution preset.
function pixelDims(a: Aspect, r: ResPreset): { w: number; h: number } {
  const shortSideBase = 720;
  const short = shortSideBase * r.scale;
  const isPortrait = a.h > a.w;
  if (isPortrait) return { w: short, h: Math.round(short * (a.h / a.w)) };
  return { w: Math.round(short * (a.w / a.h)), h: short };
}

export function WallpaperStudioPage() {
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [useCustom, setUseCustom] = useState(false);
  const [customPalette, setCustomPalette] = useState<Palette>(CUSTOM_DEFAULT);
  const [aspectIdx, setAspectIdx] = useState(0);
  const [resIdx, setResIdx] = useState(1); // default 2K

  const { currentUser, openPlanGate } = useAuthStore();
  const plan = currentUser?.plan ?? "free";
  const canCustom = plan === "pro" || plan === "max";

  // Pre-fill from Forge chat brief.
  useForgeBrief<{ paletteName?: string; aspect?: string; resolution?: string }>(
    "wallpaper",
    (payload) => {
      if (payload.paletteName) {
        const idx = PALETTES.findIndex(
          (p) => p.name.toLowerCase() === payload.paletteName!.toLowerCase(),
        );
        if (idx >= 0) setPaletteIdx(idx);
      }
      if (payload.aspect) {
        const idx = ASPECTS.findIndex(
          (a) => a.name.toLowerCase() === payload.aspect!.toLowerCase(),
        );
        if (idx >= 0) setAspectIdx(idx);
      }
      if (payload.resolution) {
        const idx = RESOLUTIONS.findIndex(
          (r) => r.name.toLowerCase() === payload.resolution!.toLowerCase(),
        );
        if (idx >= 0) setResIdx(idx);
      }
    },
  );
  const [seed, setSeed] = useState(42);
  const [grain, setGrain] = useState(24);
  const [vibrance, setVibrance] = useState(70);
  const [blobs, setBlobs] = useState(6);
  const [vignette, setVignette] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const previewRef = useRef<HTMLCanvasElement>(null);
  const previewWrapRef = useRef<HTMLDivElement>(null);

  const palette = useCustom ? customPalette : PALETTES[paletteIdx];
  const aspect = ASPECTS[aspectIdx];
  const res = RESOLUTIONS[resIdx];
  const dims = pixelDims(aspect, res);

  const pickCustom = () => {
    if (!canCustom) {
      openPlanGate();
      return;
    }
    setUseCustom(true);
  };
  const pickPreset = (i: number) => {
    setUseCustom(false);
    setPaletteIdx(i);
  };
  const updateCustomBlob = (i: number, hex: string) => {
    setCustomPalette((p) => ({ ...p, blobs: p.blobs.map((c, j) => (j === i ? hex : c)) }));
  };
  const detectTheme = (hex: string): "dark" | "light" => {
    const h = hex.replace("#", "");
    if (h.length !== 6) return "dark";
    const r = parseInt(h.slice(0, 2), 16),
      g = parseInt(h.slice(2, 4), 16),
      b = parseInt(h.slice(4, 6), 16);
    const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luma > 0.55 ? "light" : "dark";
  };

  // Live preview — always render at a small size for speed. The download
  // button re-renders at full resolution.
  const renderPreview = useCallback(() => {
    const c = previewRef.current;
    const wrap = previewWrapRef.current;
    if (!c || !wrap) return;
    const wrapW = wrap.clientWidth;
    const wrapH = wrap.clientHeight;
    // Fit the aspect inside the wrap, keep pixel size modest for perf.
    const aspectRatio = aspect.w / aspect.h;
    let pw = wrapW;
    let ph = wrapW / aspectRatio;
    if (ph > wrapH) {
      ph = wrapH;
      pw = wrapH * aspectRatio;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(pw * dpr);
    c.height = Math.round(ph * dpr);
    c.style.width = `${pw}px`;
    c.style.height = `${ph}px`;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    drawWallpaper(ctx, c.width, c.height, palette, seed, { grain, blobs, vibrance, vignette });
  }, [palette, seed, grain, blobs, vibrance, vignette, aspect]);

  useEffect(() => {
    renderPreview();
    const onResize = () => renderPreview();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderPreview]);

  const handleShuffle = () => setSeed(Math.floor(Math.random() * 0xffffffff));

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Render fresh at full resolution.
      const c = document.createElement("canvas");
      c.width = dims.w;
      c.height = dims.h;
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("no canvas ctx");
      drawWallpaper(ctx, c.width, c.height, palette, seed, { grain, blobs, vibrance, vignette });
      await new Promise<void>((resolve, reject) => {
        c.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("blob failed"));
              return;
            }
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `wallpaper-${palette.name.toLowerCase().replace(/\s+/g, "-")}-${dims.w}x${dims.h}-${seed}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 4000);
            resolve();
          },
          "image/png",
          0.95,
        );
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <h1 className="sr-only">Wallpaper Studio — Aurora & Gradient Wallpapers</h1>
      <div className="relative z-[100] flex-shrink-0">
        <Header
          title={
            <span className="flex items-center gap-1.5">
              <Wand2 className="w-4 h-4" style={{ color: "#818cf8" }} /> Wallpaper Studio
            </span>
          }
          subtitle="Aurora"
          actions={
            <span className="px-2 py-1 rounded-full text-[10px] font-bold border border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-300">
              FREE
            </span>
          }
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6">
          {/* PREVIEW */}
          <div className="flex flex-col gap-4 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl"
            >
              <div
                ref={previewWrapRef}
                className="relative w-full flex items-center justify-center bg-black/60 rounded-2xl overflow-hidden"
                style={{ minHeight: 320, maxHeight: 640, aspectRatio: `${aspect.w} / ${aspect.h}` }}
              >
                <canvas
                  ref={previewRef}
                  className="block rounded-xl shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
                />
                <div className="absolute top-2 right-2 flex items-center gap-1.5 text-[10.5px] font-mono text-white/70 bg-black/50 backdrop-blur px-2 py-1 rounded-md border border-white/10">
                  {dims.w} × {dims.h}
                </div>
              </div>
            </motion.div>

            {/* action row */}
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleShuffle}
                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-all font-semibold text-[13.5px] text-white/90"
              >
                <Shuffle className="w-4 h-4" /> Shuffle
              </button>
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="flex-1 min-w-[180px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-[14px] transition-all disabled:opacity-60 hover:brightness-110"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #ec4899)",
                  boxShadow: "0 8px 26px rgba(99,102,241,0.45)",
                }}
              >
                <Download className="w-4 h-4" />
                {downloading ? "Rendering…" : `Download ${res.name} PNG`}
              </button>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="flex flex-col gap-5">
            {/* palette grid */}
            <ControlBlock title="Palette" icon={<PaletteIcon className="w-3.5 h-3.5" />}>
              <div className="grid grid-cols-3 gap-2">
                {PALETTES.map((p, i) => (
                  <button
                    key={p.name}
                    onClick={() => pickPreset(i)}
                    className={
                      "group relative rounded-xl overflow-hidden aspect-[3/2] border-2 transition-all " +
                      (!useCustom && i === paletteIdx
                        ? "border-fuchsia-400 shadow-[0_0_0_2px_rgba(232,121,249,0.3)]"
                        : "border-white/8 hover:border-white/25")
                    }
                    style={{ background: p.base }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          `radial-gradient(circle at 25% 30%, ${p.blobs[0]}, transparent 50%), ` +
                          `radial-gradient(circle at 70% 25%, ${p.blobs[1]}, transparent 55%), ` +
                          `radial-gradient(circle at 55% 80%, ${p.blobs[2]}, transparent 55%)`,
                        opacity: 0.85,
                      }}
                    />
                    <span className="absolute bottom-1 left-1.5 right-1.5 text-[9.5px] font-bold text-white drop-shadow-md text-left leading-tight">
                      {p.name}
                    </span>
                  </button>
                ))}
                {/* Custom palette — Pro/Max feature */}
                <button
                  onClick={pickCustom}
                  className={
                    "group relative rounded-xl overflow-hidden aspect-[3/2] border-2 transition-all " +
                    (useCustom
                      ? "border-fuchsia-400 shadow-[0_0_0_2px_rgba(232,121,249,0.3)]"
                      : "border-white/8 hover:border-white/25")
                  }
                  style={{ background: customPalette.base }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        `radial-gradient(circle at 25% 30%, ${customPalette.blobs[0]}, transparent 50%), ` +
                        `radial-gradient(circle at 70% 25%, ${customPalette.blobs[1]}, transparent 55%), ` +
                        `radial-gradient(circle at 55% 80%, ${customPalette.blobs[2]}, transparent 55%)`,
                      opacity: 0.85,
                    }}
                  />
                  <span className="absolute bottom-1 left-1.5 right-1.5 text-[9.5px] font-black text-white drop-shadow-md text-left leading-tight">
                    Custom
                  </span>
                  <span
                    className="absolute top-1 right-1 flex items-center gap-0.5 text-[8px] font-black uppercase px-1.5 py-0.5 rounded-full backdrop-blur bg-black/40 text-white"
                    title={canCustom ? "Custom palette" : "Pro / Max only"}
                  >
                    {canCustom ? (
                      "PRO"
                    ) : (
                      <>
                        <Lock className="w-2 h-2" strokeWidth={3} /> PRO
                      </>
                    )}
                  </span>
                </button>
              </div>

              {/* Custom colour mixer — only when Custom is active */}
              {useCustom && (
                <div className="mt-3 pt-3 border-t border-white/8">
                  <div className="text-[10.5px] text-white/45 mb-2 font-medium">
                    Mix your own palette:
                  </div>
                  <div className="space-y-1.5">
                    <ColorRow
                      label="Base"
                      value={customPalette.base}
                      onChange={(v) =>
                        setCustomPalette((p) => ({ ...p, base: v, theme: detectTheme(v) }))
                      }
                    />
                    {customPalette.blobs.map((c, i) => (
                      <ColorRow
                        key={i}
                        label={`Bloom ${i + 1}`}
                        value={c}
                        onChange={(v) => updateCustomBlob(i, v)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </ControlBlock>

            {/* aspect */}
            <ControlBlock title="Aspect ratio">
              <div className="grid grid-cols-2 gap-1.5">
                {ASPECTS.map((a, i) => (
                  <button
                    key={a.name}
                    onClick={() => setAspectIdx(i)}
                    className={
                      "flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11.5px] font-medium border transition-all " +
                      (i === aspectIdx
                        ? "border-fuchsia-400/60 bg-fuchsia-500/10 text-fuchsia-200"
                        : "border-white/8 bg-white/[0.03] text-white/60 hover:text-white/85 hover:border-white/15")
                    }
                  >
                    {a.icon} {a.name}
                  </button>
                ))}
              </div>
            </ControlBlock>

            {/* resolution */}
            <ControlBlock title="Resolution">
              <div className="grid grid-cols-4 gap-1.5">
                {RESOLUTIONS.map((r, i) => (
                  <button
                    key={r.name}
                    onClick={() => setResIdx(i)}
                    className={
                      "px-2 py-2 rounded-lg text-[12px] font-bold border transition-all " +
                      (i === resIdx
                        ? "border-fuchsia-400/60 bg-fuchsia-500/10 text-fuchsia-200"
                        : "border-white/8 bg-white/[0.03] text-white/60 hover:text-white/85 hover:border-white/15")
                    }
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </ControlBlock>

            {/* seed */}
            <ControlBlock title={`Seed · ${seed}`}>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={seed}
                  onChange={(e) =>
                    setSeed(Math.max(0, Math.min(0xffffffff, Number(e.target.value) || 0)))
                  }
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[12.5px] text-white/90 outline-none focus:border-fuchsia-400/60"
                />
                <button
                  onClick={handleShuffle}
                  className="px-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white/70"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                </button>
              </div>
            </ControlBlock>

            {/* sliders */}
            <ControlBlock title="Feel">
              <Slider label="Grain" value={grain} onChange={setGrain} />
              <Slider label="Vibrance" value={vibrance} onChange={setVibrance} />
              <Slider label="Blobs" value={blobs} min={3} max={12} step={1} onChange={setBlobs} />
              <label className="flex items-center gap-2 text-[12px] text-white/60 mt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vignette}
                  onChange={(e) => setVignette(e.target.checked)}
                  className="w-3.5 h-3.5 accent-fuchsia-500"
                />
                Vignette
              </label>
            </ControlBlock>
          </div>
        </div>
      </div>
    </div>
  );
}

function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label className="w-14 flex-shrink-0 text-[11px] text-white/55">{label}</label>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-6 rounded cursor-pointer bg-transparent border border-white/10 flex-shrink-0"
        style={{ padding: 0 }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => {
          const v = e.target.value.trim();
          if (/^#([0-9a-fA-F]{6})$/.test(v)) onChange(v);
          else onChange(v);
        }}
        maxLength={7}
        className="flex-1 min-w-0 px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-white/85 font-mono outline-none focus:border-fuchsia-400/60"
      />
    </div>
  );
}

function ControlBlock({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
      <div className="flex items-center gap-1.5 mb-2.5 text-[10.5px] font-bold text-white/45 uppercase tracking-[0.09em]">
        {icon} {title}
      </div>
      {children}
    </div>
  );
}

function Slider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-2 last:mb-0">
      <div className="flex justify-between text-[11px] text-white/50 mb-1">
        <span>{label}</span>
        <span className="tabular-nums text-white/80 font-medium">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-fuchsia-500"
      />
    </div>
  );
}
