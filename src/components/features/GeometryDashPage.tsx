"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  Copy,
  Check,
  ArrowRight,
  RotateCcw,
  Download,
  FileDown,
  Upload,
  ChevronDown,
  X,
  HelpCircle,
  PackageOpen,
  Cpu,
  Eraser,
  TrendingDown,
  SlidersHorizontal,
} from "lucide-react";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { GDCubeMark } from "@/components/ui/BrandLogos";
import { INITIAL_GD_FORM, type GDFormData } from "@/lib/geometry-dash-generator";
import { parseGmd, buildGmdStripped, buildGmdNerfed, type ParsedLevel } from "@/lib/gd-level-file";

const INTENSITIES = ["Slight", "Moderate", "Large"];

const STRIP_STEPS = [{ icon: Upload, title: "Upload the level", desc: "The .gmd to strip bare" }];
const NERF_STEPS = [
  { icon: Upload, title: "Upload the level", desc: "The .gmd to make easier" },
  { icon: SlidersHorizontal, title: "How much easier", desc: "Nerf intensity + notes" },
];

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div>
        <label className="text-[12.5px] font-semibold text-white/70">{label}</label>
        {hint && <span className="ml-2 text-[11px] text-white/30">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const inputClass =
  "w-full bg-[linear-gradient(160deg,#f3f9ff,#e9f3ff)] border border-violet-300/15 rounded-2xl px-4 py-3 text-[13px] text-white/90 placeholder:text-white/30 focus:outline-none focus:border-cyan-300/50 focus:shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),0_0_0_4px_rgba(34,211,238,0.18)] shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),inset_0_-1px_0_rgba(255,255,255,0.04)] transition-all resize-none";

export function GeometryDashPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<GDFormData>(INITIAL_GD_FORM);
  const [generated, setGenerated] = useState("");
  const [generating, setGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [direction, setDirection] = useState(1);
  const [showTutorial, setShowTutorial] = useState(false);
  const [dlState, setDlState] = useState<"idle" | "working" | "done" | "error">("idle");
  const [dlInfo, setDlInfo] = useState("");
  const [parsed, setParsed] = useState<ParsedLevel | null>(null);
  const [parseError, setParseError] = useState("");
  const [parsing, setParsing] = useState(false);
  const [aiModel, setAiModel] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof GDFormData>(key: K, value: GDFormData[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const steps = form.mode === "nerf" ? NERF_STEPS : STRIP_STEPS;
  const next = () => {
    setDirection(1);
    if (step < steps.length - 1) setStep((s) => s + 1);
  };
  const back = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };
  const chooseMode = (mode: "strip" | "nerf") => {
    setForm((f) => ({ ...f, mode }));
    setStep(0);
    setDirection(1);
  };
  const backToModes = () => {
    setForm((f) => ({ ...f, mode: "" }));
    setStep(0);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setParseError("");
    setParsing(true);
    try {
      const p = await parseGmd(await file.text());
      setParsed(p);
      setForm((f) => ({
        ...f,
        levelName: f.levelName || `${p.name} (${f.mode === "nerf" ? "nerf" : "layout"})`,
      }));
    } catch (err) {
      setParsed(null);
      setParseError(err instanceof Error ? err.message : "Could not read that file.");
    } finally {
      setParsing(false);
    }
  };
  const clearFile = () => {
    setParsed(null);
    setParseError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const canGenerate =
    form.mode === "nerf" ? Boolean(parsed && form.intensity.trim()) : Boolean(parsed);

  const handleGenerate = async () => {
    if (!canGenerate) return;
    setGenerating(true);
    setAiModel("");
    setGenerated("");

    // Nerf gets optional AI notes; strip is a pure file op (no AI needed).
    if (form.mode === "nerf") {
      const payload = {
        mode: form.mode,
        levelName: form.levelName,
        songName: "",
        songArtist: "",
        bpm: "",
        difficulty: "",
        buffDirection: "",
        intensity: form.intensity,
        gameplayStyles: [] as string[],
        inspirationLevel: "",
        inspirationWhy: form.inspirationWhy,
        description: "",
        specialRequests: "",
        length: "",
        uploaded: parsed
          ? {
              name: parsed.name,
              objectCount: parsed.objectCount,
              lengthBlocks: Math.round(parsed.lengthUnits / 30),
              colors: parsed.colors.slice(0, 10),
            }
          : null,
      };
      const apiBase =
        typeof window !== "undefined" && window.location.hostname.endsWith("promptive.pl")
          ? "https://promptforge-ai-nu.vercel.app"
          : "";
      try {
        const res = await fetch(`${apiBase}/api/geometry-dash/generate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.plan) {
          setGenerated(data.plan);
          setAiModel(data.model || "");
        }
      } catch {
        /* notes are optional */
      }
    }

    setGenerating(false);
    setSubmitted(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const handleDownloadMd = () => {
    const blob = new Blob([generated], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(form.levelName || "gd-level").replace(/\s+/g, "-").toLowerCase()}-notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const download = (gmd: string, filename: string) => {
    const blob = new Blob([gmd], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  const handleDownloadGmd = async () => {
    if (!parsed) return;
    setDlState("working");
    try {
      if (form.mode === "nerf") {
        const { gmd, filename, removed, totalHazards } = await buildGmdNerfed(
          parsed,
          form.levelName || `${parsed.name} (nerf)`,
          form.intensity,
        );
        download(gmd, filename);
        setDlInfo(`removed ${removed} of ${totalHazards} hazards`);
      } else {
        const { gmd, filename, removedTriggers } = await buildGmdStripped(
          parsed,
          form.levelName || `${parsed.name} (layout)`,
        );
        download(gmd, filename);
        setDlInfo(`colors reset · ${removedTriggers} effect triggers removed`);
      }
      setDlState("done");
    } catch {
      setDlState("error");
    }
  };

  const reset = () => {
    setGenerated("");
    setStep(0);
    setForm(INITIAL_GD_FORM);
    setSubmitted(false);
    setDlState("idle");
    setDlInfo("");
    setParsed(null);
    setParseError("");
    setAiModel("");
  };

  // ── steps ─────────────────────────────────────────────────────────────────
  const renderUploadBox = (tone: "cyan" | "emerald") =>
    !parsed ? (
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".gmd,.gmd2,.txt,application/xml"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "w-full flex flex-col items-center justify-center gap-2 py-7 rounded-xl border-2 border-dashed transition-all",
            tone === "cyan"
              ? "border-cyan-400/30 bg-cyan-400/5 hover:bg-cyan-400/10 hover:border-cyan-400/50"
              : "border-emerald-400/30 bg-emerald-400/5 hover:bg-emerald-400/10 hover:border-emerald-400/50",
          )}
        >
          <Upload
            className={cn("w-6 h-6", tone === "cyan" ? "text-cyan-300" : "text-emerald-300")}
          />
          <span className="text-[13px] font-semibold text-white">
            {parsing ? "Reading level…" : "Upload a .gmd level"}
          </span>
          <span className="text-[11px] text-white/40">
            Exported from GD with GDShare — see the tutorial above
          </span>
        </button>
        {parseError && (
          <div className="mt-2 p-2.5 rounded-lg border border-red-500/25 bg-red-500/8 text-[11.5px] text-red-300">
            {parseError}
          </div>
        )}
      </div>
    ) : (
      <div
        className={cn(
          "rounded-xl border p-4",
          tone === "cyan"
            ? "border-cyan-500/25 bg-cyan-500/8"
            : "border-emerald-500/25 bg-emerald-500/8",
        )}
      >
        <div className="flex items-start gap-3">
          <PackageOpen
            className={cn(
              "w-5 h-5 mt-0.5 flex-shrink-0",
              tone === "cyan" ? "text-cyan-300" : "text-emerald-300",
            )}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-bold text-white truncate">{parsed.name}</div>
            <div className="text-[11.5px] text-white/50 mt-0.5">
              {parsed.objectCount.toLocaleString()} objects · ~{Math.round(parsed.lengthUnits / 30)}{" "}
              blocks{parsed.hasSong ? " · music saved" : ""}
            </div>
            <div
              className={cn(
                "text-[11px] mt-2",
                tone === "cyan" ? "text-cyan-300/80" : "text-emerald-300/80",
              )}
            >
              Read successfully
            </div>
          </div>
          <button onClick={clearFile} className="text-white/30 hover:text-white/70 flex-shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );

  const stripSteps = [
    <div key={0} className="space-y-5">
      <div className="p-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 text-[12px] text-cyan-200/80">
        Upload a level and get it back as a <strong>bare layout</strong>: colours reset to the
        default blue background &amp; plain white blocks, every effect trigger (colour changes,
        pulses, movement) removed. Gameplay geometry and music stay exactly as they were.
      </div>
      {renderUploadBox("cyan")}
      <Field label="New name" hint="optional">
        <input
          className={inputClass}
          placeholder={parsed ? `${parsed.name} (layout)` : "e.g. My Level (layout)"}
          value={form.levelName}
          onChange={(e) => set("levelName", e.target.value)}
        />
      </Field>
    </div>,
  ];

  const nerfSteps = [
    <div key={0} className="space-y-5">
      <div className="p-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 text-[12px] text-emerald-200/80">
        Upload a level and we remove a share of its spikes/saws. Removing hazards{" "}
        <strong>can only make a level easier</strong> — never impossible, never falls out of the
        map. Deco, geometry &amp; music stay intact.
      </div>
      {renderUploadBox("emerald")}
      <Field label="New name" hint="optional">
        <input
          className={inputClass}
          placeholder={parsed ? `${parsed.name} (nerf)` : "e.g. Level (nerf)"}
          value={form.levelName}
          onChange={(e) => set("levelName", e.target.value)}
        />
      </Field>
    </div>,
    <div key={1} className="space-y-5">
      <Field label="How much easier" hint="required — share of hazards to remove">
        <div className="flex gap-2">
          {INTENSITIES.map((it) => (
            <button
              key={it}
              type="button"
              onClick={() => set("intensity", it)}
              className={cn(
                "flex-1 px-3 py-2.5 rounded-xl border text-[12px] font-medium transition-all",
                form.intensity === it
                  ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                  : "border-white/10 bg-white/3 text-white/45 hover:border-white/25",
              )}
            >
              {it}
              <span className="block text-[10px] text-white/35 mt-0.5">
                {it === "Large" ? "~50%" : it === "Moderate" ? "~33%" : "~18%"}
              </span>
            </button>
          ))}
        </div>
      </Field>
      <Field label="Notes for the AI plan" hint="optional — which parts feel too hard?">
        <textarea
          className={inputClass}
          rows={4}
          placeholder="e.g. The wave in the middle is impossible for me, and the last cube spam. Keep the intro."
          value={form.inspirationWhy}
          onChange={(e) => set("inspirationWhy", e.target.value)}
        />
      </Field>
    </div>,
  ];

  const activeSteps = form.mode === "nerf" ? nerfSteps : stripSteps;
  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <h1 className="sr-only">Geometry Dash Level Blueprint Generator</h1>
      <Header
        title={
          <span className="flex items-center gap-1.5">
            <GDCubeMark size={16} /> Geometry Dash Tools
          </span>
        }
        subtitle="Tools"
        actions={
          <span className="px-2 py-1 rounded-full text-[10px] font-bold border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            FREE
          </span>
        }
      />

      <div className="flex-1 overflow-y-auto">
        {!submitted ? (
          <div className="max-w-2xl mx-auto px-4 py-6">
            {/* Banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden border border-white/10 mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(255,42,212,0.08))",
              }}
            >
              <div className="px-5 py-4 flex items-center gap-4">
                <div
                  className="flex-shrink-0 rounded-xl overflow-hidden"
                  style={{ boxShadow: "0 0 20px rgba(0,229,255,0.25)" }}
                >
                  <GDCubeMark size={44} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white">Geodly Tools</div>
                  <div className="text-[11.5px] text-white/40">
                    Strip a level to a bare layout, or nerf one you find too hard — both from an
                    uploaded .gmd
                  </div>
                </div>
              </div>
            </motion.div>

            {/* GDShare tutorial */}
            <div className="rounded-2xl border border-white/10 bg-white/2 mb-6 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowTutorial((v) => !v)}
                className="w-full flex items-center gap-2.5 px-4 py-3 text-left hover:bg-white/3 transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                <span className="text-[13px] font-semibold text-white flex-1">
                  How to download &amp; import level files (GDShare)
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-white/40 transition-transform",
                    showTutorial && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {showTutorial && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 text-[12px] text-white/60 space-y-3">
                      <div>
                        <div className="font-bold text-white/80 mb-1">
                          1. Install Geode (mod loader)
                        </div>
                        Get <strong className="text-white/80">Geode</strong> from{" "}
                        <span className="text-cyan-300">geode-sdk.org</span> and run the installer
                        for your platform.
                      </div>
                      <div>
                        <div className="font-bold text-white/80 mb-1">2. Install GDShare</div>
                        In-game Geode menu → search{" "}
                        <strong className="text-white/80">GDShare</strong> → Install → restart.
                      </div>
                      <div>
                        <div className="font-bold text-white/80 mb-1">
                          3. Export a level → upload here
                        </div>
                        GDShare adds an <strong className="text-white/80">Export</strong> button in
                        the editor. Export the level, upload the .gmd here, download the result,
                        then <strong className="text-white/80">Import</strong> it back.
                      </div>
                      <div className="p-2.5 rounded-lg border border-amber-500/20 bg-amber-500/8 text-[11.5px] text-amber-300/90">
                        Editing someone&apos;s level locally is fine — but don&apos;t re-upload it
                        as your own. Credit the creator.
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {form.mode === "" ? (
              <div className="space-y-3">
                <div className="text-[12px] text-white/40 mb-1">What do you want to do?</div>
                <button
                  onClick={() => chooseMode("strip")}
                  className="w-full text-left flex items-start gap-4 p-4 rounded-2xl border border-cyan-400/25 bg-cyan-400/5 hover:bg-cyan-400/10 hover:border-cyan-400/45 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-black border border-cyan-400/30 flex items-center justify-center flex-shrink-0">
                    <Eraser className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-white">Strip to a bare layout</div>
                    <div className="text-[12px] text-white/45 mt-0.5">
                      Upload a level → get it back with no decoration: default blue background,
                      plain blocks, effects removed. Gameplay &amp; music kept.
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/30 ml-auto flex-shrink-0 mt-1" />
                </button>
                <button
                  onClick={() => chooseMode("nerf")}
                  className="w-full text-left flex items-start gap-4 p-4 rounded-2xl border border-emerald-400/25 bg-emerald-400/5 hover:bg-emerald-400/10 hover:border-emerald-400/45 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-black border border-emerald-400/30 flex items-center justify-center flex-shrink-0">
                    <TrendingDown className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-white">
                      Nerf a level (make it easier)
                    </div>
                    <div className="text-[12px] text-white/45 mt-0.5">
                      Upload a .gmd and remove a share of its hazards. Safe by design — deco, music
                      &amp; layout stay; it just gets easier.
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/30 ml-auto flex-shrink-0 mt-1" />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={backToModes}
                  className="flex items-center gap-1.5 text-[11.5px] text-white/40 hover:text-white/70 mb-4 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />{" "}
                  {form.mode === "nerf" ? "Nerf mode" : "Strip mode"} — change
                </button>

                {steps.length > 1 && (
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] text-white/35">
                        Step {step + 1} of {steps.length} — {steps[step].title}
                      </span>
                      <span className="text-[11px] text-white/25">{steps[step].desc}</span>
                    </div>
                    <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, #00E5FF, #FF2AD4)" }}
                        animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden">
                  <div className="px-5 pt-5 pb-1 border-b border-white/5">
                    <div className="flex items-center gap-2">
                      <ClayIcon icon={steps[step].icon} tone="blue" size="sm" />
                      <span className="text-[15px] font-bold text-white tracking-[-0.02em]">
                        {steps[step].title}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 relative overflow-hidden" style={{ minHeight: 240 }}>
                    <AnimatePresence custom={direction} mode="wait">
                      <motion.div
                        key={step}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        {activeSteps[step]}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="px-5 pb-5 flex items-center gap-3">
                    <Button
                      variant="secondary"
                      size="md"
                      icon={<ChevronLeft className="w-4 h-4" />}
                      disabled={step === 0}
                      onClick={back}
                    >
                      Back
                    </Button>
                    <div className="flex-1" />
                    {step < steps.length - 1 ? (
                      <Button
                        variant="gradient"
                        size="md"
                        iconRight={<ChevronRight className="w-4 h-4" />}
                        onClick={next}
                        disabled={step === 0 && !parsed}
                        className="!bg-gradient-to-r !from-cyan-500 !to-fuchsia-500"
                      >
                        Next
                      </Button>
                    ) : (
                      <Button
                        size="md"
                        loading={generating}
                        disabled={!canGenerate}
                        onClick={handleGenerate}
                        className="bg-black hover:bg-white/8 text-white border border-cyan-400/30 font-semibold"
                        icon={<Cpu className="w-4 h-4" />}
                      >
                        {generating ? "Working…" : form.mode === "nerf" ? "Nerf it" : "Strip it"}
                      </Button>
                    )}
                  </div>
                </div>

                {!canGenerate && step === steps.length - 1 && (
                  <div className="mt-4 p-3 rounded-xl border border-amber-500/20 bg-amber-500/8 text-[12px] text-amber-300 text-center">
                    {form.mode === "nerf"
                      ? "Upload a level and pick an intensity."
                      : "Upload a level to continue."}
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6" ref={resultRef}>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="flex-shrink-0 rounded-xl overflow-hidden"
                  style={{ boxShadow: "0 0 15px rgba(0,229,255,0.2)" }}
                >
                  <GDCubeMark size={40} />
                </div>
                <div>
                  <div className="text-[16px] font-bold text-white">
                    {form.levelName || parsed?.name || "Level"} —{" "}
                    {form.mode === "nerf" ? "Nerfed" : "Stripped"}
                  </div>
                  <div className="text-[12px] text-white/35">
                    {aiModel ? (
                      <span className="flex items-center gap-1 text-cyan-300/80">
                        <Cpu className="w-3 h-3" /> notes by {aiModel}
                      </span>
                    ) : (
                      "ready to import"
                    )}
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  {generated && (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Download className="w-3.5 h-3.5" />}
                      onClick={handleDownloadMd}
                    >
                      .md
                    </Button>
                  )}
                  {generated && (
                    <Button
                      variant={copied ? "secondary" : "gradient"}
                      size="sm"
                      icon={
                        copied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={handleCopy}
                      className={
                        copied
                          ? "border-emerald-500/30 text-emerald-300"
                          : "!bg-gradient-to-r !from-cyan-500 !to-fuchsia-500"
                      }
                    >
                      {copied ? "Copied!" : "Copy"}
                    </Button>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-400/25 bg-cyan-400/5 p-4 mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <FileDown className="w-4 h-4 text-cyan-300" />
                  <span className="text-[13px] font-bold text-white">
                    {form.mode === "nerf" ? "Nerfed level (.gmd)" : "Bare layout (.gmd)"}
                  </span>
                </div>
                <p className="text-[12px] text-white/55 mb-3">
                  {form.mode === "nerf" ? (
                    <>
                      A copy of <strong className="text-white/80">{parsed?.name}</strong> with a
                      share of its spikes/saws removed — easier, nothing moved, so it can&apos;t
                      break. Deco &amp; music preserved.
                    </>
                  ) : (
                    <>
                      <strong className="text-white/80">{parsed?.name}</strong> stripped to a bare
                      layout — default blue background, plain blocks, all effect triggers removed.
                      Same gameplay &amp; music. Import with GDShare.
                    </>
                  )}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                  <Button
                    size="md"
                    loading={dlState === "working"}
                    onClick={handleDownloadGmd}
                    icon={<FileDown className="w-4 h-4" />}
                    className="!bg-gradient-to-r !from-cyan-500 !to-fuchsia-500 text-white font-semibold"
                  >
                    {dlState === "working"
                      ? "Building…"
                      : form.mode === "nerf"
                        ? "Download nerfed .gmd"
                        : "Download bare layout .gmd"}
                  </Button>
                  {dlState === "done" && (
                    <span className="text-[12px] text-emerald-300 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Saved — {dlInfo}
                    </span>
                  )}
                  {dlState === "error" && (
                    <span className="text-[12px] text-red-300">
                      Compression failed — try Chrome/Edge/Firefox.
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-white/30 mt-3">
                  I can&apos;t test it in-game, so import it and tell me if anything looks off.
                </p>
              </div>

              {generated && (
                <div className="rounded-2xl border border-white/8 bg-[#e9f3ff] overflow-hidden mb-5">
                  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <span className="text-[11px] text-white/25 ml-1">nerf-notes.md</span>
                  </div>
                  <pre className="p-5 text-[12px] text-white/65 leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono max-h-[50vh] overflow-y-auto">
                    {generated}
                  </pre>
                </div>
              )}

              <Button
                variant="secondary"
                size="md"
                icon={<RotateCcw className="w-3.5 h-3.5" />}
                onClick={reset}
              >
                Start over
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
