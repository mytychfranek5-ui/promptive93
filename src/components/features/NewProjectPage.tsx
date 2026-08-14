"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "@/lib/nav";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Wand2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Globe,
  Layers,
  Palette,
  Zap,
  ArrowRight,
  Check,
  RefreshCw,
  Settings2,
  Paintbrush,
  Link2,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Slider } from "@/components/ui/Slider";
import { ClaudeCodeBrand, LovableBrand } from "@/components/ui/BrandLogos";
import { GraphicsModal } from "@/components/ui/GraphicsModal";
import { getAllPresets, PRESET_CATEGORIES, getPreset } from "@/lib/presets";
import { useProjectStore, useHistoryStore, createProject, DEFAULT_SETTINGS } from "@/lib/store";
import { useAuthStore } from "@/lib/store/authStore";
import { runAllAgents, ALL_AGENTS } from "@/lib/agents";
import type { ProjectSettings, StylePreset, Framework, DesignStyle, UserImage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { compressImage } from "@/lib/image-upload";
import { useForgeBrief } from "@/lib/forge-brief";
import { notifyTaskComplete } from "@/lib/notifications";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";
import {
  Target,
  BarChart3,
  Sparkle,
  UtensilsCrossed,
  BedDouble,
  ShoppingCart,
  PenLine,
  Building2,
  Rocket,
  Stethoscope,
  Car,
  Shirt,
  Landmark,
  Gamepad2,
  Compass,
  Shapes,
  Circle,
  Boxes,
  Asterisk,
  LayoutGrid,
} from "lucide-react";

type Step = "describe" | "style" | "settings" | "generate";
type Mode = "new" | "redesign";

const STEPS = [
  { id: "describe" as Step, label: "Describe", icon: Wand2 },
  { id: "style" as Step, label: "Style", icon: Palette },
  { id: "settings" as Step, label: "Settings", icon: Settings2 },
  { id: "generate" as Step, label: "Generate", icon: Sparkles },
];

const REDESIGN_STEPS = [
  { id: "describe" as Step, label: "Current Site", icon: Paintbrush },
  { id: "style" as Step, label: "New Style", icon: Palette },
  { id: "generate" as Step, label: "Generate", icon: Sparkles },
];

const WEBSITE_TYPES = [
  { value: "landing", label: "Landing Page", icon: Target },
  { value: "saas", label: "SaaS", icon: BarChart3 },
  { value: "portfolio", label: "Portfolio", icon: Sparkle },
  { value: "restaurant", label: "Restaurant", icon: UtensilsCrossed },
  { value: "hotel", label: "Hotel", icon: BedDouble },
  { value: "agency", label: "Agency", icon: Palette },
  { value: "ecommerce", label: "E-Commerce", icon: ShoppingCart },
  { value: "blog", label: "Blog", icon: PenLine },
  { value: "corporate", label: "Corporate", icon: Building2 },
  { value: "startup", label: "Startup", icon: Rocket },
  { value: "medical", label: "Medical", icon: Stethoscope },
  { value: "automotive", label: "Automotive", icon: Car },
  { value: "fashion", label: "Fashion", icon: Shirt },
  { value: "architecture", label: "Architecture", icon: Landmark },
  { value: "gaming", label: "Gaming", icon: Gamepad2 },
  { value: "other", label: "Other", icon: Compass },
];

const FRAMEWORKS: { value: Framework; label: string; desc: string; recommended?: boolean }[] = [
  { value: "nextjs", label: "Next.js", desc: "Production-ready", recommended: true },
  { value: "react", label: "React + Vite", desc: "Client-side" },
  { value: "astro", label: "Astro", desc: "Content-first" },
  { value: "html", label: "HTML/CSS/JS", desc: "No framework" },
];

const AI_TARGETS: {
  value: "claude-code" | "lovable" | "google-ai-studio";
  label: string;
  desc: string;
}[] = [
  { value: "claude-code", label: "Claude Code", desc: "For Claude Code CLI / IDE" },
  { value: "lovable", label: "Lovable", desc: "For the Lovable editor" },
  { value: "google-ai-studio", label: "Google AI Studio", desc: "One runnable HTML file" },
];

const DESIGN_STYLES: {
  value: DesignStyle;
  label: string;
  tagline: string;
  icon: typeof Shapes;
  tone: "lilac" | "peach" | "blue" | "mint" | "plain" | "lemon";
}[] = [
  {
    value: "claymorphism",
    label: "Claymorphism",
    tagline: "Puffy 3D surfaces, warm pastels, tactile shadows",
    icon: Shapes,
    tone: "lilac",
  },
  {
    value: "glassmorphism",
    label: "Glassmorphism",
    tagline: "Frosted glass panels over vivid gradients",
    icon: Layers,
    tone: "blue",
  },
  {
    value: "minimalism",
    label: "Minimalism",
    tagline: "Ruthless restraint, whitespace, one accent",
    icon: Circle,
    tone: "plain",
  },
  {
    value: "spatial-ui",
    label: "Spatial UI",
    tagline: "visionOS depth, floating panels, rim light",
    icon: Boxes,
    tone: "mint",
  },
  {
    value: "brutalism",
    label: "Neo Brutalism",
    tagline: "Bold typography, high contrast, raw and unapologetic",
    icon: Asterisk,
    tone: "lemon",
  },
  {
    value: "bento-ui",
    label: "Bento UI",
    tagline: "Modular layout, information dense, beautifully organized",
    icon: LayoutGrid,
    tone: "peach",
  },
];

const DESIGN_TONE_CHIP: Record<
  "lilac" | "peach" | "blue" | "mint" | "plain" | "lemon",
  { bg: string; fg: string }
> = {
  lilac: { bg: "bg-[#ede9ff]", fg: "text-[#7a58ff]" },
  blue: { bg: "bg-[#e4edff]", fg: "text-[#3b73e8]" },
  plain: { bg: "bg-[#eceff3]", fg: "text-[#64748b]" },
  mint: { bg: "bg-[#e2f5ec]", fg: "text-[#16a67a]" },
  lemon: { bg: "bg-[#fef3b0]", fg: "text-[#a08800]" },
  peach: { bg: "bg-[#ede9ff]", fg: "text-[#7a58ff]" },
};

export function NewProjectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    settings,
    setSettings,
    setGenerating,
    setGenerationProgress,
    updateAgentOutput,
    setGeneratedPrompt,
    setCurrentProject,
    createNewProject,
  } = useProjectStore();
  const { addProject } = useHistoryStore();
  const { canGenerate, consumePrompt, openPlanGate, openAuth, currentUser } = useAuthStore();
  const [mode, setMode] = useState<Mode>("new");
  const [step, setStep] = useState<Step>("describe");
  const [isGenerating, setIsGeneratingLocal] = useState(false);
  const [agentStatuses, setAgentStatuses] = useState<
    Record<string, "pending" | "running" | "done" | "error">
  >({});
  const [completedAgents, setCompletedAgents] = useState(0);
  const [generatedPrompt, setGeneratedPromptLocal] = useState<
    import("@/lib/types").GeneratedPrompt | null
  >(null);
  const [showGraphicsModal, setShowGraphicsModal] = useState(false);
  // "site" mode: extra pipeline call generates a runnable single-file HTML,
  // returned to the user as an iframe preview + ZIP download.
  const [generatedHtml, setGeneratedHtml] = useState<string | null>(null);
  const [siteBuildPhase, setSiteBuildPhase] = useState<"idle" | "building" | "done" | "error">(
    "idle",
  );
  const [siteBuildError, setSiteBuildError] = useState<string | null>(null);

  useEffect(() => {
    const preset = searchParams.get("preset") as StylePreset | null;
    if (preset) {
      setSettings({ stylePreset: preset });
    }
    createNewProject();
  }, []);

  // Pre-fill from a Forge chat brief (if the user handed off here from the AI
  // chat). We whitelist only known ProjectSettings keys so a malformed payload
  // can't inject arbitrary state.
  useForgeBrief<Partial<ProjectSettings> & { targetAudience?: string }>("web", (payload) => {
    const allowed: (keyof ProjectSettings)[] = [
      "name",
      "description",
      "targetAudience",
      "websiteType",
      "tone",
      "stylePreset",
      "designStyle",
      "language",
      "industry",
      "framework",
    ];
    const patch: Partial<ProjectSettings> = {};
    for (const k of allowed) {
      const v = (payload as Record<string, unknown>)[k];
      if (v != null && v !== "") (patch as Record<string, unknown>)[k] = v;
    }
    if (Object.keys(patch).length > 0) {
      setSettings(patch);
      toast.success("Brief loaded from Forge — form pre-filled");
    }
  });

  const handleGenerate = useCallback(async () => {
    setIsGeneratingLocal(true);
    setStep("generate");
    setCompletedAgents(0);

    const initialStatuses: Record<string, "pending" | "running" | "done" | "error"> = {};
    ALL_AGENTS.forEach((agent) => {
      initialStatuses[agent.id] = "pending";
    });
    setAgentStatuses(initialStatuses);

    // For redesign mode, synthesize a description for the agent pipeline
    const effectiveSettings = settings.redesignMode
      ? {
          ...settings,
          description: `Redesign of ${settings.currentSiteUrl || "existing website"}. Goals: ${settings.redesignGoals || "visual refresh with new design style"}`,
        }
      : settings;

    try {
      // Phase 1 — run the visual "10 agents" pipeline. Its output is the
      // sectioned breakdown users see (each agent's contribution).
      const prompt = await runAllAgents(effectiveSettings, (agentId, status) => {
        setAgentStatuses((prev) => ({ ...prev, [agentId]: status }));
        if (status === "done") {
          setCompletedAgents((prev) => prev + 1);
        }
      });

      // Phase 2 — call the AI-backed writer. This is the ACTUAL master prompt
      // (tailored to the exact preset + settings) that the user copies into
      // Claude/Lovable/v0/Bolt. Falls back to the template output if the AI
      // call fails, so the user always gets something.
      const apiBase =
        typeof window !== "undefined" && window.location.hostname.endsWith("promptive.pl")
          ? "https://promptforge-ai-nu.vercel.app"
          : "";
      let masterPrompt: string | null = null;
      try {
        const res = await fetch(`${apiBase}/api/web-prompt`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ settings: effectiveSettings }),
        });
        const data = await res.json();
        if (res.ok && typeof data?.prompt === "string" && data.prompt.length > 200) {
          masterPrompt = data.prompt;
        }
      } catch {
        /* fall back to template */
      }
      if (masterPrompt) {
        prompt.content = masterPrompt;
        prompt.wordCount = masterPrompt.split(/\s+/).filter(Boolean).length;
      }

      setGeneratedPromptLocal(prompt);
      setGeneratedPrompt(prompt);
      consumePrompt();

      // Save to history
      const project = createProject(effectiveSettings);
      project.generatedPrompt = prompt;
      project.status = "complete";
      addProject(project);
      setCurrentProject(project);

      // Phase 3 (site mode only) — take the master prompt and ask Gemini to
      // build a runnable single-file HTML. The prompt itself is never shown
      // to the user in this mode: they see the finished site + a ZIP.
      if (settings.outputMode === "site") {
        setSiteBuildPhase("building");
        setSiteBuildError(null);
        try {
          // Strip the heavy dataUri field from images before sending — only
          // metadata (id + label + dimensions) goes to the model. Actual
          // pixels get swapped in client-side via placeholder replacement.
          const uploaded = effectiveSettings.userImages ?? [];
          const imageMeta = uploaded.map((i) => ({
            id: i.id,
            label: i.label,
            width: i.width,
            height: i.height,
          }));
          const settingsForApi = {
            ...effectiveSettings,
            userImages: undefined,
            customInstructions: [
              effectiveSettings.customInstructions || "",
              masterPrompt
                ? `\n\n---\nUse this master brief as your guide:\n${masterPrompt.slice(0, 4000)}`
                : "",
            ]
              .filter(Boolean)
              .join(""),
          };
          const res = await fetch(`${apiBase}/api/generate-site`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              settings: settingsForApi,
              images: imageMeta,
            }),
          });
          const data = await res.json();
          if (res.ok && typeof data?.html === "string" && data.html.length > 500) {
            const { embedUserImages } = await import("@/lib/image-upload");
            const finalHtml = uploaded.length ? embedUserImages(data.html, uploaded) : data.html;
            setGeneratedHtml(finalHtml);
            setSiteBuildPhase("done");
            toast.success("Your site is ready");
            notifyTaskComplete({
              title: "Promptive AI: Strona jest gotowa!",
              body: `Projekt "${effectiveSettings.name || "Strona"}" został pomyślnie wygenerowany.`,
              tag: "promptive-site-done",
            });
          } else {
            const detail =
              Array.isArray(data?.diag) && data.diag.length
                ? ` (${data.diag[0].slice(0, 140)})`
                : "";
            throw new Error(`${data?.error || "Empty HTML response"}${detail}`);
          }
        } catch (e) {
          setSiteBuildError(e instanceof Error ? e.message : "Site build failed");
          setSiteBuildPhase("error");
          toast.error("Site build failed — try again or export the prompt instead");
        }
      } else {
        toast.success(masterPrompt ? "Master prompt ready" : "Prompt generated");
        notifyTaskComplete({
          title: "Promptive AI: Master Prompt gotowy!",
          body: `Prompt dla "${effectiveSettings.name || "projektu"}" został pomyślnie utworzony.`,
          tag: "promptive-prompt-done",
        });
      }
    } catch {
      toast.error("Generation failed. Please try again.");
      setIsGeneratingLocal(false);
    }
  }, [settings, setGeneratedPrompt, addProject, setCurrentProject, consumePrompt]);

  const handleModeChange = useCallback(
    (newMode: Mode) => {
      setMode(newMode);
      setStep("describe");
      setSettings({ redesignMode: newMode === "redesign" });
    },
    [setSettings],
  );

  const handleGenerateRequest = useCallback(() => {
    if (mode === "redesign") {
      if (!settings.currentSiteUrl?.trim() && !settings.redesignGoals?.trim()) {
        toast.error("Describe the site you want to redesign");
        return;
      }
    } else {
      const nameLen = settings.name?.trim().length ?? 0;
      const descLen = settings.description?.trim().length ?? 0;
      if (nameLen < 10) {
        toast.error(`Project name needs at least 10 characters (currently ${nameLen})`);
        return;
      }
      if (descLen < 30) {
        toast.error(`Website description needs at least 30 characters (currently ${descLen})`);
        return;
      }
    }
    if (!canGenerate()) {
      if (!currentUser) {
        openAuth("register");
        return;
      }
      openPlanGate();
      return;
    }
    setShowGraphicsModal(true);
  }, [settings, canGenerate, currentUser, openAuth, openPlanGate]);

  const handleGraphicsSelected = useCallback(
    (type: "simple" | "advanced") => {
      setSettings({ graphicsComplexity: type });
      setShowGraphicsModal(false);
      handleGenerate();
    },
    [setSettings, handleGenerate],
  );

  const activeSteps = mode === "redesign" ? REDESIGN_STEPS : STEPS;
  const stepIndex = activeSteps.findIndex((s) => s.id === step);
  const progress = completedAgents / ALL_AGENTS.length;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <GraphicsModal
        open={showGraphicsModal}
        onClose={() => setShowGraphicsModal(false)}
        onSelect={handleGraphicsSelected}
      />
      <h1 className="sr-only">New Web Project — Generate Claude Code & Lovable Prompts</h1>
      <div className="relative z-[100] flex-shrink-0">
        <Header
          title="New Web"
          subtitle="Projects"
          actions={
            step !== "generate" && (
              <Button variant="ghost" size="sm" onClick={() => router.push("/")}>
                Cancel
              </Button>
            )
          }
        />
      </div>

      {/* Mode toggle + Step indicator */}
      <div className="border-b border-white/5 px-6 py-3 flex-shrink-0">
        <div className="flex items-center gap-4">
          {/* Mode toggle */}
          {!isGenerating && (
            <div className="flex items-center rounded-lg border border-white/8 bg-white/3 p-0.5 mr-2 flex-shrink-0">
              <button
                onClick={() => handleModeChange("new")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-semibold transition-all",
                  mode === "new"
                    ? "bg-[#dceaff] text-[#12294d] shadow-sm"
                    : "text-white/45 hover:text-white/70",
                )}
              >
                <Globe className="w-3.5 h-3.5" />
                New
              </button>
              <button
                onClick={() => handleModeChange("redesign")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12px] font-semibold transition-all",
                  mode === "redesign"
                    ? "bg-[#ede9ff] text-[#5b3cc4] shadow-sm"
                    : "text-white/45 hover:text-white/70",
                )}
              >
                <Paintbrush className="w-3.5 h-3.5" />
                Redesign
              </button>
            </div>
          )}

          {/* Step indicator */}
          <div className="flex items-center gap-1">
            {activeSteps.map((s, i) => {
              const Icon = s.icon;
              const isActive = s.id === step;
              const isDone = i < stepIndex;
              return (
                <div key={s.id} className="flex items-center">
                  <button
                    onClick={() => !isGenerating && i <= stepIndex && setStep(s.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all",
                      isActive
                        ? "bg-violet-500/20 text-[#1c3a63]"
                        : isDone
                          ? "text-violet-300/70 hover:text-violet-300"
                          : "text-white/25 cursor-default",
                    )}
                    disabled={isGenerating || i > stepIndex}
                  >
                    {isDone ? (
                      <Check className="w-3.5 h-3.5 text-violet-300" />
                    ) : (
                      <Icon className="w-3.5 h-3.5" />
                    )}
                    {s.label}
                  </button>
                  {i < activeSteps.length - 1 && (
                    <ChevronRight className="w-3 h-3 text-white/15 mx-1" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-hidden relative">
        {step === "describe" && mode === "new" && (
          <div key="describe" className="h-full overflow-y-auto p-6 animate-fade-in">
            <DescribeStep
              settings={settings}
              setSettings={setSettings}
              onNext={() => setStep("style")}
            />
          </div>
        )}
        {step === "describe" && mode === "redesign" && (
          <div key="redesign-describe" className="h-full overflow-y-auto p-6 animate-fade-in">
            <RedesignDescribeStep
              settings={settings}
              setSettings={setSettings}
              onNext={() => setStep("style")}
            />
          </div>
        )}
        {step === "style" && (
          <div key="style" className="h-full overflow-y-auto p-6 animate-fade-in">
            <StyleStep
              settings={settings}
              setSettings={setSettings}
              onBack={() => setStep("describe")}
              onNext={mode === "redesign" ? handleGenerateRequest : () => setStep("settings")}
              nextLabel={mode === "redesign" ? "Generate Redesign Prompt" : undefined}
              nextIcon={mode === "redesign" ? <Sparkles className="w-4 h-4" /> : undefined}
              nextVariant={mode === "redesign" ? "gradient" : undefined}
            />
          </div>
        )}
        {step === "settings" && mode === "new" && (
          <div key="settings" className="h-full overflow-y-auto p-6 animate-fade-in">
            <SettingsStep
              settings={settings}
              setSettings={setSettings}
              onBack={() => setStep("style")}
              onGenerate={handleGenerateRequest}
            />
          </div>
        )}
        {step === "generate" && (
          <div key="generate" className="h-full animate-fade-in">
            <GenerateStep
              agentStatuses={agentStatuses}
              progress={progress}
              generatedPrompt={generatedPrompt}
              settings={settings}
              isGenerating={isGenerating}
              generatedHtml={generatedHtml}
              siteBuildPhase={siteBuildPhase}
              siteBuildError={siteBuildError}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Minimum content required to move past the first step — mirrors what the
// prompt/site generator actually needs to produce a decent result.
const MIN_NAME_CHARS = 10;
const MIN_DESC_CHARS = 30;

/* ─── Step 1: Describe ─────────────────────────────────────────────── */
function DescribeStep({
  settings,
  setSettings,
  onNext,
}: {
  settings: ProjectSettings;
  setSettings: (s: Partial<ProjectSettings>) => void;
  onNext: () => void;
}) {
  const examples = [
    "A premium barber shop website with dark luxury vibes",
    "A SaaS landing page for an AI writing tool",
    "A fine dining restaurant with Michelin-star aesthetics",
    "A portfolio for a senior product designer",
    "A cyberpunk gaming studio website",
    "A luxury Swiss watch brand website",
    "A minimalist architecture firm portfolio",
    "An AI startup landing page for developers",
  ];

  const outputMode = settings.outputMode ?? "prompt";

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#12294d] mb-1">
          Describe your website
        </h2>
        <p className="text-[13px] text-[#5f7ba1]">
          One sentence is all you need. Our AI agents will handle everything else.
        </p>
      </div>

      {/* Output mode selector — the "big choice" */}
      <div className="space-y-2">
        <label className="text-[12.5px] font-semibold text-[#5f7ba1]">What do you want?</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSettings({ outputMode: "prompt" })}
            aria-pressed={outputMode === "prompt"}
            className={cn(
              "text-left p-4 rounded-2xl border-2 transition-all",
              outputMode === "prompt"
                ? "border-[#7a58ff] bg-[#ede9ff] shadow-[0_10px_28px_-12px_rgba(122,88,255,0.55)]"
                : "border-[#dbe7fa] bg-white hover:border-[#b6cef0]",
            )}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Wand2 className="w-4.5 h-4.5 text-[#7a58ff]" />
              </div>
              <div className="min-w-0">
                <div className="text-[14.5px] font-bold text-[#12294d] leading-tight">
                  Get a prompt
                </div>
                <div className="text-[12px] text-[#5f7ba1] mt-1 leading-snug">
                  Paste into Claude Code, Lovable, ChatGPT or Cursor — you keep control.
                </div>
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setSettings({ outputMode: "site" })}
            aria-pressed={outputMode === "site"}
            className={cn(
              "text-left p-4 rounded-2xl border-2 transition-all relative",
              outputMode === "site"
                ? "border-[#7a58ff] bg-[#ede9ff] shadow-[0_10px_28px_-12px_rgba(122,88,255,0.55)]"
                : "border-[#dbe7fa] bg-white hover:border-[#b6cef0]",
            )}
          >
            <span className="absolute top-2.5 right-3 text-[9.5px] px-1.5 py-0.5 rounded bg-gradient-to-r from-[#7a58ff] to-[#3b73e8] text-white font-bold uppercase tracking-wide">
              New
            </span>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <Sparkles className="w-4.5 h-4.5 text-[#7a58ff]" />
              </div>
              <div className="min-w-0">
                <div className="text-[14.5px] font-bold text-[#12294d] leading-tight">
                  Build the site for me
                </div>
                <div className="text-[12px] text-[#5f7ba1] mt-1 leading-snug">
                  Promptive writes it, previews it, hands you a ready-to-ship ZIP.
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {outputMode === "site" && (
        <ImageUploadSection
          images={settings.userImages ?? []}
          onChange={(userImages) => setSettings({ userImages })}
        />
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <label className="text-[12.5px] font-medium text-[#5f7ba1]">Project name</label>
            <span
              className={cn(
                "text-[10.5px] tabular-nums transition-colors",
                (settings.name?.trim().length ?? 0) < MIN_NAME_CHARS
                  ? "text-[#c26a4a]"
                  : "text-emerald-500",
              )}
            >
              {settings.name?.trim().length ?? 0} / min {MIN_NAME_CHARS}
            </span>
          </div>
          <input
            type="text"
            value={settings.name}
            onChange={(e) => setSettings({ name: e.target.value })}
            placeholder="My Awesome Website"
            minLength={MIN_NAME_CHARS}
            aria-invalid={(settings.name?.trim().length ?? 0) < MIN_NAME_CHARS}
            className={cn(
              "w-full h-9 px-3 bg-white border rounded-lg text-[13.5px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none transition-all",
              (settings.name?.trim().length ?? 0) < MIN_NAME_CHARS
                ? "border-[#f5c9b3] focus:border-[#c26a4a] focus:shadow-[0_0_0_4px_rgba(194,106,74,0.12)]"
                : "border-[#dbe7fa] focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)]",
            )}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <label className="text-[12.5px] font-medium text-[#5f7ba1]">
              Website description *
            </label>
            <span
              className={cn(
                "text-[10.5px] tabular-nums transition-colors",
                (settings.description?.trim().length ?? 0) < MIN_DESC_CHARS
                  ? "text-[#c26a4a]"
                  : "text-emerald-500",
              )}
            >
              {settings.description?.trim().length ?? 0} / min {MIN_DESC_CHARS}
            </span>
          </div>
          <textarea
            value={settings.description}
            onChange={(e) => setSettings({ description: e.target.value })}
            placeholder="Describe your website — audience, tone, key features. The more context, the better."
            rows={3}
            minLength={MIN_DESC_CHARS}
            aria-invalid={(settings.description?.trim().length ?? 0) < MIN_DESC_CHARS}
            className={cn(
              "w-full px-3 py-2.5 bg-white border rounded-lg text-[13.5px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none transition-all resize-none leading-relaxed",
              (settings.description?.trim().length ?? 0) < MIN_DESC_CHARS
                ? "border-[#f5c9b3] focus:border-[#c26a4a] focus:shadow-[0_0_0_4px_rgba(194,106,74,0.12)]"
                : "border-[#dbe7fa] focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)]",
            )}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[12.5px] font-medium text-[#5f7ba1]">Target audience</label>
          <input
            type="text"
            value={settings.targetAudience}
            onChange={(e) => setSettings({ targetAudience: e.target.value })}
            placeholder="e.g. Tech-savvy founders aged 25-40"
            className="w-full h-9 px-3 bg-white border border-[#dbe7fa] rounded-lg text-[13.5px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none focus:border-violet-400/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] transition-all"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline gap-2 flex-wrap">
            <label className="text-[16px] font-bold text-[#12294d]">Design style</label>
            <span className="text-[11px] font-medium text-[#7a58ff] bg-[#efeaff] px-2 py-0.5 rounded-full">
              Optional
            </span>
            <span className="text-[12.5px] text-[#5b7ea8]">
              Sets the visual language — skip it and we pick a smart default
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DESIGN_STYLES.map((ds) => {
              const isSelected = settings.designStyle === ds.value;
              return (
                <button
                  key={ds.value}
                  type="button"
                  onClick={() => setSettings({ designStyle: isSelected ? undefined : ds.value })}
                  aria-pressed={isSelected}
                  aria-label={ds.label}
                  className={cn(
                    "group relative flex flex-col rounded-[22px] overflow-hidden bg-white text-left transition-all",
                    isSelected
                      ? "ring-[3px] ring-[#7a58ff] shadow-[0_18px_40px_-14px_rgba(122,88,255,0.55)] -translate-y-0.5"
                      : "ring-1 ring-[#dbe7fa] hover:ring-[#b6cef0] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(52,102,180,0.35)]",
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-[#7a58ff] flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                  )}
                  {/* mockup preview */}
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#eef3fb]">
                    <img
                      src={`/design-styles/${ds.value}.png`}
                      alt={`${ds.label} design style preview`}
                      className="w-full h-full object-cover object-top select-none"
                      draggable={false}
                      loading="lazy"
                    />
                  </div>
                  {/* separated label footer */}
                  <div className="flex items-start gap-3 px-4 py-3.5 border-t border-[#eef2f9] bg-white">
                    <img
                      src={`/design-styles/icons/${ds.value}.png`}
                      alt=""
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 w-10 h-10 rounded-[11px] select-none"
                      draggable={false}
                      loading="lazy"
                    />
                    <span className="min-w-0">
                      <span className="block text-[16px] font-bold leading-tight text-[#12294d]">
                        {ds.label}
                      </span>
                      <span className="block mt-1 text-[13px] leading-snug text-[#5f7ba1]">
                        {ds.tagline}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          {settings.designStyle && (
            <div className="text-[11px] text-[#8ea1c0]">
              Click again to clear — prompts will fall back to the style preset only.
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-[12.5px] font-medium text-[#5f7ba1]">Website type</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {WEBSITE_TYPES.slice(0, 12).map((type) => (
              <button
                key={type.value}
                onClick={() =>
                  setSettings({ websiteType: type.value as ProjectSettings["websiteType"] })
                }
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg border text-[12.5px] transition-all text-left",
                  settings.websiteType === type.value
                    ? "border-[#9cc4f5] bg-[#dceaff] text-[#12294d] shadow-[0_8px_18px_-10px_rgba(52,102,180,0.55),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    : "border-[#dbe7fa] bg-white text-[#5f7ba1] hover:border-white/14 hover:text-[#3f5f8e]",
                )}
              >
                <ClayIcon
                  icon={type.icon}
                  size="xs"
                  tone={settings.websiteType === type.value ? "blue" : "plain"}
                />
                <span className="font-medium min-w-0">{type.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Examples */}
      <div className="space-y-2">
        <div className="text-[12px] text-[#8ea1c0] font-medium">
          Example descriptions — click to use
        </div>
        <div className="flex flex-wrap gap-2">
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => setSettings({ description: ex })}
              className="text-[11.5px] px-2.5 py-1 rounded-lg bg-white border border-[#dbe7fa] text-[#7a8fb8] hover:text-[#3f5f8e] hover:border-white/14 hover:bg-white/7 transition-all"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          variant="gradient"
          onClick={onNext}
          disabled={
            (settings.name?.trim().length ?? 0) < MIN_NAME_CHARS ||
            (settings.description?.trim().length ?? 0) < MIN_DESC_CHARS
          }
          iconRight={<ChevronRight className="w-3.5 h-3.5" />}
        >
          Choose Style
        </Button>
      </div>
    </div>
  );
}

/* ─── Step 2: Style ────────────────────────────────────────────────── */
function StyleStep({
  settings,
  setSettings,
  onBack,
  onNext,
  nextLabel,
  nextIcon,
  nextVariant,
}: {
  settings: ProjectSettings;
  setSettings: (s: Partial<ProjectSettings>) => void;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  nextIcon?: React.ReactNode;
  nextVariant?: "gradient" | "secondary" | "ghost";
}) {
  const allPresets = getAllPresets();
  const selectedPreset = getPreset(settings.stylePreset);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-[22px] font-bold tracking-[-0.03em] text-white/90 mb-1">
          Choose your style
        </h2>
        <p className="text-[13px] text-white/40">
          Each preset encodes hundreds of design decisions — colors, typography, motion, spacing,
          and more.
        </p>
      </div>

      {/* Selected preview */}
      {settings.stylePreset && (
        <div className="rounded-xl border border-white/10 bg-white/4 p-4 flex items-start gap-3">
          <ClayIcon
            icon={presetIcon(settings.stylePreset)}
            tone={presetTone(settings.stylePreset)}
            size="lg"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-semibold text-white/90">
                {selectedPreset.name}
              </span>
              <Badge variant="violet">Selected</Badge>
            </div>
            <p className="text-[12px] text-white/45 mt-0.5">{selectedPreset.description}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {selectedPreset.adjectives.map((a) => (
                <Badge key={a} variant="outline" className="text-[10px]">
                  {a}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Preset categories */}
      <div className="space-y-6">
        {Object.entries(PRESET_CATEGORIES).map(([category, presetKeys]) => (
          <div key={category}>
            <div className="text-[11.5px] font-semibold text-white/28 uppercase tracking-[0.08em] mb-3">
              {category}
            </div>
            <div className="grid grid-cols-4 gap-2.5">
              {presetKeys.map((key) => {
                const preset = getPreset(key);
                const isSelected = settings.stylePreset === key;
                return (
                  <motion.button
                    key={key}
                    whileHover={{ y: -1 }}
                    onClick={() => setSettings({ stylePreset: key })}
                    className={cn(
                      "relative p-3.5 rounded-xl border text-left transition-all",
                      isSelected
                        ? "border-violet-500/40 bg-violet-500/10"
                        : "border-white/7 bg-white/3 hover:border-white/14 hover:bg-white/5",
                    )}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <Check className="w-3 h-3 text-white/70" />
                      </div>
                    )}
                    <div className="mb-2">
                      <ClayIcon icon={presetIcon(key)} tone={presetTone(key)} size="sm" />
                    </div>
                    <div
                      className={cn(
                        "text-[12.5px] font-semibold transition-colors mb-0.5",
                        isSelected ? "text-white" : "text-white/75",
                      )}
                    >
                      {preset.name}
                    </div>
                    <div className="text-[11px] text-white/30 leading-relaxed line-clamp-2">
                      {preset.tagline}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} icon={<ChevronLeft className="w-3.5 h-3.5" />}>
          Back
        </Button>
        <Button
          variant={nextVariant ?? "gradient"}
          onClick={onNext}
          size={nextVariant === "gradient" && nextIcon ? "lg" : undefined}
          icon={nextIcon}
          iconRight={!nextIcon ? <ChevronRight className="w-3.5 h-3.5" /> : undefined}
        >
          {nextLabel ?? "Configure"}
        </Button>
      </div>
    </div>
  );
}

/* ─── Redesign: Step 1 ─────────────────────────────────────────────── */
function RedesignDescribeStep({
  settings,
  setSettings,
  onNext,
}: {
  settings: ProjectSettings;
  setSettings: (s: Partial<ProjectSettings>) => void;
  onNext: () => void;
}) {
  const redesignExamples = [
    "Make it look more premium and Apple-like",
    "Switch to a dark theme with neon accents",
    "Add glassmorphism and floating panels",
    "Make it minimal — remove visual clutter",
    "Redesign with a bold brutalist aesthetic",
    "Give it a modern SaaS look like Linear",
  ];

  const canProceed = !!(settings.currentSiteUrl?.trim() || settings.redesignGoals?.trim());

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h2 className="text-[22px] font-bold tracking-[-0.03em] text-white/90">
            Redesign your website
          </h2>
          <span className="text-[11px] font-semibold text-[#7a58ff] bg-[#efeaff] px-2 py-0.5 rounded-full">
            Visual only
          </span>
        </div>
        <p className="text-[13px] text-white/40">
          Paste your site URL and describe what you want changed. We'll generate a prompt that
          transforms the design while keeping your content and structure.
        </p>
      </div>

      <div className="space-y-5">
        {/* Current site URL */}
        <div className="space-y-2">
          <label className="text-[12.5px] font-medium text-white/55 flex items-center gap-1.5">
            <Link2 className="w-3.5 h-3.5" />
            Current website URL
          </label>
          <input
            type="url"
            value={settings.currentSiteUrl || ""}
            onChange={(e) => setSettings({ currentSiteUrl: e.target.value })}
            placeholder="https://your-website.com"
            className="w-full h-10 px-3 bg-white/4 border border-white/8 rounded-lg text-[13.5px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:bg-white/6 focus:shadow-[0_0_0_4px_rgba(122,88,255,0.15)] transition-all"
          />
        </div>

        {/* Project name */}
        <div className="space-y-2">
          <label className="text-[12.5px] font-medium text-white/55">Project name</label>
          <input
            type="text"
            value={settings.name}
            onChange={(e) => setSettings({ name: e.target.value })}
            placeholder="My Website Redesign"
            className="w-full h-9 px-3 bg-white/4 border border-white/8 rounded-lg text-[13.5px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:bg-white/6 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] transition-all"
          />
        </div>

        {/* What to change */}
        <div className="space-y-2">
          <label className="text-[12.5px] font-medium text-white/55">
            What do you want to change? *
          </label>
          <textarea
            value={settings.redesignGoals || ""}
            onChange={(e) => setSettings({ redesignGoals: e.target.value })}
            placeholder="Describe what you want different — colors, layout, typography, overall vibe..."
            rows={4}
            className="w-full px-3 py-2.5 bg-white/4 border border-white/8 rounded-lg text-[13.5px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:bg-white/6 focus:shadow-[0_0_0_4px_rgba(122,88,255,0.15)] transition-all resize-none leading-relaxed"
          />
        </div>

        {/* Design style */}
        <div className="space-y-3">
          <div className="flex items-baseline gap-2 flex-wrap">
            <label className="text-[16px] font-bold text-[#12294d]">Target design style</label>
            <span className="text-[11px] font-medium text-[#7a58ff] bg-[#efeaff] px-2 py-0.5 rounded-full">
              Optional
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DESIGN_STYLES.map((ds) => {
              const isSelected = settings.designStyle === ds.value;
              return (
                <button
                  key={ds.value}
                  type="button"
                  onClick={() => setSettings({ designStyle: isSelected ? undefined : ds.value })}
                  aria-pressed={isSelected}
                  aria-label={ds.label}
                  className={cn(
                    "group relative flex flex-col rounded-[22px] overflow-hidden bg-white text-left transition-all",
                    isSelected
                      ? "ring-[3px] ring-[#7a58ff] shadow-[0_18px_40px_-14px_rgba(122,88,255,0.55)] -translate-y-0.5"
                      : "ring-1 ring-[#dbe7fa] hover:ring-[#b6cef0] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(52,102,180,0.35)]",
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-[#7a58ff] flex items-center justify-center shadow-lg">
                      <Check className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                  )}
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#eef3fb]">
                    <img
                      src={`/design-styles/${ds.value}.png`}
                      alt={`${ds.label} design style preview`}
                      className="w-full h-full object-cover object-top select-none"
                      draggable={false}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-start gap-3 px-4 py-3.5 border-t border-[#eef2f9] bg-white">
                    <img
                      src={`/design-styles/icons/${ds.value}.png`}
                      alt=""
                      aria-hidden="true"
                      className="shrink-0 mt-0.5 w-10 h-10 rounded-[11px] select-none"
                      draggable={false}
                      loading="lazy"
                    />
                    <span className="min-w-0">
                      <span className="block text-[16px] font-bold leading-tight text-[#12294d]">
                        {ds.label}
                      </span>
                      <span className="block mt-1 text-[13px] leading-snug text-[#5f7ba1]">
                        {ds.tagline}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick settings row */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[12px] font-semibold text-[#5f7ba1]">Target AI</label>
            <div className="grid grid-cols-3 gap-2">
              {AI_TARGETS.map((t) => {
                const isSelected = settings.aiTarget === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setSettings({ aiTarget: t.value })}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex flex-col items-start gap-0.5 px-3 py-2 rounded-lg border text-left transition-all",
                      isSelected
                        ? "border-[#7a58ff] bg-[#ede9ff] text-[#12294d] shadow-[0_6px_16px_-8px_rgba(122,88,255,0.5)]"
                        : "border-[#dbe7fa] bg-white text-[#12294d] hover:border-[#b6cef0] hover:bg-[#f4f8fe]",
                    )}
                  >
                    <span className="text-[12px] font-semibold leading-tight">{t.label}</span>
                    <span
                      className={cn(
                        "text-[10.5px] leading-tight",
                        isSelected ? "text-[#5b3cc4]" : "text-[#5f7ba1]",
                      )}
                    >
                      {t.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          {settings.aiTarget !== "google-ai-studio" && (
            <div className="space-y-2">
              <label className="text-[12px] font-semibold text-[#5f7ba1]">Framework</label>
              <div className="grid grid-cols-4 gap-2">
                {FRAMEWORKS.map((fw) => {
                  const isSelected = settings.framework === fw.value;
                  return (
                    <button
                      key={fw.value}
                      type="button"
                      onClick={() => setSettings({ framework: fw.value })}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex flex-col items-start px-2.5 py-1.5 rounded-lg border text-left transition-all",
                        isSelected
                          ? "border-[#7a58ff] bg-[#ede9ff] text-[#12294d] shadow-[0_6px_16px_-8px_rgba(122,88,255,0.5)]"
                          : "border-[#dbe7fa] bg-white text-[#12294d] hover:border-[#b6cef0] hover:bg-[#f4f8fe]",
                      )}
                    >
                      <span className="text-[11.5px] font-semibold leading-tight">{fw.label}</span>
                      <span
                        className={cn(
                          "text-[10px] leading-tight",
                          isSelected ? "text-[#5b3cc4]" : "text-[#5f7ba1]",
                        )}
                      >
                        {fw.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Examples */}
      <div className="space-y-2">
        <div className="text-[12px] font-semibold text-[#5f7ba1]">
          Redesign ideas — click to use
        </div>
        <div className="flex flex-wrap gap-2">
          {redesignExamples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setSettings({ redesignGoals: ex })}
              className="text-[11.5px] px-2.5 py-1 rounded-lg bg-white border border-[#dbe7fa] text-[#3f5f8e] hover:border-[#7a58ff] hover:text-[#12294d] hover:bg-[#f4f0ff] transition-all"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          variant="gradient"
          onClick={onNext}
          disabled={!canProceed}
          iconRight={<ChevronRight className="w-3.5 h-3.5" />}
        >
          Choose New Style
        </Button>
      </div>
    </div>
  );
}

/* ─── Step 3: Settings ─────────────────────────────────────────────── */
function SettingsStep({
  settings,
  setSettings,
  onBack,
  onGenerate,
}: {
  settings: ProjectSettings;
  setSettings: (s: Partial<ProjectSettings>) => void;
  onBack: () => void;
  onGenerate: () => void;
}) {
  const { currentUser, openPlanGate } = useAuthStore();
  const plan = currentUser?.plan ?? "free";

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#12294d] mb-1">
          Advanced settings
        </h2>
        <p className="text-[13px] text-[#5f7ba1]">
          Fine-tune every aspect of your generated prompt.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-5">
          <SettingsSection title="Technology">
            {settings.aiTarget !== "google-ai-studio" && (
              <div className="space-y-2">
                <label className="text-[12px] font-semibold text-[#5f7ba1]">Framework</label>
                <div className="grid grid-cols-2 gap-2">
                  {FRAMEWORKS.map((fw) => {
                    const isSelected = settings.framework === fw.value;
                    return (
                      <button
                        key={fw.value}
                        type="button"
                        onClick={() => setSettings({ framework: fw.value })}
                        aria-pressed={isSelected}
                        className={cn(
                          "relative flex flex-col items-start px-3 py-2.5 rounded-lg border text-left transition-all",
                          isSelected
                            ? "border-[#7a58ff] bg-[#ede9ff] shadow-[0_6px_16px_-8px_rgba(122,88,255,0.5)]"
                            : "border-[#dbe7fa] bg-white hover:border-[#b6cef0] hover:bg-[#f4f8fe]",
                        )}
                      >
                        {fw.recommended && (
                          <span className="absolute top-1.5 right-1.5 text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 border border-emerald-300 font-semibold uppercase tracking-wide">
                            Rec.
                          </span>
                        )}
                        <span
                          className={cn(
                            "text-[13px] font-semibold",
                            isSelected ? "text-[#12294d]" : "text-[#3f5f8e]",
                          )}
                        >
                          {fw.label}
                        </span>
                        <span
                          className={cn(
                            "text-[11px]",
                            isSelected ? "text-[#5b3cc4]" : "text-[#5f7ba1]",
                          )}
                        >
                          {fw.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[12px] font-semibold text-[#5f7ba1]">
                Dark mode{" "}
                <span className="text-[#8ea1c0] font-normal">(for your generated website)</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["dark", "light", "system"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSettings({ darkMode: mode })}
                    aria-pressed={settings.darkMode === mode}
                    className={cn(
                      "py-2 rounded-lg border text-[12.5px] font-semibold transition-all capitalize",
                      settings.darkMode === mode
                        ? "border-[#7a58ff] bg-[#ede9ff] text-[#12294d]"
                        : "border-[#dbe7fa] bg-white text-[#3f5f8e] hover:border-[#b6cef0] hover:bg-[#f4f8fe]",
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </SettingsSection>

          <SettingsSection title="Content & Language">
            <div className="space-y-2">
              <label className="text-[12px] text-[#5f7ba1]">Tone of voice</label>
              <input
                value={settings.tone}
                onChange={(e) => setSettings({ tone: e.target.value })}
                placeholder="e.g. professional, friendly, bold"
                className="w-full h-9 px-3 bg-white border border-[#dbe7fa] rounded-lg text-[13px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none focus:border-violet-400/60 focus:bg-[#eef4ff] transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <label className="text-[12px] text-[#5f7ba1]">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => setSettings({ language: e.target.value })}
                  className="w-full h-9 px-2 bg-white border border-[#dbe7fa] rounded-lg text-[13px] text-[#12294d] focus:outline-none focus:border-violet-400/60 focus:bg-[#eef4ff] transition-all"
                >
                  {[
                    "English",
                    "Polish",
                    "German",
                    "French",
                    "Spanish",
                    "Portuguese",
                    "Italian",
                    "Dutch",
                  ].map((l) => (
                    <option key={l} value={l} className="bg-[#1a1a2e] text-[#12294d]">
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[12px] text-[#5f7ba1]">Target market</label>
                <input
                  value={settings.targetCountry}
                  onChange={(e) => setSettings({ targetCountry: e.target.value })}
                  placeholder="Global"
                  className="w-full h-9 px-3 bg-white border border-[#dbe7fa] rounded-lg text-[13px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none focus:border-violet-400/60 focus:bg-[#eef4ff] transition-all"
                />
              </div>
            </div>
          </SettingsSection>

          <SettingsSection title="Target AI">
            <div className="grid grid-cols-3 gap-2">
              {AI_TARGETS.map((t) => {
                const isSelected = settings.aiTarget === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setSettings({ aiTarget: t.value })}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex flex-col items-start gap-2 p-3 rounded-xl border transition-all text-left min-h-[76px]",
                      isSelected
                        ? "border-[#7a58ff] bg-[#ede9ff] shadow-[0_6px_16px_-8px_rgba(122,88,255,0.5)]"
                        : "border-[#dbe7fa] bg-white hover:border-[#b6cef0] hover:bg-[#f4f8fe]",
                    )}
                  >
                    {t.value === "claude-code" ? (
                      <ClaudeCodeBrand className="text-[12px]" />
                    ) : t.value === "lovable" ? (
                      <LovableBrand className="text-[12px]" iconSize={12} />
                    ) : (
                      <span className="text-[12px] font-semibold text-[#12294d]">
                        Google AI Studio
                      </span>
                    )}
                    <div
                      className={cn(
                        "text-[10.5px] leading-snug",
                        isSelected ? "text-[#5b3cc4]" : "text-[#5f7ba1]",
                      )}
                    >
                      {t.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </SettingsSection>

          <SettingsSection title="SEO Positioning">
            <button
              type="button"
              onClick={() => {
                if (plan === "free") {
                  openPlanGate();
                  return;
                }
                setSettings({ includeSeoPositioning: !settings.includeSeoPositioning });
              }}
              className={cn(
                "relative w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                settings.includeSeoPositioning
                  ? "border-violet-400/45 bg-violet-500/12"
                  : "border-[#dbe7fa] bg-white hover:bg-white",
              )}
            >
              {plan === "free" && (
                <span className="absolute top-2.5 right-2.5 text-[10px] px-1.5 py-0.5 rounded bg-[#eef4ff] text-[#3f5f8e] border border-[#dbe7fa] font-medium">
                  PRO
                </span>
              )}
              <div
                className={cn(
                  "w-9 h-5 rounded-full border transition-all flex-shrink-0",
                  settings.includeSeoPositioning
                    ? "bg-violet-500 border-violet-500"
                    : "bg-[#f4f8fe] border-[#dbe7fa]",
                )}
              >
                <div
                  className={cn(
                    "w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-all mt-[3px]",
                    settings.includeSeoPositioning ? "ml-[18px]" : "ml-[3px]",
                  )}
                />
              </div>
              <div>
                <div className="text-[12.5px] font-medium text-[#12294d]/80">
                  Include SEO positioning
                </div>
                <div className="text-[11px] text-[#8ea1c0]">
                  Add keyword strategy & meta structure to prompt
                </div>
              </div>
            </button>
          </SettingsSection>
        </div>

        {/* Right column — Quality sliders */}
        <div className="space-y-5">
          <SettingsSection title="Creative Direction">
            <Slider
              value={settings.creativityLevel}
              onChange={(v) => setSettings({ creativityLevel: v as 1 | 2 | 3 | 4 | 5 })}
              label="Creativity Level"
              min={1}
              max={5}
            />
            <Slider
              value={settings.luxuryLevel}
              onChange={(v) => setSettings({ luxuryLevel: v as 1 | 2 | 3 | 4 | 5 })}
              label="Luxury Level"
            />
            <Slider
              value={settings.animationLevel}
              onChange={(v) => setSettings({ animationLevel: v as 1 | 2 | 3 | 4 | 5 })}
              label="Animation Level"
            />
          </SettingsSection>

          <SettingsSection title="Priorities">
            <Slider
              value={settings.performancePriority}
              onChange={(v) => setSettings({ performancePriority: v })}
              label="Performance"
              min={0}
              max={100}
              step={10}
              valueSuffix="%"
            />
            <Slider
              value={settings.seoPriority}
              onChange={(v) => setSettings({ seoPriority: v })}
              label="SEO"
              min={0}
              max={100}
              step={10}
              valueSuffix="%"
            />
            <Slider
              value={settings.accessibilityPriority}
              onChange={(v) => setSettings({ accessibilityPriority: v })}
              label="Accessibility"
              min={0}
              max={100}
              step={10}
              valueSuffix="%"
            />
          </SettingsSection>

          <SettingsSection title="Special Instructions">
            <textarea
              value={settings.customInstructions}
              onChange={(e) => setSettings({ customInstructions: e.target.value })}
              placeholder="Any specific requirements, technologies to include/avoid, or custom instructions for the AI agents..."
              rows={4}
              className="w-full px-3 py-2.5 bg-white border border-[#dbe7fa] rounded-lg text-[13px] text-[#12294d] placeholder-[#8ea1c0] focus:outline-none focus:border-violet-400/60 focus:bg-[#eef4ff] transition-all resize-none leading-relaxed"
            />
          </SettingsSection>

          <SettingsSection title="Animation Style">
            <div className="grid grid-cols-2 gap-3">
              {/* Static */}
              <button
                type="button"
                onClick={() => setSettings({ animationMode: "static" })}
                className={cn(
                  "flex flex-col items-start gap-3 p-4 rounded-xl border transition-all text-left",
                  settings.animationMode === "static"
                    ? "border-white/20 bg-[#f4f8fe]"
                    : "border-[#dbe7fa] bg-white hover:bg-white",
                )}
              >
                <div className="w-8 h-8 rounded-lg bg-[#f4f8fe] flex items-center justify-center">
                  <div className="w-3.5 h-3.5 rounded-sm border-2 border-white/35" />
                </div>
                <div>
                  <div
                    className={cn(
                      "text-[12.5px] font-semibold leading-tight",
                      settings.animationMode === "static" ? "text-[#12294d]" : "text-[#3f5f8e]",
                    )}
                  >
                    Not Animated
                  </div>
                  <div className="text-[11px] text-[#8ea1c0] mt-0.5">Clean, static design</div>
                </div>
              </button>

              {/* Animated — PRO/MAX only */}
              <button
                type="button"
                onClick={() => {
                  if (plan === "free") {
                    openPlanGate();
                    return;
                  }
                  setSettings({ animationMode: "animated" });
                }}
                className={cn(
                  "relative flex flex-col items-start gap-3 p-4 rounded-xl border transition-all text-left overflow-hidden",
                  settings.animationMode === "animated"
                    ? "border-white/20 bg-[#f4f8fe]"
                    : "border-[#dbe7fa] bg-white hover:bg-white",
                )}
              >
                {plan === "free" && (
                  <span className="absolute top-2.5 right-2.5 text-[10px] px-1.5 py-0.5 rounded bg-[#eef4ff] text-[#3f5f8e] border border-[#dbe7fa] font-medium">
                    PRO
                  </span>
                )}
                <div className="w-8 h-8 rounded-lg bg-[#f4f8fe] border border-[#dbe7fa] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#3f5f8e]" />
                </div>
                <div>
                  <div
                    className={cn(
                      "text-[12.5px] font-semibold leading-tight",
                      settings.animationMode === "animated" ? "text-[#12294d]" : "text-[#3f5f8e]",
                    )}
                  >
                    Animated
                  </div>
                  <div className="text-[11px] text-[#8ea1c0] mt-0.5">Dynamic effects & motion</div>
                </div>
              </button>
            </div>
          </SettingsSection>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <Button variant="ghost" onClick={onBack} icon={<ChevronLeft className="w-3.5 h-3.5" />}>
          Back
        </Button>
        <Button
          variant="gradient"
          size="lg"
          onClick={onGenerate}
          icon={<Sparkles className="w-4 h-4" />}
          disabled={!settings.description.trim()}
        >
          {settings.outputMode === "site" ? "Build Website" : "Generate AI Prompt"}
        </Button>
      </div>
    </div>
  );
}

/* ─── Image upload (site mode) ─────────────────────────────────────── */
const MAX_IMAGES = 6;

function ImageUploadSection({
  images,
  onChange,
}: {
  images: UserImage[];
  onChange: (imgs: UserImage[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (list.length === 0) return;
      const remaining = MAX_IMAGES - images.length;
      const toAdd = list.slice(0, remaining);
      setBusy(true);
      try {
        const compressed: UserImage[] = [];
        for (const f of toAdd) {
          try {
            const img = await compressImage(
              f,
              guessLabel(f.name, images.length + compressed.length),
            );
            compressed.push(img);
          } catch (e) {
            console.error("compress failed", f.name, e);
            toast.error(`Couldn't process ${f.name}`);
          }
        }
        if (compressed.length) onChange([...images, ...compressed]);
        if (list.length > remaining) {
          toast(
            `Only ${remaining} more image${remaining === 1 ? "" : "s"} allowed (max ${MAX_IMAGES}).`,
          );
        }
      } finally {
        setBusy(false);
      }
    },
    [images, onChange],
  );

  const removeImage = (id: string) => onChange(images.filter((i) => i.id !== id));
  const relabel = (id: string, label: string) =>
    onChange(images.map((i) => (i.id === id ? { ...i, label } : i)));

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <label className="text-[12.5px] font-semibold text-[#5f7ba1]">
          Your photos{" "}
          <span className="text-[#8ea1c0] font-normal">— optional, embedded in the site</span>
        </label>
        <span className="text-[11px] text-[#8ea1c0]">
          {images.length} / {MAX_IMAGES}
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "rounded-2xl border-2 border-dashed p-4 transition-all",
          dragOver
            ? "border-[#7a58ff] bg-[#ede9ff]"
            : "border-[#dbe7fa] bg-white hover:border-[#b6cef0]",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />

        {images.length === 0 ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="w-full flex flex-col items-center gap-2 py-5 text-[#5f7ba1] hover:text-[#7a58ff] transition-colors"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#f4f0ff] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#7a58ff]" />
            </div>
            <div className="text-[13px] font-semibold text-[#12294d]">
              Drop photos here or click to upload
            </div>
            <div className="text-[11.5px] text-[#7a8fb8] text-center max-w-[24rem]">
              JPG / PNG / WebP. Up to {MAX_IMAGES} images. We compress each to ~200 KB and embed
              them directly into your generated site — nothing uploaded to a server.
            </div>
          </button>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="group relative rounded-xl overflow-hidden border border-[#dbe7fa] bg-white"
                >
                  <div className="aspect-[4/3] bg-[#f4f8fe]">
                    <img src={img.dataUri} alt={img.label} className="w-full h-full object-cover" />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white text-[14px] leading-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Remove ${img.label}`}
                  >
                    ×
                  </button>
                  <input
                    type="text"
                    value={img.label}
                    onChange={(e) => relabel(img.id, e.target.value)}
                    placeholder="hero / team / product"
                    className="w-full px-2 py-1.5 text-[11.5px] text-[#12294d] placeholder-[#8ea1c0] bg-white border-t border-[#dbe7fa] focus:outline-none focus:bg-[#f4f8fe]"
                  />
                </div>
              ))}
              {images.length < MAX_IMAGES && (
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={busy}
                  className="aspect-[4/3] rounded-xl border-2 border-dashed border-[#dbe7fa] bg-white hover:border-[#7a58ff] hover:bg-[#f4f0ff] transition-all flex flex-col items-center justify-center gap-1.5 text-[#5f7ba1] hover:text-[#7a58ff]"
                >
                  <span className="text-2xl leading-none">+</span>
                  <span className="text-[11px] font-semibold">Add photo</span>
                </button>
              )}
            </div>
            <div className="text-[11px] text-[#7a8fb8] leading-snug">
              Label each photo with its purpose (e.g.{" "}
              <code className="text-[10.5px] bg-[#f4f8fe] px-1 rounded">hero</code>,{" "}
              <code className="text-[10.5px] bg-[#f4f8fe] px-1 rounded">team</code>,{" "}
              <code className="text-[10.5px] bg-[#f4f8fe] px-1 rounded">product</code>). Promptive
              places them accordingly.
            </div>
          </div>
        )}

        {busy && (
          <div className="mt-2 text-center text-[11.5px] text-[#7a58ff] font-semibold">
            Compressing...
          </div>
        )}
      </div>
    </div>
  );
}

function guessLabel(filename: string, index: number): string {
  const base = filename.replace(/\.[^.]+$/, "").toLowerCase();
  if (/hero|banner|cover/.test(base)) return "hero";
  if (/logo/.test(base)) return "logo";
  if (/team|people|about/.test(base)) return "team";
  if (/product|shot/.test(base)) return "product";
  if (/gallery/.test(base)) return "gallery";
  if (index === 0) return "hero";
  return `photo ${index + 1}`;
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3 p-4 rounded-2xl bg-white border border-[#dbe7fa] shadow-[0_2px_10px_-4px_rgba(52,102,180,0.15)]">
      <div className="text-[11px] font-bold text-[#5f7ba1] uppercase tracking-[0.09em]">
        {title}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

/* ─── Step 4: Generate ─────────────────────────────────────────────── */
function GenerateStep({
  agentStatuses,
  progress,
  generatedPrompt,
  settings,
  isGenerating,
  generatedHtml,
  siteBuildPhase,
  siteBuildError,
}: {
  agentStatuses: Record<string, "pending" | "running" | "done" | "error">;
  progress: number;
  generatedPrompt: import("@/lib/types").GeneratedPrompt | null;
  settings: ProjectSettings;
  isGenerating: boolean;
  generatedHtml: string | null;
  siteBuildPhase: "idle" | "building" | "done" | "error";
  siteBuildError: string | null;
}) {
  const isSiteMode = settings.outputMode === "site";
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  // Rebuild the Blob URL when generatedHtml changes; free the old one.
  useEffect(() => {
    if (!generatedHtml) {
      setPreviewUrl(null);
      return;
    }
    const blob = new Blob([generatedHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [generatedHtml]);

  const copyPrompt = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt.content);
      toast.success("Prompt copied to clipboard!");
    }
  };

  const downloadPrompt = () => {
    if (generatedPrompt) {
      const blob = new Blob([generatedPrompt.content], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${settings.name || "prompt"}.md`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Prompt downloaded!");
    }
  };

  const downloadHtml = () => {
    if (!generatedHtml) return;
    const blob = new Blob([generatedHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadZip = async () => {
    if (!generatedHtml) return;
    try {
      const JSZipMod = await import("jszip");
      const JSZip = JSZipMod.default;
      const zip = new JSZip();
      zip.file("index.html", generatedHtml);
      zip.file(
        "README.md",
        `# ${settings.name || "Site"}\n\nGenerated by Promptive (https://promptive.pl).\n\n## Run locally\n\nOpen \`index.html\` in a browser. Or serve with:\n\n\`\`\`bash\nnpx serve .\n\`\`\`\n\n## Deploy\n\nDrop this folder into Vercel, Netlify, or GitHub Pages — it's a static site.\n`,
      );
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeName =
        (settings.name || "promptive-site")
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, "") || "site";
      a.download = `${safeName}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("ZIP downloaded");
    } catch (e) {
      toast.error("ZIP failed — try the HTML download");
      console.error(e);
    }
  };

  const openInNewTab = () => {
    if (!previewUrl) return;
    window.open(previewUrl, "_blank", "noopener");
  };

  return (
    <div className="h-full flex">
      {/* Left: Agent pipeline */}
      <div className="w-72 flex-shrink-0 border-r border-[#dbe7fa] bg-white flex flex-col">
        <div className="p-4 border-b border-[#dbe7fa]">
          <div className="text-[13px] font-semibold text-[#12294d] mb-1">
            {isSiteMode ? "Building your site" : "AI Agent Pipeline"}
          </div>
          <div className="text-[11.5px] text-[#7a8fb8]">
            {siteBuildPhase === "building"
              ? "Composing HTML..."
              : siteBuildPhase === "done"
                ? "Site ready"
                : generatedPrompt
                  ? "All agents complete"
                  : `${Object.values(agentStatuses).filter((s) => s === "done").length} / ${ALL_AGENTS.length} agents`}
          </div>
          <div className="mt-2.5 progress-bar">
            <motion.div
              className="progress-fill"
              style={{
                width: `${(siteBuildPhase === "done" ? 1 : siteBuildPhase === "building" ? 0.9 : progress) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {ALL_AGENTS.map((agent) => {
            const status = agentStatuses[agent.id] || "pending";
            return (
              <div
                key={agent.id}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-[12.5px]",
                  status === "running"
                    ? "bg-[#f4f0ff] border border-[#dccfff]"
                    : status === "done"
                      ? "bg-[#f4f8fe]"
                      : "opacity-50",
                )}
              >
                <span className="text-sm">{agent.icon}</span>
                <div className="flex-1 min-w-0">
                  <div
                    className={cn(
                      "font-medium truncate",
                      status === "running"
                        ? "text-[#12294d]"
                        : status === "done"
                          ? "text-[#3f5f8e]"
                          : "text-[#8ea1c0]",
                    )}
                  >
                    {agent.name}
                  </div>
                  <div className="text-[10.5px] text-[#8ea1c0] truncate">{agent.role}</div>
                </div>
                {status === "running" && (
                  <div
                    className="w-1.5 h-1.5 rounded-full bg-[#7a58ff] flex-shrink-0"
                    style={{ animation: "agent-pulse 1.5s ease-in-out infinite" }}
                  />
                )}
                {status === "done" && <Check className="w-3 h-3 text-emerald-500 flex-shrink-0" />}
              </div>
            );
          })}
          {isSiteMode && (
            <div
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-[12.5px] mt-2",
                siteBuildPhase === "building"
                  ? "bg-[#f4f0ff] border border-[#dccfff]"
                  : siteBuildPhase === "done"
                    ? "bg-[#f4f8fe]"
                    : "opacity-50",
              )}
            >
              <span className="text-sm">🏗️</span>
              <div className="flex-1 min-w-0">
                <div
                  className={cn(
                    "font-medium truncate",
                    siteBuildPhase === "building"
                      ? "text-[#12294d]"
                      : siteBuildPhase === "done"
                        ? "text-[#3f5f8e]"
                        : "text-[#8ea1c0]",
                  )}
                >
                  Site Builder
                </div>
                <div className="text-[10.5px] text-[#8ea1c0] truncate">
                  Writes the runnable HTML
                </div>
              </div>
              {siteBuildPhase === "building" && (
                <div
                  className="w-1.5 h-1.5 rounded-full bg-[#7a58ff] flex-shrink-0"
                  style={{ animation: "agent-pulse 1.5s ease-in-out infinite" }}
                />
              )}
              {siteBuildPhase === "done" && (
                <Check className="w-3 h-3 text-emerald-500 flex-shrink-0" />
              )}
              {siteBuildPhase === "error" && (
                <span className="text-[10px] text-red-500 font-semibold">ERR</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: preview panel */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {isSiteMode ? (
          /* ─── SITE MODE ────────────────────────────────────────────── */
          <>
            <div className="p-4 border-b border-[#dbe7fa] flex items-center gap-3 flex-shrink-0">
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold text-[#12294d]">
                  {siteBuildPhase === "done" ? "Your site" : "Building your site"}
                </div>
                <div className="flex items-center gap-3 mt-0.5 text-[11.5px] text-[#7a8fb8]">
                  {siteBuildPhase === "done" && generatedHtml ? (
                    <>
                      <span>{(generatedHtml.length / 1024).toFixed(1)} KB</span>
                      <span>•</span>
                      <span>Single file, no build step</span>
                    </>
                  ) : siteBuildPhase === "building" ? (
                    <span>Gemini 2.5 Pro is composing your HTML — up to 45 s.</span>
                  ) : siteBuildPhase === "error" ? (
                    <span className="text-red-500">{siteBuildError || "Build failed"}</span>
                  ) : (
                    <span>Waiting for the agent pipeline to finish first...</span>
                  )}
                </div>
              </div>
              {siteBuildPhase === "done" && generatedHtml && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center bg-[#f4f8fe] rounded-lg p-0.5 border border-[#dbe7fa]">
                    {(["desktop", "tablet", "mobile"] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setViewport(v)}
                        className={cn(
                          "px-2.5 py-1 text-[11px] font-semibold rounded capitalize transition-colors",
                          viewport === v
                            ? "bg-white text-[#12294d] shadow-sm"
                            : "text-[#5f7ba1] hover:text-[#12294d]",
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <Button variant="secondary" size="sm" onClick={openInNewTab}>
                    Open ↗
                  </Button>
                  <Button variant="secondary" size="sm" onClick={downloadHtml}>
                    HTML
                  </Button>
                  <Button
                    variant="gradient"
                    size="sm"
                    onClick={downloadZip}
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                  >
                    Download ZIP
                  </Button>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-hidden bg-[#eef5ff] flex items-center justify-center p-4">
              {siteBuildPhase === "done" && previewUrl ? (
                <div
                  className={cn(
                    "bg-white shadow-2xl transition-all mx-auto h-full overflow-hidden rounded-xl",
                    viewport === "desktop" && "w-full max-w-[1400px]",
                    viewport === "tablet" && "w-[820px] max-w-full",
                    viewport === "mobile" && "w-[400px] max-w-full",
                  )}
                >
                  <iframe
                    src={previewUrl}
                    title="Site preview"
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    className="w-full h-full border-0"
                  />
                </div>
              ) : siteBuildPhase === "error" ? (
                <div className="text-center max-w-md">
                  <div className="text-4xl mb-3">😬</div>
                  <div className="text-[15px] font-semibold text-[#12294d] mb-2">
                    Site build failed
                  </div>
                  <div className="text-[13px] text-[#5f7ba1]">
                    {siteBuildError || "The model didn't return valid HTML."} You can still export
                    the prompt from the panel on the left.
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-14 h-14 rounded-full border-2 border-[#dbe7fa] border-t-[#7a58ff] mx-auto"
                  />
                  <div>
                    <div className="text-[14px] font-medium text-[#3f5f8e]">
                      {siteBuildPhase === "building"
                        ? "Composing your site..."
                        : "Preparing the brief..."}
                    </div>
                    <div className="text-[12px] text-[#7a8fb8] mt-1">
                      Agents plan the design, Gemini writes the HTML.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          /* ─── PROMPT MODE (original) ─────────────────────────────── */
          <>
            {generatedPrompt ? (
              <>
                <div className="p-4 border-b border-[#dbe7fa] flex items-center gap-3 flex-shrink-0">
                  <div className="flex-1 min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#12294d]">
                      Generated Prompt
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-[11.5px] text-[#7a8fb8]">
                      <span>{generatedPrompt.wordCount.toLocaleString()} words</span>
                      <span>•</span>
                      <span>~{(generatedPrompt.tokenEstimate / 1000).toFixed(1)}K tokens</span>
                      <span>•</span>
                      <span className="text-emerald-500">
                        Quality: {generatedPrompt.qualityScore}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={downloadPrompt}>
                      Download .md
                    </Button>
                    <Button
                      variant="gradient"
                      size="sm"
                      onClick={copyPrompt}
                      icon={<Sparkles className="w-3.5 h-3.5" />}
                    >
                      Copy Prompt
                    </Button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 bg-[#eef5ff]">
                  <pre className="prompt-display">{generatedPrompt.content}</pre>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 rounded-full border-2 border-[#dbe7fa] border-t-[#7a58ff] mx-auto"
                  />
                  <div>
                    <div className="text-[14px] font-medium text-[#3f5f8e]">
                      Generating your prompt...
                    </div>
                    <div className="text-[12px] text-[#7a8fb8] mt-1">
                      AI agents are working on your project
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
