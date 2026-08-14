"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2,
  Copy,
  Download,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { generateCustomPrompt, type CustomPromptForm } from "@/lib/custom-generator";
import { useForgeBrief } from "@/lib/forge-brief";

// ── Constants ──────────────────────────────────────────────────────

const STEP_TITLES = [
  "Purpose & Goal",
  "AI Role & Context",
  "Audience & Problem",
  "Tone & Style",
  "Output Format",
  "Content Rules",
  "References",
  "Final Details",
];

const CATEGORIES = [
  "Code & Development",
  "Content Writing",
  "Image / Art Generation",
  "Research",
  "Data Analysis",
  "Business Strategy",
  "Marketing & SEO",
  "Creative Writing",
  "Education & Tutoring",
  "Translation",
  "Debugging",
  "Customer Support",
  "Other",
];

const AI_TOOLS = [
  "Claude",
  "ChatGPT",
  "GPT-4o",
  "Gemini",
  "Copilot",
  "Midjourney",
  "DALL-E 3",
  "Stable Diffusion",
  "Other",
];

const DOMAINS = [
  "Technology",
  "Marketing",
  "Finance",
  "Healthcare",
  "Education",
  "Legal",
  "Creative Arts",
  "Science",
  "E-Commerce",
  "Gaming",
  "Real Estate",
  "HR & Recruitment",
  "Other",
];

const TONES = [
  "Professional",
  "Casual & Friendly",
  "Technical",
  "Creative",
  "Authoritative",
  "Humorous",
  "Empathetic",
  "Neutral",
  "Formal",
  "Inspirational",
  "Direct & Blunt",
];

const COMM_STYLES = [
  "Detailed & comprehensive",
  "Concise & direct",
  "Step-by-step guide",
  "Think out loud / chain-of-thought",
  "Bullet points only",
  "Narrative / storytelling",
  "Q&A format",
  "Mixed",
];

const LANG_LEVELS = [
  "Simple — anyone can understand",
  "Standard — educated general audience",
  "Expert / Technical — domain professionals only",
];

const OUTPUT_FORMATS = [
  "Plain text",
  "Markdown with headers",
  "Code only",
  "HTML / CSS",
  "JSON / XML",
  "Table",
  "Numbered list",
  "Bullet points",
  "Essay structure",
  "Script / Dialogue",
  "Email format",
  "Social media post",
];

const RESPONSE_LENGTHS = [
  "Very short (under 100 words)",
  "Short (100–300 words)",
  "Medium (300–700 words)",
  "Long (700–1500 words)",
  "Very long (1500+ words)",
  "As long as needed",
];

const LANGUAGES = [
  "English",
  "Polish",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Dutch",
  "Russian",
  "Japanese",
  "Chinese",
  "Other",
];

const REQUIREMENTS = [
  "Be strictly factual",
  "Cite sources / evidence",
  "Show concrete examples",
  "Offer multiple alternatives",
  "Use analogies & metaphors",
  "Avoid technical jargon",
  "No filler / padding text",
  "Be highly creative",
  "Stay tightly focused",
  "Include warnings / caveats",
  "Add counterarguments",
  "Use humor where fitting",
  "Include a summary at the end",
  "Start with a hook",
  "Use active voice only",
];

const INITIAL: CustomPromptForm = {
  category: "",
  goal: "",
  aiTool: "",
  aiRole: "",
  context: "",
  domain: "",
  audience: "",
  problem: "",
  useCase: "",
  tone: "",
  commStyle: "",
  langLevel: "",
  outputFormat: "",
  responseLength: "",
  language: "English",
  mustInclude: "",
  mustAvoid: "",
  requirements: [],
  exampleOutput: "",
  styleRef: "",
  keywords: "",
  avoidKeywords: "",
  creativity: 3,
  depth: 3,
  promptName: "",
  additionalInstructions: "",
};

// ── Sub-components ─────────────────────────────────────────────────

function Pill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-all border ${
        active
          ? "bg-violet-500/20 border-violet-400/45 text-[#12294d]"
          : "border-white/8 bg-white/4 text-white/50 hover:bg-white/7 hover:text-white/75 hover:border-white/15"
      }`}
    >
      {label}
    </button>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        <span className="text-[11.5px] font-semibold text-white/50 uppercase tracking-[0.07em]">
          {label}
        </span>
        {required && <span className="text-white/50 text-[11px]">*</span>}
        {hint && <span className="text-[11px] text-white/28 ml-1">— {hint}</span>}
      </div>
      {children}
    </div>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl bg-white/4 border border-white/8 text-[13.5px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all"
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full px-3.5 py-2.5 rounded-xl bg-white/4 border border-white/8 text-[13.5px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-400/50 focus:shadow-[0_0_0_4px_rgba(59,130,246,0.15)] focus:bg-white/6 transition-all resize-none"
    />
  );
}

function Slider({
  value,
  onChange,
  min = 1,
  max = 5,
  labels,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  labels: string[];
}) {
  return (
    <div className="space-y-2">
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-violet-500"
      />
      <div className="flex justify-between">
        {labels.map((l, i) => (
          <span
            key={i}
            className={`text-[10.5px] transition-colors ${value === i + min ? "text-white/80 font-semibold" : "text-white/25"}`}
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────

export function CustomPromptPage() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<CustomPromptForm>(INITIAL);
  const [generated, setGenerated] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Pre-fill from Forge chat brief. Only known form keys are applied.
  useForgeBrief<Partial<CustomPromptForm> & { description?: string }>("custom", (payload) => {
    setForm((f) => {
      const patch: Partial<CustomPromptForm> = {};
      // Map: "description" from Forge → goal (the main field)
      if (payload.goal) patch.goal = payload.goal;
      else if (payload.description) patch.goal = payload.description;
      for (const k of ["category", "aiTool"] as (keyof CustomPromptForm)[]) {
        const v = (payload as Record<string, unknown>)[k];
        if (typeof v === "string" && v) (patch as Record<string, unknown>)[k] = v;
      }
      return { ...f, ...patch };
    });
  });

  const set = <K extends keyof CustomPromptForm>(k: K, v: CustomPromptForm[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const toggleMulti = (k: "requirements", v: string) => {
    const arr = form[k];
    set(k, arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const goNext = async () => {
    if (step < STEP_TITLES.length - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      setGenerating(true);
      await new Promise((r) => setTimeout(r, 1400));
      setGenerated(generateCustomPrompt(form));
      setGenerating(false);
    }
  };

  const goBack = () => {
    if (generated) {
      setGenerated(null);
      return;
    }
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const copy = () => {
    if (!generated) return;
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    if (!generated) return;
    const blob = new Blob([generated], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${form.promptName?.trim() || "custom-prompt"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setForm(INITIAL);
    setGenerated(null);
    setStep(0);
  };

  const isStepValid = () => {
    if (step === 0) return form.goal.trim().length > 0;
    return true;
  };

  const progress = generated ? 100 : Math.round(((step + 1) / STEP_TITLES.length) * 100);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 28 : -28, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d < 0 ? 28 : -28, opacity: 0 }),
  };

  const renderStep = () => {
    switch (step) {
      // ── Step 0: Purpose & Goal ────────────────────────────────────
      case 0:
        return (
          <div className="space-y-6">
            <Field label="Prompt Category" hint="what type of task is this?">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <Pill
                    key={c}
                    label={c}
                    active={form.category === c}
                    onClick={() => set("category", form.category === c ? "" : c)}
                  />
                ))}
              </div>
            </Field>

            <Field label="What should the AI do?" required hint="describe the task in detail">
              <TextArea
                value={form.goal}
                onChange={(v) => set("goal", v)}
                rows={4}
                placeholder="e.g. Write a detailed product description for a luxury skincare serum targeting women aged 30–50. Highlight ingredients, benefits, and emotional appeal..."
              />
            </Field>

            <Field label="Which AI tool will you use?">
              <div className="flex flex-wrap gap-2">
                {AI_TOOLS.map((t) => (
                  <Pill
                    key={t}
                    label={t}
                    active={form.aiTool === t}
                    onClick={() => set("aiTool", form.aiTool === t ? "" : t)}
                  />
                ))}
              </div>
            </Field>
          </div>
        );

      // ── Step 1: AI Role & Context ─────────────────────────────────
      case 1:
        return (
          <div className="space-y-6">
            <Field label="AI Role" hint="the AI will 'act as' this persona">
              <TextInput
                value={form.aiRole}
                onChange={(v) => set("aiRole", v)}
                placeholder="e.g. Senior UX Designer, Expert Python Developer, Experienced Marketing Strategist..."
              />
            </Field>

            <Field label="Background & Context" hint="what should the AI know before starting?">
              <TextArea
                value={form.context}
                onChange={(v) => set("context", v)}
                rows={4}
                placeholder="e.g. Our company is a B2B SaaS startup focused on HR automation. We are launching a new feature for small teams under 20 people. The competition includes Notion and Monday.com..."
              />
            </Field>

            <Field label="Domain / Industry">
              <div className="flex flex-wrap gap-2">
                {DOMAINS.map((d) => (
                  <Pill
                    key={d}
                    label={d}
                    active={form.domain === d}
                    onClick={() => set("domain", form.domain === d ? "" : d)}
                  />
                ))}
              </div>
            </Field>
          </div>
        );

      // ── Step 2: Audience & Problem ────────────────────────────────
      case 2:
        return (
          <div className="space-y-6">
            <Field label="Target Audience" hint="who will read or use the AI's output?">
              <TextInput
                value={form.audience}
                onChange={(v) => set("audience", v)}
                placeholder="e.g. Non-technical startup founders, aged 25–40, who are already using CRM tools..."
              />
            </Field>

            <Field label="Problem to Solve" hint="what challenge does this address?">
              <TextArea
                value={form.problem}
                onChange={(v) => set("problem", v)}
                rows={3}
                placeholder="e.g. Users struggle to write engaging cold emails that get replies. They lack copywriting skills and time to research prospects..."
              />
            </Field>

            <Field label="Expected Use Case" hint="how will the output be used?">
              <TextInput
                value={form.useCase}
                onChange={(v) => set("useCase", v)}
                placeholder="e.g. The result will be published directly on our website product page, reviewed by no one..."
              />
            </Field>

            <Field label="Success Criteria" hint="what does a perfect response look like?">
              <TextInput
                value={form.styleRef}
                onChange={(v) => set("styleRef", v)}
                placeholder="e.g. If a non-developer can understand it in 2 minutes, it's successful..."
              />
            </Field>
          </div>
        );

      // ── Step 3: Tone & Style ──────────────────────────────────────
      case 3:
        return (
          <div className="space-y-6">
            <Field label="Tone of Voice">
              <div className="flex flex-wrap gap-2">
                {TONES.map((t) => (
                  <Pill
                    key={t}
                    label={t}
                    active={form.tone === t}
                    onClick={() => set("tone", form.tone === t ? "" : t)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Communication Style">
              <div className="flex flex-wrap gap-2">
                {COMM_STYLES.map((s) => (
                  <Pill
                    key={s}
                    label={s}
                    active={form.commStyle === s}
                    onClick={() => set("commStyle", form.commStyle === s ? "" : s)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Language Complexity Level">
              <div className="flex flex-wrap gap-2">
                {LANG_LEVELS.map((l) => (
                  <Pill
                    key={l}
                    label={l}
                    active={form.langLevel === l}
                    onClick={() => set("langLevel", form.langLevel === l ? "" : l)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Perspective / Voice" hint="who is speaking?">
              <TextInput
                value={form.useCase}
                onChange={(v) => set("useCase", v)}
                placeholder="e.g. First person (I), second person (you), third person (they), brand voice..."
              />
            </Field>
          </div>
        );

      // ── Step 4: Output Format ─────────────────────────────────────
      case 4:
        return (
          <div className="space-y-6">
            <Field label="Output Format">
              <div className="flex flex-wrap gap-2">
                {OUTPUT_FORMATS.map((f) => (
                  <Pill
                    key={f}
                    label={f}
                    active={form.outputFormat === f}
                    onClick={() => set("outputFormat", form.outputFormat === f ? "" : f)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Response Length">
              <div className="flex flex-wrap gap-2">
                {RESPONSE_LENGTHS.map((l) => (
                  <Pill
                    key={l}
                    label={l}
                    active={form.responseLength === l}
                    onClick={() => set("responseLength", form.responseLength === l ? "" : l)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Response Language">
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <Pill
                    key={l}
                    label={l}
                    active={form.language === l}
                    onClick={() => set("language", l)}
                  />
                ))}
              </div>
            </Field>

            <Field label="Structure Requirements" hint="sections, headers, specific layout?">
              <TextArea
                value={form.mustInclude}
                onChange={(v) => set("mustInclude", v)}
                rows={2}
                placeholder="e.g. Always start with an executive summary. Then: Problem → Solution → Benefits → CTA. End with a FAQ section..."
              />
            </Field>
          </div>
        );

      // ── Step 5: Content Rules ─────────────────────────────────────
      case 5:
        return (
          <div className="space-y-6">
            <Field label="Must Always Include" hint="non-negotiable content requirements">
              <TextArea
                value={form.mustInclude}
                onChange={(v) => set("mustInclude", v)}
                rows={3}
                placeholder="e.g. Always include at least 3 concrete examples&#10;Always end with a clear call-to-action&#10;Always mention pricing transparency..."
              />
            </Field>

            <Field label="Must Always Avoid" hint="things the AI should never do or say">
              <TextArea
                value={form.mustAvoid}
                onChange={(v) => set("mustAvoid", v)}
                rows={3}
                placeholder="e.g. Never use passive voice&#10;Never make unverifiable claims&#10;Never mention competitor names&#10;Never use filler phrases like 'In today's world'..."
              />
            </Field>

            <Field label="Quality Requirements" hint="select all that apply">
              <div className="flex flex-wrap gap-2">
                {REQUIREMENTS.map((r) => (
                  <Pill
                    key={r}
                    label={r}
                    active={form.requirements.includes(r)}
                    onClick={() => toggleMulti("requirements", r)}
                  />
                ))}
              </div>
            </Field>
          </div>
        );

      // ── Step 6: References ────────────────────────────────────────
      case 6:
        return (
          <div className="space-y-6">
            <Field
              label="Example of Perfect Output"
              hint="paste an ideal response as reference (optional)"
            >
              <TextArea
                value={form.exampleOutput}
                onChange={(v) => set("exampleOutput", v)}
                rows={5}
                placeholder="Paste here an example of exactly the kind of response you want the AI to produce. This is the most powerful way to guide output quality..."
              />
            </Field>

            <Field label="Writing Style Reference" hint="write like X, in the style of Y">
              <TextInput
                value={form.styleRef}
                onChange={(v) => set("styleRef", v)}
                placeholder="e.g. Write like Paul Graham's essays — clear, direct, with strong opinions. Or: in the style of Apple product descriptions..."
              />
            </Field>

            <Field label="Keywords to Include" hint="comma-separated">
              <TextInput
                value={form.keywords}
                onChange={(v) => set("keywords", v)}
                placeholder="e.g. innovation, customer-first, ROI, scalable, seamless..."
              />
            </Field>

            <Field label="Keywords / Phrases to Avoid" hint="comma-separated">
              <TextInput
                value={form.avoidKeywords}
                onChange={(v) => set("avoidKeywords", v)}
                placeholder="e.g. synergy, leverage, paradigm shift, utilize, very unique..."
              />
            </Field>
          </div>
        );

      // ── Step 7: Final Details ──────────────────────────────────────
      case 7:
        return (
          <div className="space-y-7">
            <Field label="Creativity Level" hint="how inventive should the AI be?">
              <Slider
                value={form.creativity}
                onChange={(v) => set("creativity", v)}
                labels={["Factual", "Grounded", "Balanced", "Creative", "Bold"]}
              />
            </Field>

            <Field label="Response Depth" hint="how thorough should the answer be?">
              <Slider
                value={form.depth}
                onChange={(v) => set("depth", v)}
                labels={["Surface", "Overview", "Solid", "In-depth", "Exhaustive"]}
              />
            </Field>

            <Field label="Additional Instructions" hint="anything else the AI should know?">
              <TextArea
                value={form.additionalInstructions}
                onChange={(v) => set("additionalInstructions", v)}
                rows={3}
                placeholder="e.g. If unsure about something, ask before answering. Always offer to iterate. Suggest improvements to the task if you see a better approach..."
              />
            </Field>

            <Field label="Prompt Name" hint="for your records (optional)">
              <TextInput
                value={form.promptName}
                onChange={(v) => set("promptName", v)}
                placeholder="e.g. Product launch email, Technical documentation prompt..."
              />
            </Field>
          </div>
        );

      default:
        return null;
    }
  };

  // ── Generating overlay ──────────────────────────────────────────────

  if (generating) {
    return (
      <div className="flex flex-col h-full">
        <Header title="Custom Prompt" subtitle="Projects" />
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-5"
          >
            <div
              className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #60a5fa, #2563eb)" }}
            >
              <Wand2 className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div>
              <div className="text-[15px] font-semibold text-white/85 mb-1">
                Building your prompt…
              </div>
              <div className="text-[13px] text-white/35">
                Assembling all your answers into a perfect AI prompt
              </div>
            </div>
            <div className="w-48 mx-auto h-1 rounded-full bg-white/8 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Result screen ──────────────────────────────────────────────────

  if (generated) {
    const wordCount = generated.split(/\s+/).filter(Boolean).length;
    return (
      <div className="flex flex-col h-full">
        <Header title="Custom Prompt" subtitle="Projects" />
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto space-y-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-5 h-5 rounded-md flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #60a5fa, #2563eb)" }}
                  >
                    <Wand2 className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-[11.5px] font-semibold text-violet-300 uppercase tracking-[0.07em]">
                    Prompt ready
                  </span>
                </div>
                <h2 className="text-[18px] font-bold text-white/90 tracking-[-0.02em]">
                  {form.promptName?.trim() || "Your Custom AI Prompt"}
                </h2>
                <div className="text-[12px] text-white/35 mt-0.5">
                  {wordCount} words · ready to copy
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/4 hover:bg-white/7 text-[12.5px] text-white/50 hover:text-white/75 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  New prompt
                </button>
                <button
                  onClick={download}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 bg-white/4 hover:bg-white/7 text-[12.5px] text-white/50 hover:text-white/75 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button
                  onClick={copy}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12.5px] font-semibold transition-all ${
                    copied
                      ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-300"
                      : "bg-[linear-gradient(135deg,#60a5fa,#2563eb)] text-white hover:bg-[linear-gradient(135deg,#7db8fd,#2f6ff0)]"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy prompt
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Prompt box */}
            <div className="relative rounded-2xl border border-white/8 bg-[#eef5ff] overflow-hidden">
              <div className="h-px w-full bg-white/10" />
              <pre className="p-5 text-[13px] text-white/75 leading-relaxed whitespace-pre-wrap font-mono overflow-x-auto">
                {generated}
              </pre>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Category", value: form.category || "General" },
                { label: "AI Tool", value: form.aiTool || "Any" },
                { label: "Language", value: form.language || "English" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/6 bg-white/2 p-3 text-center"
                >
                  <div className="text-[10.5px] text-white/30 uppercase tracking-[0.07em] mb-0.5">
                    {label}
                  </div>
                  <div className="text-[13px] font-medium text-white/65 truncate">{value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Step form ──────────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full">
      <h1 className="sr-only">Custom AI Prompt Builder — Guided Q&A</h1>
      <Header title="Custom Prompt" subtitle="Projects" />

      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #60a5fa, #2563eb)" }}
                >
                  <Wand2 className="w-3 h-3 text-white" />
                </div>
                <span className="text-[12px] font-semibold text-white/60 uppercase tracking-[0.07em]">
                  Step {step + 1} of {STEP_TITLES.length}
                </span>
              </div>
              <span className="text-[11.5px] text-white/30">{progress}%</span>
            </div>
            <div className="h-1 rounded-full bg-white/6 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #60a5fa, #2563eb)" }}
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
            {/* Step dots */}
            <div className="flex items-center gap-1.5 mt-2.5">
              {STEP_TITLES.map((t, i) => (
                <div
                  key={i}
                  title={t}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    i < step ? "bg-violet-500/60" : i === step ? "bg-violet-400" : "bg-white/8"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step title */}
          <div className="mb-5">
            <h2 className="text-[20px] font-bold text-white/90 tracking-[-0.02em]">
              {STEP_TITLES[step]}
            </h2>
            <p className="text-[13px] text-white/35 mt-0.5">
              {
                [
                  "What do you want the AI to do and which tool are you using?",
                  "Give the AI a role and background knowledge to work with.",
                  "Who is this for and what problem are you solving?",
                  "How should the AI communicate? Tone, style, and language level.",
                  "What format and length should the response be?",
                  "What must the AI always include or avoid?",
                  "Add examples or references to guide quality.",
                  "Final adjustments — creativity, depth, and extra instructions.",
                ][step]
              }
            </p>
          </div>

          {/* Animated step content */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/5">
            <button
              onClick={goBack}
              disabled={step === 0}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                step === 0
                  ? "opacity-0 pointer-events-none"
                  : "border border-white/10 bg-white/4 text-white/55 hover:bg-white/7 hover:text-white/80"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            <div className="text-[11.5px] text-white/25">{STEP_TITLES[step]}</div>

            <button
              onClick={goNext}
              disabled={!isStepValid()}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                !isStepValid()
                  ? "bg-white/6 text-white/25 cursor-not-allowed"
                  : step === STEP_TITLES.length - 1
                    ? "bg-[linear-gradient(135deg,#60a5fa,#2563eb)] text-white hover:bg-[linear-gradient(135deg,#7db8fd,#2f6ff0)]"
                    : "bg-[linear-gradient(135deg,#60a5fa,#2563eb)] text-white hover:bg-[linear-gradient(135deg,#7db8fd,#2f6ff0)]"
              }`}
            >
              {step === STEP_TITLES.length - 1 ? (
                <>
                  <Sparkles className="w-3.5 h-3.5" /> Generate Prompt
                </>
              ) : (
                <>
                  Next <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
