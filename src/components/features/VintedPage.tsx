"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  Image as ImageIcon,
  X,
  Copy,
  Check,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Download,
  Wand2,
  Tag,
  AlertCircle,
  DollarSign,
  Hash,
  FileText,
  Type,
  ShieldCheck,
  Lock,
  Zap,
  Gift,
} from "lucide-react";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { useAuthStore } from "@/lib/store/authStore";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import {
  VintedBrand,
  VintedMark,
  VINTED_COLOR,
  VINTED_COLOR_DARK,
} from "@/components/ui/BrandLogos";
import { generateVintedPrompt, type VintedInput, type VintedMode } from "@/lib/vinted-generator";
import { VintedTips } from "@/components/features/VintedTips";

// ─── Types ────────────────────────────────────────────────────────────────────
interface UploadedImage {
  id: string;
  name: string;
  url: string;
  size: number;
  file: File;
}

interface GeneratedListing {
  title: string;
  description: string;
  hashtags: string[];
  suggestedPriceMin: number | null;
  suggestedPriceMax: number | null;
  detectedCondition: string;
  detectedCategory: string;
  detectedBrand: string;
  currency: string;
  language: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const MAX_FILES = 12;
const MAX_FILE_MB = 15;
const ACCEPTED =
  "image/png,image/jpeg,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif";
const IMAGE_EXT_RE = /\.(jpe?g|png|webp|heic|heif)$/i;

const BACKGROUND_STYLES = [
  "Clean off-white studio (#F7F5F1)",
  "Warm beige linen texture",
  "White Carrara marble slab",
  "Light oak wood floor",
  "Neutral concrete surface",
  "Soft pastel pink backdrop",
  "Minimalist black studio",
  "Natural cotton fabric",
];

const LANGUAGES = [
  "English",
  "Polish",
  "German",
  "French",
  "Italian",
  "Spanish",
  "Dutch",
  "Portuguese",
  "Czech",
  "Lithuanian",
];
const CONDITIONS = ["New with tags", "New without tags", "Very good", "Good", "Satisfactory"];
const ASPECTS = [
  "1:1 square (1080×1080)",
  "3:4 portrait (1080×1440)",
  "4:5 portrait (1080×1350)",
  "9:16 story (1080×1920)",
];

// ─── Styles ───────────────────────────────────────────────────────────────────
const inputClass =
  "w-full bg-[linear-gradient(160deg,#f3f9ff,#e9f3ff)] border border-violet-300/15 rounded-2xl px-4 py-3 text-[13px] text-white/90 placeholder:text-white/30 focus:outline-none focus:border-violet-300/45 focus:shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),0_0_0_4px_rgba(59,130,246,0.18)] shadow-[inset_0_3px_8px_rgba(88,132,190,0.55),inset_0_-1px_0_rgba(255,255,255,0.04)] transition-all resize-none";

// ─── Mode picker ──────────────────────────────────────────────────────────────
function ModePicker({ onPick }: { onPick: (mode: VintedMode) => void }) {
  const { currentUser, openPlanGate } = useAuthStore();
  const plan = currentUser?.plan ?? "free";
  const canPower = plan === "pro" || plan === "max";
  const gateOrGo = (href: string) => (e: React.MouseEvent) => {
    if (!canPower) {
      e.preventDefault();
      openPlanGate();
    } else {
      /* let the link work */ void href;
    }
  };
  const modes: {
    id: VintedMode;
    icon: React.ReactNode;
    title: string;
    desc: string;
    steps: string[];
    badge: string;
  }[] = [
    {
      id: "listing",
      icon: <Tag className="w-5 h-5 text-white" />,
      title: "Title & Description Generator",
      desc: "Upload photos → get a ready-to-paste Vinted title, description, hashtags, and price. No copying to ChatGPT.",
      steps: [
        "Upload photos of the item (front, back, label, defects)",
        "Promptive's AI reads your photos and writes the listing",
        "Copy the title, description, and hashtags straight into Vinted",
      ],
      badge: "AI writes it for you",
    },
    {
      id: "background",
      icon: <Wand2 className="w-5 h-5 text-white" />,
      title: "Background Modifier",
      desc: "Turn cluttered phone photos into clean studio-quality shots. Get an image-gen prompt for Gemini (free) or ChatGPT that returns edited photos, not text.",
      steps: [
        "Upload your product photos & pick a background",
        "Copy the prompt & paste it into gemini.google.com with your photos",
        "Get back edited photos with the new background — save & upload to Vinted",
      ],
      badge: "Prompt for image-gen AI",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 border"
          style={{ borderColor: `${VINTED_COLOR}30`, background: `${VINTED_COLOR}10` }}
        >
          <VintedMark size={14} />
          <span
            className="text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: VINTED_COLOR }}
          >
            Free · Unlimited · No sign-up
          </span>
        </div>
        <h1 className="text-[26px] font-black text-white tracking-[-0.03em] mb-2 flex items-center justify-center gap-2 flex-wrap">
          <VintedBrand className="text-[26px]" /> Seller Toolkit
        </h1>
        <p className="text-[13px] text-white/45 max-w-md mx-auto">
          Two free tools to sell faster on Vinted. AI listing writer and photo prompt generator —
          pick one below.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4">
        {modes.map((mode, idx) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + idx * 0.05 }}
            onClick={() => onPick(mode.id)}
            className="group text-left rounded-2xl border overflow-hidden transition-all hover:scale-[1.01] hover:-translate-y-0.5 flex flex-col"
            style={{
              borderColor: `${VINTED_COLOR}22`,
              background: `linear-gradient(180deg, ${VINTED_COLOR}0c 0%, transparent 100%)`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = `${VINTED_COLOR}50`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${VINTED_COLOR}22`;
            }}
          >
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
                    boxShadow: `0 0 20px ${VINTED_COLOR}40`,
                  }}
                >
                  {mode.icon}
                </div>
                <div className="flex-1">
                  <div className="text-[14.5px] font-bold text-white tracking-[-0.01em]">
                    {mode.title}
                  </div>
                  <div
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: VINTED_COLOR }}
                  >
                    {mode.badge}
                  </div>
                </div>
              </div>
              <p className="text-[12.5px] text-white/60 leading-relaxed mb-4">{mode.desc}</p>
              <ol className="space-y-1.5">
                {mode.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11.5px] text-white/45">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-[9.5px] font-bold flex-shrink-0 mt-0.5"
                      style={{ background: `${VINTED_COLOR}18`, color: VINTED_COLOR }}
                    >
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="flex-1 min-h-4" />
              <div
                className="h-9 rounded-lg flex items-center justify-center text-[12px] font-semibold transition-all"
                style={{ background: `${VINTED_COLOR}12`, color: VINTED_COLOR }}
              >
                Start →
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Batch mode promo — Pro / Max */}
      <motion.a
        href="/vinted/batch"
        onClick={gateOrGo("/vinted/batch")}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-4 flex items-center gap-3 p-4 rounded-2xl border transition-all hover:scale-[1.005]"
        style={{
          borderColor: `${VINTED_COLOR}35`,
          background: `linear-gradient(90deg, ${VINTED_COLOR}18 0%, transparent 70%)`,
        }}
      >
        <ClayIcon icon={Zap} tone="mint" size="lg" />
        <div className="flex-1 min-w-0">
          <div className="text-[13.5px] font-bold text-white flex items-center gap-2 flex-wrap">
            Batch mode
            <span
              className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded flex items-center gap-0.5"
              style={{
                background: canPower ? `${VINTED_COLOR}30` : "rgba(251,191,36,0.15)",
                color: canPower ? VINTED_COLOR : "#fbbf24",
              }}
            >
              {!canPower && <Lock className="w-2.5 h-2.5" strokeWidth={3} />}
              Pro
            </span>
          </div>
          <div className="text-[11.5px] text-white/50 mt-0.5">
            Add up to 10 items at once — AI generates every listing in one run. Perfect for evening
            restock sessions.
          </div>
        </div>
        <div
          className="text-[11px] font-semibold flex-shrink-0"
          style={{ color: canPower ? VINTED_COLOR : "#fbbf24" }}
        >
          {canPower ? "Try →" : "Upgrade →"}
        </div>
      </motion.a>

      {/* Wrapped promo — Pro / Max */}
      <motion.a
        href="/vinted/wrapped"
        onClick={gateOrGo("/vinted/wrapped")}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="mt-4 flex items-center gap-3 p-4 rounded-2xl border transition-all hover:scale-[1.005]"
        style={{
          borderColor: `${VINTED_COLOR}35`,
          background: `linear-gradient(90deg, ${VINTED_COLOR}18 0%, transparent 70%)`,
        }}
      >
        <ClayIcon icon={Gift} tone="rose" size="lg" />
        <div className="flex-1 min-w-0">
          <div className="text-[13.5px] font-bold text-white flex items-center gap-2 flex-wrap">
            Vinted Wrapped
            <span
              className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded flex items-center gap-0.5"
              style={{
                background: canPower ? `${VINTED_COLOR}30` : "rgba(251,191,36,0.15)",
                color: canPower ? VINTED_COLOR : "#fbbf24",
              }}
            >
              {!canPower && <Lock className="w-2.5 h-2.5" strokeWidth={3} />}
              Pro
            </span>
          </div>
          <div className="text-[11.5px] text-white/50">
            Your seller year in review — like Spotify Wrapped, but for Vinted. See how you rank
            nationally.
          </div>
        </div>
        <div
          className="text-[12px] font-semibold flex-shrink-0"
          style={{ color: canPower ? VINTED_COLOR : "#fbbf24" }}
        >
          {canPower ? "Try it →" : "Upgrade →"}
        </div>
      </motion.a>

      <div className="mt-4 p-4 rounded-xl border border-white/6 bg-white/2 text-[11.5px] text-white/45 leading-relaxed">
        <div className="font-semibold text-white/70 mb-1">How it works</div>
        The <strong>Listing Generator</strong> reads your product photos with AI and writes a full
        Vinted listing (title, description, hashtags, price) — you paste directly into Vinted. The{" "}
        <strong>Background Modifier</strong> gives you a tuned prompt for ChatGPT/Gemini to retouch
        photos, because photo generation needs a separate model. Both tools are free and unlimited,
        no account needed.
      </div>
    </div>
  );
}

// ─── Image uploader ───────────────────────────────────────────────────────────
function ImageUploader({
  images,
  setImages,
}: {
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | File[]) => {
    setError(null);
    const arr = Array.from(files);
    const remaining = MAX_FILES - images.length;
    if (remaining <= 0) {
      setError(`Maximum ${MAX_FILES} photos.`);
      return;
    }
    const accepted: UploadedImage[] = [];
    for (const file of arr.slice(0, remaining)) {
      const looksLikeImage =
        file.type.startsWith("image/") || (!file.type && IMAGE_EXT_RE.test(file.name));
      if (!looksLikeImage) {
        setError("Only image files are allowed.");
        continue;
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`Each photo must be under ${MAX_FILE_MB} MB — "${file.name}" is too large.`);
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        url: URL.createObjectURL(file),
        size: file.size,
        file,
      });
    }
    if (accepted.length) setImages((prev) => [...prev, ...accepted]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((i) => i.id !== id);
    });
  };

  useEffect(() => {
    return () => {
      images.forEach((i) => URL.revokeObjectURL(i.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all",
          dragOver
            ? "border-white/40 bg-white/5"
            : "border-white/12 hover:border-white/25 bg-white/2",
        )}
        style={
          dragOver ? { borderColor: VINTED_COLOR, background: `${VINTED_COLOR}08` } : undefined
        }
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED}
          multiple
          className="hidden"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
        />
        <div
          className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center"
          style={{ background: `${VINTED_COLOR}18` }}
        >
          <Upload className="w-5 h-5" style={{ color: VINTED_COLOR }} />
        </div>
        <div className="text-[13.5px] font-semibold text-white/85 mb-1">
          Drop photos here or click to browse
        </div>
        <div className="text-[11.5px] text-white/40">
          Up to {MAX_FILES} images · JPG / PNG / WebP / HEIC · max {MAX_FILE_MB} MB each
        </div>
      </div>

      {error && (
        <div className="mt-3 p-3 rounded-lg border border-red-500/25 bg-red-500/8 text-[12px] text-red-300">
          {error}
        </div>
      )}

      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative group aspect-square rounded-lg overflow-hidden border border-white/10 bg-black"
            >
              <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(img.id);
                }}
                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove photo"
              >
                <X className="w-3 h-3" />
              </button>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-[9px] text-white/85 truncate">{img.name}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Background mode form ────────────────────────────────────────────────────
function BackgroundForm({
  input,
  setInput,
}: {
  input: VintedInput;
  setInput: React.Dispatch<React.SetStateAction<VintedInput>>;
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
          Target background style
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {BACKGROUND_STYLES.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setInput((v) => ({ ...v, backgroundStyle: style }))}
              className={cn(
                "px-3 py-1.5 rounded-full text-[11.5px] border transition-all",
                input.backgroundStyle === style
                  ? "text-white font-medium"
                  : "bg-white/4 border-white/10 text-white/50 hover:border-white/25 hover:text-white/75",
              )}
              style={
                input.backgroundStyle === style
                  ? {
                      borderColor: VINTED_COLOR,
                      background: `${VINTED_COLOR}22`,
                      color: VINTED_COLOR,
                    }
                  : undefined
              }
            >
              {style}
            </button>
          ))}
        </div>
        <input
          className={inputClass}
          placeholder="Or type a custom background style…"
          value={
            BACKGROUND_STYLES.includes(input.backgroundStyle ?? "")
              ? ""
              : (input.backgroundStyle ?? "")
          }
          onChange={(e) => setInput((v) => ({ ...v, backgroundStyle: e.target.value }))}
        />
      </div>

      <div>
        <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
          Output aspect ratio
        </label>
        <select
          className={inputClass}
          value={input.outputAspect ?? ASPECTS[0]}
          onChange={(e) => setInput((v) => ({ ...v, outputAspect: e.target.value }))}
        >
          {ASPECTS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 cursor-pointer group">
        <input
          type="checkbox"
          checked={input.keepShadow ?? true}
          onChange={(e) => setInput((v) => ({ ...v, keepShadow: e.target.checked }))}
          className="w-4 h-4 rounded accent-white"
          style={{ accentColor: VINTED_COLOR }}
        />
        <span className="text-[12.5px] text-white/70 group-hover:text-white transition-colors">
          Keep a soft realistic contact shadow under the item
        </span>
      </label>
    </div>
  );
}

// ─── Listing mode form ───────────────────────────────────────────────────────
function ListingForm({
  input,
  setInput,
}: {
  input: VintedInput;
  setInput: React.Dispatch<React.SetStateAction<VintedInput>>;
}) {
  const set = <K extends keyof VintedInput>(key: K, value: VintedInput[K]) =>
    setInput((v) => ({ ...v, [key]: value }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
            Listing language
          </label>
          <select
            className={inputClass}
            value={input.language ?? "English"}
            onChange={(e) => set("language", e.target.value)}
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">Condition</label>
          <select
            className={inputClass}
            value={input.condition ?? ""}
            onChange={(e) => set("condition", e.target.value)}
          >
            <option value="">Let AI decide from photos</option>
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
            Category <span className="text-white/30">(optional)</span>
          </label>
          <input
            className={inputClass}
            placeholder="e.g. Women's dresses"
            value={input.category ?? ""}
            onChange={(e) => set("category", e.target.value)}
          />
        </div>
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
            Brand <span className="text-white/30">(optional)</span>
          </label>
          <input
            className={inputClass}
            placeholder="e.g. Zara"
            value={input.brand ?? ""}
            onChange={(e) => set("brand", e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
            Size <span className="text-white/30">(optional)</span>
          </label>
          <input
            className={inputClass}
            placeholder="e.g. M / 38 EU"
            value={input.size ?? ""}
            onChange={(e) => set("size", e.target.value)}
          />
        </div>
        <div>
          <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
            Asking price <span className="text-white/30">(optional)</span>
          </label>
          <input
            className={inputClass}
            placeholder="e.g. 45 PLN"
            value={input.askingPrice ?? ""}
            onChange={(e) => set("askingPrice", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
          Seller notes <span className="text-white/30">(optional — anything else to mention)</span>
        </label>
        <textarea
          className={inputClass}
          rows={3}
          placeholder="e.g. Worn twice, from a smoke-free home. Small mark on inner sleeve — visible in photo 4."
          value={input.extraNotes ?? ""}
          onChange={(e) => set("extraNotes", e.target.value)}
        />
      </div>
    </div>
  );
}

// ─── Copyable field ──────────────────────────────────────────────────────────
function CopyField({
  icon,
  label,
  value,
  multiline = false,
  meta,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  multiline?: boolean;
  meta?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-xl border border-white/8 bg-white/2 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ background: `${VINTED_COLOR}18`, color: VINTED_COLOR }}
          >
            {icon}
          </div>
          <span className="text-[12px] font-semibold text-white/80 truncate">{label}</span>
          {meta && <span className="text-[10.5px] text-white/35 ml-1">{meta}</span>}
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-md transition-all"
          style={{
            background: copied ? "#05966920" : `${VINTED_COLOR}15`,
            color: copied ? "#4f46e5" : VINTED_COLOR,
          }}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" /> Copy
            </>
          )}
        </button>
      </div>
      <div className="px-4 py-3">
        {multiline ? (
          <div className="text-[13px] text-white/85 whitespace-pre-wrap leading-relaxed">
            {value}
          </div>
        ) : (
          <div className="text-[13.5px] text-white font-medium">{value}</div>
        )}
      </div>
    </div>
  );
}

// ─── Listing result view ─────────────────────────────────────────────────────
function ListingResult({
  listing,
  images,
  onReset,
  onSwitch,
}: {
  listing: GeneratedListing;
  images: UploadedImage[];
  onReset: () => void;
  onSwitch: () => void;
}) {
  const hashtagString = listing.hashtags.map((h) => `#${h}`).join(" ");
  const priceRange =
    listing.suggestedPriceMin != null && listing.suggestedPriceMax != null
      ? `${listing.suggestedPriceMin}–${listing.suggestedPriceMax} ${listing.currency}`
      : listing.suggestedPriceMin != null
        ? `${listing.suggestedPriceMin} ${listing.currency}`
        : "—";

  const fullListing = `${listing.title}\n\n${listing.description}\n\n${hashtagString}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-3 mb-1">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
            boxShadow: `0 0 15px ${VINTED_COLOR}40`,
          }}
        >
          <Tag className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0">
          <div className="text-[16px] font-bold text-white flex items-center gap-1.5 flex-wrap">
            <VintedBrand className="text-[16px]" /> Listing — Ready
          </div>
          <div className="text-[12px] text-white/40">
            Copy each field into your Vinted listing. Written in {listing.language}.
          </div>
        </div>
      </div>

      {/* Detected metadata pills */}
      <div className="flex flex-wrap gap-2">
        {listing.detectedBrand && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 bg-white/4 text-white/80">
            <ShieldCheck className="w-3 h-3" style={{ color: VINTED_COLOR }} />{" "}
            {listing.detectedBrand}
          </span>
        )}
        {listing.detectedCondition && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 bg-white/4 text-white/80">
            {listing.detectedCondition}
          </span>
        )}
        {listing.detectedCategory && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 bg-white/4 text-white/80">
            {listing.detectedCategory}
          </span>
        )}
      </div>

      <CopyField
        icon={<Type className="w-3 h-3" />}
        label="Title"
        value={listing.title}
        meta={`${listing.title.length} / 80 chars`}
      />

      <CopyField
        icon={<FileText className="w-3 h-3" />}
        label="Description"
        value={listing.description}
        multiline
      />

      <CopyField
        icon={<Hash className="w-3 h-3" />}
        label="Hashtags"
        value={hashtagString}
        meta={`${listing.hashtags.length} tags`}
      />

      <div className="rounded-xl border border-white/8 bg-white/2 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ background: `${VINTED_COLOR}18`, color: VINTED_COLOR }}
          >
            <DollarSign className="w-3 h-3" />
          </div>
          <span className="text-[12px] font-semibold text-white/80">Suggested price range</span>
        </div>
        <div className="px-4 py-3">
          <div className="text-[18px] font-bold text-white">{priceRange}</div>
          <div className="text-[11px] text-white/40 mt-0.5">
            Based on brand, visible condition, and current Vinted market. Adjust to your goal.
          </div>
        </div>
      </div>

      {images.length > 0 && (
        <div className="p-4 rounded-xl border border-white/8 bg-white/2">
          <div className="text-[11.5px] font-semibold text-white/70 mb-2 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5" /> Photos this listing was written from
          </div>
          <div className="flex gap-2 flex-wrap">
            {images.map((img) => (
              <img
                key={img.id}
                src={img.url}
                alt={img.name}
                className="w-14 h-14 rounded-md object-cover border border-white/10"
              />
            ))}
          </div>
        </div>
      )}

      <div
        className="p-4 rounded-xl border"
        style={{ borderColor: `${VINTED_COLOR}25`, background: `${VINTED_COLOR}08` }}
      >
        <div className="text-[12px] font-semibold mb-1" style={{ color: VINTED_COLOR }}>
          How to publish this
        </div>
        <ol className="text-[11.5px] text-white/55 space-y-1 list-decimal pl-5">
          <li>
            Open Vinted in a new tab and click <strong>Sell an item</strong>.
          </li>
          <li>Upload the same photos you uploaded here.</li>
          <li>Copy the title, description, and hashtags into their fields.</li>
          <li>Set the condition and price using the values shown above.</li>
        </ol>
      </div>

      <div className="flex gap-2 pt-1">
        <Button
          size="md"
          icon={<Copy className="w-3.5 h-3.5" />}
          onClick={async () => {
            await navigator.clipboard.writeText(fullListing);
          }}
          className="text-white border-0"
          style={{
            background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
          }}
        >
          Copy all as one block
        </Button>
        <Button
          variant="secondary"
          size="md"
          icon={<RotateCcw className="w-3.5 h-3.5" />}
          onClick={onReset}
        >
          Generate another
        </Button>
        <Button
          variant="ghost"
          size="md"
          icon={<ArrowLeft className="w-3.5 h-3.5" />}
          onClick={onSwitch}
        >
          Switch tool
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function VintedPage() {
  const [mode, setMode] = useState<VintedMode | null>(null);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [input, setInput] = useState<VintedInput>({
    mode: "background",
    imageCount: 0,
    backgroundStyle: BACKGROUND_STYLES[0],
    keepShadow: true,
    outputAspect: ASPECTS[0],
    language: "English",
  });

  // For "background" mode — the generated prompt text
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  // For "listing" mode — the structured AI result
  const [generatedListing, setGeneratedListing] = useState<GeneratedListing | null>(null);

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const canGenerate = images.length > 0 && mode !== null;

  const activeInput = useMemo<VintedInput>(
    () => ({
      ...input,
      mode: mode ?? "background",
      imageCount: images.length,
      imageNames: images.map((i) => i.name),
    }),
    [input, mode, images],
  );

  const handleGenerate = async () => {
    if (!canGenerate) return;
    setError(null);
    setGenerating(true);

    if (mode === "background") {
      // Local prompt builder — instant.
      setTimeout(() => {
        setGeneratedPrompt(generateVintedPrompt(activeInput));
        setGenerating(false);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
      }, 400);
      return;
    }

    // Listing — call server-side AI.
    try {
      const fd = new FormData();
      for (const img of images) {
        const ext = img.name.split(".").pop()?.toLowerCase() ?? "";
        const extMime: Record<string, string> = {
          jpg: "image/jpeg",
          jpeg: "image/jpeg",
          png: "image/png",
          webp: "image/webp",
          heic: "image/heic",
          heif: "image/heif",
        };
        const mime = img.file.type || extMime[ext] || "image/jpeg";
        const safeName = img.name.replace(/[^a-zA-Z0-9._-]/g, "_") || `photo.${ext || "jpg"}`;
        // Re-wrap in Blob with explicit MIME — iOS Safari throws
        // "The string did not match the expected pattern" on FormData
        // when File.type is empty or unrecognized.
        const blob = new Blob([img.file], { type: mime });
        fd.append("images", blob, safeName);
      }
      fd.append("language", input.language ?? "English");
      fd.append("condition", input.condition ?? "");
      fd.append("category", input.category ?? "");
      fd.append("brand", input.brand ?? "");
      fd.append("size", input.size ?? "");
      fd.append("askingPrice", input.askingPrice ?? "");
      fd.append("extraNotes", input.extraNotes ?? "");

      // Cloudflare Managed Challenge fronts promptive.pl and rejects same-origin
      // POST /api/vinted/generate with an HTML challenge page — see the CORS block
      // in the API route. Call the direct Vercel alias to bypass Cloudflare.
      const apiBase =
        typeof window !== "undefined" && window.location.hostname.endsWith("promptive.pl")
          ? "https://promptforge-ai-nu.vercel.app"
          : "";
      const res = await fetch(`${apiBase}/api/vinted/generate`, { method: "POST", body: fd });
      const text = await res.text();
      let data: { listing?: GeneratedListing; error?: string } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        setError(`Server returned unexpected response (HTTP ${res.status}).`);
        setGenerating(false);
        return;
      }

      if (!res.ok) {
        setError(data?.error ?? `Server error (HTTP ${res.status}). Try again.`);
        setGenerating(false);
        return;
      }

      setGeneratedListing(data.listing as GeneratedListing);
      setGenerating(false);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error. Try again.");
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedPrompt], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vinted-${mode}-prompt.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setGeneratedPrompt("");
    setGeneratedListing(null);
    setError(null);
    setImages((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.url));
      return [];
    });
  };

  const backToPicker = () => {
    reset();
    setMode(null);
  };

  const hasResult = mode === "background" ? !!generatedPrompt : !!generatedListing;

  // ─── Mode picker view ───────────────────────────────────────────────────────
  if (!mode) {
    return (
      <div className="flex flex-col h-full overflow-hidden">
        <Header
          title={
            <span className="flex items-center gap-1.5">
              <VintedBrand /> Seller Toolkit
            </span>
          }
          subtitle="Free Tools"
        />
        <div className="flex-1 overflow-y-auto">
          <ModePicker
            onPick={(m) => {
              setMode(m);
              setInput((v) => ({ ...v, mode: m }));
            }}
          />
          <VintedTips />
        </div>
      </div>
    );
  }

  // ─── Working view ───────────────────────────────────────────────────────────
  const modeTitle = mode === "background" ? "Background Modifier" : "Title & Description Generator";
  const modeIcon =
    mode === "background" ? (
      <Wand2 className="w-4 h-4 text-white" />
    ) : (
      <Tag className="w-4 h-4 text-white" />
    );

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header
        title={
          <span className="flex items-center gap-1.5">
            <VintedBrand /> · {modeTitle}
          </span>
        }
        subtitle="Free Tools"
        actions={
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-semibold px-2 py-1 rounded-full"
              style={{ color: VINTED_COLOR, background: `${VINTED_COLOR}18` }}
            >
              FREE
            </span>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto">
        {!hasResult ? (
          <div className="max-w-2xl mx-auto px-4 py-6">
            <Button
              variant="secondary"
              size="sm"
              icon={<ArrowLeft className="w-3.5 h-3.5" />}
              onClick={backToPicker}
              className="mb-4"
            >
              Back to tools
            </Button>

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden border mb-6"
              style={{
                borderColor: `${VINTED_COLOR}30`,
                background: `linear-gradient(180deg, ${VINTED_COLOR}12 0%, transparent 100%)`,
              }}
            >
              <div className="px-5 py-4 flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
                    boxShadow: `0 0 15px ${VINTED_COLOR}50`,
                  }}
                >
                  {modeIcon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[14px] font-bold text-white flex items-center gap-1.5">
                    <VintedBrand className="text-[14px]" /> · {modeTitle}
                  </div>
                  <div className="text-[11.5px] text-white/45">
                    {mode === "listing"
                      ? "Upload photos → AI reads them → get a ready-to-paste Vinted listing."
                      : "Upload photos → get a tuned ChatGPT/Gemini prompt for background retouching."}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 1 — upload */}
            <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden mb-4">
              <div className="px-5 pt-5 pb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                    style={{ background: VINTED_COLOR, color: "white" }}
                  >
                    1
                  </span>
                  <span className="text-[13.5px] font-bold text-white tracking-[-0.01em]">
                    Upload product photos
                  </span>
                </div>
                <div className="text-[11.5px] text-white/40 ml-7">
                  {mode === "background"
                    ? "The AI will get one retouching brief per photo."
                    : "Include front, back, brand label, size tag, and any defects for the best listing."}
                </div>
              </div>
              <div className="p-5 pt-2">
                <ImageUploader images={images} setImages={setImages} />
              </div>
            </div>

            {/* Step 2 — options */}
            <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden mb-4">
              <div className="px-5 pt-5 pb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                    style={{ background: VINTED_COLOR, color: "white" }}
                  >
                    2
                  </span>
                  <span className="text-[13.5px] font-bold text-white tracking-[-0.01em]">
                    {mode === "listing" ? "Item details" : "Fine-tune the prompt"}
                  </span>
                </div>
                <div className="text-[11.5px] text-white/40 ml-7">
                  All fields optional — the AI will fill in what it can see.
                </div>
              </div>
              <div className="p-5 pt-2">
                {mode === "background" ? (
                  <BackgroundForm input={input} setInput={setInput} />
                ) : (
                  <ListingForm input={input} setInput={setInput} />
                )}
              </div>
            </div>

            {/* Step 3 — generate */}
            <div className="rounded-2xl border border-white/8 bg-white/2 overflow-hidden">
              <div className="px-5 pt-5 pb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
                    style={{ background: VINTED_COLOR, color: "white" }}
                  >
                    3
                  </span>
                  <span className="text-[13.5px] font-bold text-white tracking-[-0.01em]">
                    {mode === "listing" ? "Generate your Vinted listing" : "Generate your prompt"}
                  </span>
                </div>
              </div>
              <div className="p-5 pt-2">
                <Button
                  size="lg"
                  loading={generating}
                  disabled={!canGenerate}
                  onClick={handleGenerate}
                  icon={<Sparkles className="w-4 h-4" />}
                  className="w-full text-white border-0"
                  style={{
                    background: canGenerate
                      ? `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`
                      : undefined,
                    boxShadow: canGenerate ? `0 4px 20px ${VINTED_COLOR}50` : undefined,
                  }}
                >
                  {generating
                    ? mode === "listing"
                      ? "AI is reading your photos…"
                      : "Generating…"
                    : images.length === 0
                      ? "Upload at least 1 photo first"
                      : mode === "listing"
                        ? "Generate Listing with AI"
                        : "Generate Prompt"}
                </Button>
                {images.length > 0 && (
                  <div className="mt-2 text-center text-[11px] text-white/40">
                    {mode === "listing"
                      ? `AI will analyze ${images.length} ${images.length === 1 ? "photo" : "photos"} — takes ~10 seconds.`
                      : `Prompt will reference ${images.length} attached ${images.length === 1 ? "photo" : "photos"}.`}
                  </div>
                )}
                {error && (
                  <div className="mt-3 p-3 rounded-lg border border-red-500/25 bg-red-500/8 text-[12px] text-red-300 flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6" ref={resultRef}>
            {mode === "listing" && generatedListing ? (
              <ListingResult
                listing={generatedListing}
                images={images}
                onReset={reset}
                onSwitch={backToPicker}
              />
            ) : (
              // Background result — prompt view
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
                      boxShadow: `0 0 15px ${VINTED_COLOR}40`,
                    }}
                  >
                    {modeIcon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[16px] font-bold text-white flex items-center gap-1.5 flex-wrap">
                      <VintedBrand className="text-[16px]" /> · {modeTitle} — Ready
                    </div>
                    <div className="text-[12px] text-white/40">
                      Paste into ChatGPT-4o, Claude with vision, or Gemini —{" "}
                      <em>along with the same photos</em>.
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={<Download className="w-3.5 h-3.5" />}
                      onClick={handleDownload}
                    >
                      .md
                    </Button>
                    <Button
                      size="sm"
                      icon={
                        copied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={handleCopy}
                      className="text-white border-0"
                      style={{
                        background: copied
                          ? "#059669"
                          : `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
                      }}
                    >
                      {copied ? "Copied!" : "Copy Prompt"}
                    </Button>
                  </div>
                </div>

                {images.length > 0 && (
                  <div className="mb-5 p-4 rounded-xl border border-white/8 bg-white/2">
                    <div className="text-[11.5px] font-semibold text-white/70 mb-2 flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5" /> Remember to attach these {images.length}{" "}
                      {images.length === 1 ? "photo" : "photos"} in the AI chat:
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {images.map((img) => (
                        <img
                          key={img.id}
                          src={img.url}
                          alt={img.name}
                          className="w-14 h-14 rounded-md object-cover border border-white/10"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-2xl border border-white/8 bg-[#eef5ff] overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-white/2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <span className="text-[11px] text-white/25 ml-1">vinted-{mode}-prompt.md</span>
                  </div>
                  <pre className="p-5 text-[12px] text-white/70 leading-relaxed overflow-x-auto whitespace-pre-wrap font-mono max-h-[60vh] overflow-y-auto">
                    {generatedPrompt}
                  </pre>
                </div>

                <div
                  className="mt-4 p-4 rounded-xl border"
                  style={{ borderColor: `${VINTED_COLOR}25`, background: `${VINTED_COLOR}08` }}
                >
                  <div className="text-[12px] font-semibold mb-2" style={{ color: VINTED_COLOR }}>
                    Where to paste this prompt (to get an actual image back)
                  </div>
                  <div className="space-y-3 text-[11.5px] text-white/60">
                    <div>
                      <div className="font-semibold text-white/85 mb-0.5">
                        Recommended: Gemini (free, uses Nano Banana image gen)
                      </div>
                      <ol className="list-decimal pl-5 space-y-0.5 text-white/50">
                        <li>
                          Open{" "}
                          <a
                            href="https://gemini.google.com"
                            target="_blank"
                            rel="noopener"
                            className="underline hover:text-white"
                            style={{ color: VINTED_COLOR }}
                          >
                            gemini.google.com
                          </a>{" "}
                          and sign in with any Google account.
                        </li>
                        <li>
                          Click the <strong>photo icon</strong> and attach the same {images.length}{" "}
                          {images.length === 1 ? "photo" : "photos"} you uploaded here.
                        </li>
                        <li>Paste the prompt above as your first message.</li>
                        <li>
                          Gemini will return{" "}
                          {images.length === 1 ? "the edited image" : "edited images"} — right-click
                          → Save image.
                        </li>
                      </ol>
                    </div>
                    <div>
                      <div className="font-semibold text-white/85 mb-0.5">
                        Alternative: ChatGPT (needs Plus subscription for image gen)
                      </div>
                      <ol className="list-decimal pl-5 space-y-0.5 text-white/50">
                        <li>Open ChatGPT with GPT-4o (Plus/Team plan).</li>
                        <li>
                          Attach the same {images.length} {images.length === 1 ? "photo" : "photos"}
                          .
                        </li>
                        <li>
                          Paste this prompt. ChatGPT will render the edited image directly in chat.
                        </li>
                      </ol>
                    </div>
                    <div className="pt-1 border-t border-white/8 text-[11px] text-white/40">
                      If you get a text response instead of an image, reply with:{" "}
                      <em>"Please generate the actual image, not a description."</em>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 mt-5">
                  <Button
                    variant="secondary"
                    size="md"
                    icon={<RotateCcw className="w-3.5 h-3.5" />}
                    onClick={reset}
                  >
                    Generate another
                  </Button>
                  <Button
                    variant="ghost"
                    size="md"
                    icon={<ArrowLeft className="w-3.5 h-3.5" />}
                    onClick={backToPicker}
                  >
                    Switch tool
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
