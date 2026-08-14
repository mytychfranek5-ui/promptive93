"use client";
import { useState, useRef, useEffect } from "react";
import { Link } from "@/lib/nav";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  X,
  Copy,
  Check,
  Sparkles,
  ArrowLeft,
  Plus,
  Trash2,
  ImageIcon,
  FileText,
  Type,
  Hash,
  DollarSign,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import {
  VintedBrand,
  VintedMark,
  VINTED_COLOR,
  VINTED_COLOR_DARK,
} from "@/components/ui/BrandLogos";

const MAX_ITEMS = 10;
const MAX_FILES_PER_ITEM = 8;
const MAX_FILE_MB = 15;
const ACCEPTED = "image/png,image/jpeg,image/webp,image/heic";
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
const CONDITIONS = ["", "New with tags", "New without tags", "Very good", "Good", "Satisfactory"];

interface BatchImage {
  id: string;
  name: string;
  url: string;
  file: File;
  size: number;
}

interface BatchItem {
  id: string;
  images: BatchImage[];
  askingPrice: string;
  extraNotes: string;
  condition: string;
  status: "idle" | "running" | "done" | "error";
  result?: GeneratedListing;
  error?: string;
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

function makeEmptyItem(): BatchItem {
  return {
    id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    images: [],
    askingPrice: "",
    extraNotes: "",
    condition: "",
    status: "idle",
  };
}

// ─── Item card ─────────────────────────────────────────────────────────────
function ItemCard({
  item,
  index,
  canRemove,
  onChange,
  onRemove,
}: {
  item: BatchItem;
  index: number;
  canRemove: boolean;
  onChange: (item: BatchItem) => void;
  onRemove: () => void;
}) {
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | File[]) => {
    const arr = Array.from(files);
    const remaining = MAX_FILES_PER_ITEM - item.images.length;
    const accepted: BatchImage[] = [];
    for (const file of arr.slice(0, remaining)) {
      if (!file.type.startsWith("image/")) continue;
      if (file.size > MAX_FILE_MB * 1024 * 1024) continue;
      accepted.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        url: URL.createObjectURL(file),
        size: file.size,
        file,
      });
    }
    if (accepted.length) onChange({ ...item, images: [...item.images, ...accepted] });
  };

  const removeImage = (id: string) => {
    const found = item.images.find((i) => i.id === id);
    if (found) URL.revokeObjectURL(found.url);
    onChange({ ...item, images: item.images.filter((i) => i.id !== id) });
  };

  const copyValue = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 1600);
  };

  const isDone = item.status === "done" && item.result;
  const isRunning = item.status === "running";
  const isError = item.status === "error";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="rounded-2xl border overflow-hidden"
      style={{
        borderColor: isDone ? `${VINTED_COLOR}40` : "rgba(255,255,255,0.08)",
        background: isDone ? `${VINTED_COLOR}06` : "rgba(255,255,255,0.02)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/6">
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
          style={{ background: `${VINTED_COLOR}22`, color: VINTED_COLOR }}
        >
          {index + 1}
        </span>
        <span className="text-[13px] font-semibold text-white/85 flex-1">
          {isDone ? item.result!.title.slice(0, 60) : `Item ${index + 1}`}
        </span>
        {isRunning && (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-white/60">
            <Loader2 className="w-3 h-3 animate-spin" style={{ color: VINTED_COLOR }} />
            Generating…
          </span>
        )}
        {isDone && (
          <span
            className="inline-flex items-center gap-1 text-[11px] font-semibold"
            style={{ color: VINTED_COLOR }}
          >
            <Check className="w-3 h-3" /> Done
          </span>
        )}
        {isError && (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-400">
            <AlertCircle className="w-3 h-3" /> Failed
          </span>
        )}
        {canRemove && (
          <button
            onClick={onRemove}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500/15 text-white/35 hover:text-red-400 transition-all"
            aria-label="Remove item"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>

      <div className="p-4 space-y-3">
        {/* Photos */}
        {item.images.length === 0 ? (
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
              "border-2 border-dashed rounded-xl px-4 py-5 text-center cursor-pointer transition-all",
              dragOver ? "border-white/40 bg-white/5" : "border-white/12 hover:border-white/25",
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
            <div className="text-[12.5px] font-semibold text-white/70 mb-0.5">
              Drop or click to add photos
            </div>
            <div className="text-[10.5px] text-white/35">
              Up to {MAX_FILES_PER_ITEM} · JPG/PNG/WebP · max {MAX_FILE_MB} MB
            </div>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
              {item.images.map((img) => (
                <div
                  key={img.id}
                  className="relative group aspect-square rounded-md overflow-hidden border border-white/10 bg-black"
                >
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(img.id);
                    }}
                    className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove photo"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
              {item.images.length < MAX_FILES_PER_ITEM && (
                <button
                  onClick={() => inputRef.current?.click()}
                  className="aspect-square rounded-md border border-dashed border-white/15 hover:border-white/30 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED}
                multiple
                className="hidden"
                onChange={(e) => e.target.files && addFiles(e.target.files)}
              />
            </div>
          </div>
        )}

        {/* Optional per-item fields */}
        <div className="grid grid-cols-2 gap-2">
          <input
            className="w-full bg-white/4 border border-white/10 rounded-lg px-2.5 py-1.5 text-[12px] text-white/85 placeholder:text-white/25 focus:outline-none focus:bg-white/6 transition-all"
            placeholder="Asking price (optional)"
            value={item.askingPrice}
            onChange={(e) => onChange({ ...item, askingPrice: e.target.value })}
          />
          <select
            className="w-full bg-white/4 border border-white/10 rounded-lg px-2.5 py-1.5 text-[12px] text-white/85 focus:outline-none focus:bg-white/6 transition-all"
            value={item.condition}
            onChange={(e) => onChange({ ...item, condition: e.target.value })}
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c || "Condition (AI decides)"}
              </option>
            ))}
          </select>
        </div>
        <input
          className="w-full bg-white/4 border border-white/10 rounded-lg px-2.5 py-1.5 text-[12px] text-white/85 placeholder:text-white/25 focus:outline-none focus:bg-white/6 transition-all"
          placeholder="Extra notes for AI (defects, size hint, brand…)"
          value={item.extraNotes}
          onChange={(e) => onChange({ ...item, extraNotes: e.target.value })}
        />

        {/* Result */}
        <AnimatePresence>
          {isDone && item.result && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-2 space-y-2 border-t border-white/6"
            >
              <ResultField
                icon={<Type className="w-3 h-3" />}
                label="Title"
                value={item.result.title}
                onCopy={() => copyValue(`${item.id}-title`, item.result!.title)}
                copied={copied === `${item.id}-title`}
              />
              <ResultField
                icon={<FileText className="w-3 h-3" />}
                label="Description"
                value={item.result.description}
                multiline
                onCopy={() => copyValue(`${item.id}-desc`, item.result!.description)}
                copied={copied === `${item.id}-desc`}
              />
              <ResultField
                icon={<Hash className="w-3 h-3" />}
                label="Hashtags"
                value={item.result.hashtags.map((h) => `#${h}`).join(" ")}
                onCopy={() =>
                  copyValue(`${item.id}-tags`, item.result!.hashtags.map((h) => `#${h}`).join(" "))
                }
                copied={copied === `${item.id}-tags`}
              />
              <div className="flex items-center gap-2 flex-wrap text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/10 bg-white/4">
                  <DollarSign className="w-3 h-3" style={{ color: VINTED_COLOR }} />
                  {item.result.suggestedPriceMin != null && item.result.suggestedPriceMax != null
                    ? `${item.result.suggestedPriceMin}–${item.result.suggestedPriceMax} ${item.result.currency}`
                    : "—"}
                </span>
                {item.result.detectedBrand && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/10 bg-white/4">
                    <ShieldCheck className="w-3 h-3" style={{ color: VINTED_COLOR }} />
                    {item.result.detectedBrand}
                  </span>
                )}
                {item.result.detectedCondition && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/10 bg-white/4">
                    {item.result.detectedCondition}
                  </span>
                )}
              </div>
            </motion.div>
          )}
          {isError && item.error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-2.5 rounded-lg border border-red-500/25 bg-red-500/8 text-[11.5px] text-red-300 flex items-start gap-1.5"
            >
              <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
              <span>{item.error}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ResultField({
  icon,
  label,
  value,
  multiline = false,
  onCopy,
  copied,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  multiline?: boolean;
  onCopy: () => void;
  copied: boolean;
}) {
  return (
    <div className="rounded-lg border border-white/8 bg-white/2 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5">
        <div className="flex items-center gap-1.5 min-w-0">
          <span style={{ color: VINTED_COLOR }}>{icon}</span>
          <span className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
            {label}
          </span>
        </div>
        <button
          onClick={onCopy}
          className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded transition-all"
          style={{
            background: copied ? "#05966920" : `${VINTED_COLOR}18`,
            color: copied ? "#4f46e5" : VINTED_COLOR,
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="px-3 py-2">
        {multiline ? (
          <div className="text-[12px] text-white/85 whitespace-pre-wrap leading-relaxed">
            {value}
          </div>
        ) : (
          <div className="text-[12.5px] text-white font-medium">{value}</div>
        )}
      </div>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────
export function VintedBatchPage() {
  const [items, setItems] = useState<BatchItem[]>([
    makeEmptyItem(),
    makeEmptyItem(),
    makeEmptyItem(),
  ]);
  const [language, setLanguage] = useState("English");
  const [running, setRunning] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      items.forEach((it) => it.images.forEach((im) => URL.revokeObjectURL(im.url)));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const readyItemsCount = items.filter((i) => i.images.length > 0).length;
  const doneCount = items.filter((i) => i.status === "done").length;

  const addItem = () => {
    if (items.length >= MAX_ITEMS) return;
    setItems((prev) => [...prev, makeEmptyItem()]);
  };
  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) target.images.forEach((im) => URL.revokeObjectURL(im.url));
      return prev.filter((i) => i.id !== id);
    });
  };
  const updateItem = (updated: BatchItem) => {
    setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
  };

  const runOne = async (item: BatchItem): Promise<Partial<BatchItem>> => {
    const fd = new FormData();
    for (const img of item.images) fd.append("images", img.file, img.name);
    fd.append("language", language);
    fd.append("condition", item.condition);
    fd.append("askingPrice", item.askingPrice);
    fd.append("extraNotes", item.extraNotes);

    const res = await fetch("/api/vinted/generate", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) return { status: "error", error: data?.error ?? `HTTP ${res.status}` };
    return { status: "done", result: data.listing as GeneratedListing };
  };

  const runAll = async () => {
    if (readyItemsCount === 0) return;
    setGlobalError(null);
    setRunning(true);
    // Sequential to respect rate-limit (10/IP/h). One failure doesn't stop the rest.
    for (const item of items) {
      if (item.images.length === 0) continue;
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: "running", error: undefined } : i)),
      );
      try {
        const patch = await runOne(item);
        setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, ...patch } : i)));
        if (patch.status === "error" && patch.error?.includes("free limit")) {
          setGlobalError(patch.error);
          break;
        }
      } catch (e) {
        setItems((prev) =>
          prev.map((i) =>
            i.id === item.id
              ? { ...i, status: "error", error: e instanceof Error ? e.message : "Network error" }
              : i,
          ),
        );
      }
    }
    setRunning(false);
  };

  const clearAll = () => {
    items.forEach((it) => it.images.forEach((im) => URL.revokeObjectURL(im.url)));
    setItems([makeEmptyItem(), makeEmptyItem(), makeEmptyItem()]);
    setGlobalError(null);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header
        title={
          <span className="flex items-center gap-1.5">
            <VintedBrand /> · Batch mode
          </span>
        }
        subtitle="Free Tools"
        actions={
          <span
            className="text-[11px] font-semibold px-2 py-1 rounded-full"
            style={{ color: VINTED_COLOR, background: `${VINTED_COLOR}18` }}
          >
            FREE · UP TO 10 ITEMS
          </span>
        }
      />
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <Link
            href="/vinted"
            className="inline-flex items-center gap-1.5 text-[12px] text-white/50 hover:text-white/80 mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Vinted Toolkit
          </Link>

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
                }}
              >
                <VintedMark size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[14.5px] font-bold text-white flex items-center gap-1.5">
                  Batch listing generator
                </div>
                <div className="text-[12px] text-white/50">
                  Add up to {MAX_ITEMS} items, run all with one click. Each item gets its own
                  AI-written listing.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Global language */}
          <div className="rounded-xl border border-white/8 bg-white/2 p-4 mb-4 flex items-center gap-3">
            <span className="text-[12px] font-semibold text-white/70">All listings in:</span>
            <select
              className="bg-white/4 border border-white/10 rounded-lg px-2.5 py-1.5 text-[12px] text-white/85 focus:outline-none focus:bg-white/6"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={running}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <span className="ml-auto text-[11px] text-white/40">
              {readyItemsCount} of {items.length} ready
              {doneCount > 0 && ` · ${doneCount} done`}
            </span>
          </div>

          {/* Items */}
          <div className="space-y-3 mb-4">
            <AnimatePresence initial={false}>
              {items.map((item, i) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  index={i}
                  canRemove={items.length > 1 && !running}
                  onChange={updateItem}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Add more */}
          {items.length < MAX_ITEMS && (
            <button
              onClick={addItem}
              disabled={running}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-white/12 hover:border-white/30 text-[12.5px] font-semibold text-white/50 hover:text-white/80 transition-all disabled:opacity-40 disabled:cursor-not-allowed mb-6"
            >
              <Plus className="w-4 h-4" />
              Add another item ({items.length}/{MAX_ITEMS})
            </button>
          )}

          {globalError && (
            <div className="p-3 rounded-lg border border-red-500/25 bg-red-500/8 text-[12px] text-red-300 flex items-start gap-2 mb-4">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>{globalError}</span>
            </div>
          )}

          {/* Sticky action bar */}
          <div className="sticky bottom-4 z-10">
            <div
              className="rounded-2xl border p-3 flex items-center gap-2 backdrop-blur-lg"
              style={{
                borderColor: `${VINTED_COLOR}30`,
                background: `rgba(9, 9, 15, 0.85)`,
                boxShadow: `0 8px 32px rgba(0,0,0,0.5)`,
              }}
            >
              <Button
                size="lg"
                loading={running}
                disabled={readyItemsCount === 0}
                onClick={runAll}
                icon={<Sparkles className="w-4 h-4" />}
                className="flex-1 text-white border-0"
                style={{
                  background:
                    readyItemsCount > 0
                      ? `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`
                      : undefined,
                  boxShadow: readyItemsCount > 0 ? `0 4px 20px ${VINTED_COLOR}50` : undefined,
                }}
              >
                {running
                  ? `Generating ${doneCount + 1}/${readyItemsCount}…`
                  : readyItemsCount === 0
                    ? "Add photos to at least one item"
                    : `Generate all ${readyItemsCount} ${readyItemsCount === 1 ? "listing" : "listings"}`}
              </Button>
              {doneCount > 0 && !running && (
                <Button variant="secondary" size="lg" onClick={clearAll}>
                  Clear
                </Button>
              )}
            </div>
            {readyItemsCount > 5 && (
              <div className="mt-2 text-center text-[10.5px] text-white/35">
                Free limit is 10 requests/hour per IP. Batches above 10 need to wait.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
