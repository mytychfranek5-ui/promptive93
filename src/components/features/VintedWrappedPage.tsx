"use client";
import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  X,
  Sparkles,
  ArrowLeft,
  Download,
  Share2,
  AlertCircle,
  Gift,
  ChevronRight,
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

// ─── Types ────────────────────────────────────────────────────────────────────
interface WrappedStats {
  username: string;
  itemsSold: number | null;
  followers: number | null;
  rating: number | null;
  reviewsCount: number | null;
  memberSince: string;
  topBrands: string[];
  estimatedEarnings: number | null;
  currency: string;
  spiritAnimal: string;
  spiritAnimalEmoji: string;
  spiritAnimalDesc: string;
  funFacts: string[];
  percentileLine: string;
  percentile: number | null;
  liveSampleSize: number | null;
  communityCount: number | null;
  hypeLine: string;
  language: string;
}

interface UploadedImage {
  id: string;
  name: string;
  url: string;
  file: File;
}

interface Slide {
  id: string;
  bg: string;
  emoji?: string;
  kicker?: string;
  big: string;
  sub?: string;
}

const MAX_FILES = 4;
const LANGUAGES = [
  "Polish",
  "English",
  "German",
  "French",
  "Italian",
  "Spanish",
  "Dutch",
  "Portuguese",
  "Czech",
  "Lithuanian",
];

const GRADIENTS = [
  `linear-gradient(160deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
  "linear-gradient(160deg, #2563eb 0%, #1e3a8a 100%)",
  "linear-gradient(160deg, #f59e0b 0%, #b45309 100%)",
  "linear-gradient(160deg, #ec4899 0%, #9d174d 100%)",
  "linear-gradient(160deg, #06b6d4 0%, #155e75 100%)",
  "linear-gradient(160deg, #4f46e5 0%, #065f46 100%)",
  "linear-gradient(160deg, #6366f1 0%, #312e81 100%)",
];

// ─── Build slides from stats ─────────────────────────────────────────────────
function buildSlides(s: WrappedStats): Slide[] {
  const pl = s.language === "Polish";
  const slides: Slide[] = [];
  let g = 0;
  const grad = () => GRADIENTS[g++ % GRADIENTS.length];

  slides.push({
    id: "intro",
    bg: grad(),
    emoji: "✨",
    kicker: s.username ? `@${s.username}` : undefined,
    big: pl ? "Twój Vinted Wrapped" : "Your Vinted Wrapped",
    sub: pl ? "Zobaczmy, co odwaliłeś/aś w tym roku…" : "Let's see what you pulled off this year…",
  });

  if (s.itemsSold != null) {
    slides.push({
      id: "sold",
      bg: grad(),
      emoji: "🛍️",
      kicker: pl ? "Sprzedane przedmioty" : "Items sold",
      big: String(s.itemsSold),
      sub: s.percentileLine || undefined,
    });
  }

  if (s.estimatedEarnings != null) {
    slides.push({
      id: "earnings",
      bg: grad(),
      emoji: "💰",
      kicker: pl ? "Szacowany zarobek" : "Estimated earnings",
      big: `~${s.estimatedEarnings.toLocaleString()} ${s.currency}`,
      sub: pl ? "Nieźle jak na drugie życie szafy!" : "Not bad for a closet's second life!",
    });
  }

  if (s.rating != null && s.reviewsCount != null) {
    slides.push({
      id: "rating",
      bg: grad(),
      emoji: "⭐",
      kicker: pl ? "Twoja ocena" : "Your rating",
      big: `${s.rating} / 5`,
      sub: pl ? `${s.reviewsCount} opinii od kupujących` : `${s.reviewsCount} reviews from buyers`,
    });
  }

  if (s.followers != null) {
    slides.push({
      id: "followers",
      bg: grad(),
      emoji: "👥",
      kicker: pl ? "Obserwujący" : "Followers",
      big: String(s.followers),
      sub: pl ? "Twoja szafa ma fanów!" : "Your closet has fans!",
    });
  }

  if (s.topBrands.length > 0) {
    slides.push({
      id: "brands",
      bg: grad(),
      emoji: "🏷️",
      kicker: pl ? "Twoje topowe marki" : "Your top brands",
      big: s.topBrands.slice(0, 3).join(" · "),
    });
  }

  for (let i = 0; i < Math.min(2, s.funFacts.length); i++) {
    slides.push({
      id: `fact${i}`,
      bg: grad(),
      big: s.funFacts[i],
    });
  }

  slides.push({
    id: "spirit",
    bg: grad(),
    emoji: s.spiritAnimalEmoji || "🦄",
    kicker: pl ? "Twój Vinted spirit animal to…" : "Your Vinted spirit animal is…",
    big: s.spiritAnimal,
    sub: s.spiritAnimalDesc,
  });

  slides.push({
    id: "outro",
    bg: `linear-gradient(160deg, ${VINTED_COLOR} 0%, #0b0b13 130%)`,
    emoji: "🚀",
    big: s.hypeLine || (pl ? "W przyszłym roku bijemy rekord!" : "Next year we break the record!"),
    sub:
      (pl
        ? "Wygeneruj swój → promptive.pl/vinted/wrapped"
        : "Generate yours → promptive.pl/vinted/wrapped") +
      (s.communityCount && s.communityCount > 50
        ? pl
          ? ` · dołączyło już ${s.communityCount} sprzedawców`
          : ` · ${s.communityCount} sellers joined`
        : ""),
  });

  return slides;
}

// ─── Share card renderer (1080×1920 PNG via canvas) ──────────────────────────
function renderShareCard(s: WrappedStats): string {
  const pl = s.language === "Polish";
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
  grad.addColorStop(0, VINTED_COLOR);
  grad.addColorStop(1, "#062a2d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "600 44px Inter, Arial, sans-serif";
  ctx.fillText(pl ? "MÓJ VINTED WRAPPED" : "MY VINTED WRAPPED", 540, 180);

  if (s.username) {
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "500 40px Inter, Arial, sans-serif";
    ctx.fillText(`@${s.username}`, 540, 250);
  }

  ctx.font = "220px serif";
  ctx.fillText(s.spiritAnimalEmoji || "✨", 540, 560);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 84px Inter, Arial, sans-serif";
  const lines = wrapText(ctx, s.spiritAnimal, 900);
  lines.forEach((l, i) => ctx.fillText(l, 540, 740 + i * 100));

  let y = 740 + lines.length * 100 + 80;
  ctx.font = "500 46px Inter, Arial, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.85)";

  const statRows: string[] = [];
  if (s.itemsSold != null)
    statRows.push(pl ? `🛍️ ${s.itemsSold} sprzedanych rzeczy` : `🛍️ ${s.itemsSold} items sold`);
  if (s.estimatedEarnings != null)
    statRows.push(`💰 ~${s.estimatedEarnings.toLocaleString()} ${s.currency}`);
  if (s.rating != null) statRows.push(`⭐ ${s.rating} / 5`);
  if (s.percentile != null)
    statRows.push(pl ? `📈 Top ${100 - s.percentile}% w Polsce` : `📈 Top ${100 - s.percentile}%`);

  for (const row of statRows) {
    ctx.fillText(row, 540, y);
    y += 90;
  }

  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = "500 38px Inter, Arial, sans-serif";
  ctx.fillText(pl ? "Wygeneruj swój ⤵" : "Generate yours ⤵", 540, 1740);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 48px Inter, Arial, sans-serif";
  ctx.fillText("promptive.pl/vinted/wrapped", 540, 1810);

  return canvas.toDataURL("image/png");
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

// ─── Slideshow ────────────────────────────────────────────────────────────────
function Slideshow({ stats, onRestart }: { stats: WrappedStats; onRestart: () => void }) {
  const slides = buildSlides(stats);
  const [idx, setIdx] = useState(0);
  const pl = stats.language === "Polish";
  const isLast = idx === slides.length - 1;
  const slide = slides[idx];

  const advance = () => setIdx((i) => Math.min(i + 1, slides.length - 1));
  const back = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => Math.max(i - 1, 0));
  };

  const download = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = renderShareCard(stats);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vinted-wrapped.png";
    a.click();
  };

  const share = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = pl
      ? `Mój Vinted Wrapped: ${stats.spiritAnimal} ${stats.spiritAnimalEmoji}${stats.itemsSold != null ? ` — ${stats.itemsSold} sprzedanych rzeczy!` : ""} Wygeneruj swój:`
      : `My Vinted Wrapped: ${stats.spiritAnimal} ${stats.spiritAnimalEmoji}${stats.itemsSold != null ? ` — ${stats.itemsSold} items sold!` : ""} Generate yours:`;
    const url = "https://promptive.pl/vinted/wrapped";
    if (navigator.share) {
      try {
        await navigator.share({ text, url });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(`${text} ${url}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 select-none cursor-pointer"
      onClick={advance}
    >
      <div
        className="relative w-full h-full sm:w-[420px] sm:h-[86vh] sm:rounded-3xl overflow-hidden flex flex-col"
        style={{ background: slide.bg }}
      >
        {/* progress bars */}
        <div className="absolute top-3 inset-x-3 flex gap-1 z-20">
          {slides.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{
                  width: i < idx ? "100%" : i === idx ? "100%" : "0%",
                  opacity: i === idx ? 0.9 : 1,
                }}
              />
            </div>
          ))}
        </div>

        {/* back tap zone */}
        {idx > 0 && (
          <button
            className="absolute left-0 top-0 bottom-0 w-1/4 z-10"
            onClick={back}
            aria-label="Previous slide"
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-4"
          >
            {slide.emoji && (
              <div className="text-[72px] leading-none drop-shadow-lg">{slide.emoji}</div>
            )}
            {slide.kicker && (
              <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/70">
                {slide.kicker}
              </div>
            )}
            <div className="text-[38px] leading-[1.15] font-black text-white drop-shadow-md break-words max-w-full">
              {slide.big}
            </div>
            {slide.sub && (
              <div className="text-[15px] text-white/80 font-medium max-w-[300px]">{slide.sub}</div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* footer */}
        <div className="relative z-20 pb-6 px-6 flex flex-col items-center gap-3">
          {isLast ? (
            <div className="flex gap-2 w-full">
              <Button
                size="md"
                icon={<Download className="w-4 h-4" />}
                onClick={download}
                className="flex-1 !bg-white !text-black border-0 font-bold"
              >
                {pl ? "Pobierz kartę" : "Download card"}
              </Button>
              <Button
                size="md"
                icon={<Share2 className="w-4 h-4" />}
                onClick={share}
                className="flex-1 !bg-white/15 !text-white border border-white/25 backdrop-blur"
              >
                {pl ? "Udostępnij" : "Share"}
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[12px] text-white/60 font-medium">
              {pl ? "Kliknij, aby przejść dalej" : "Tap to continue"}{" "}
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          )}
          {isLast && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRestart();
              }}
              className="text-[12px] text-white/55 hover:text-white underline underline-offset-2"
            >
              {pl ? "Od nowa" : "Start over"}
            </button>
          )}
          <div className="text-[10.5px] text-white/40 font-semibold tracking-wide">
            promptive.pl/vinted/wrapped
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function VintedWrappedPage() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [language, setLanguage] = useState("English");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((files: FileList | File[]) => {
    setError(null);
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    setImages((prev) => {
      const room = MAX_FILES - prev.length;
      const next = arr.slice(0, room).map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: file.name,
        url: URL.createObjectURL(file),
        file,
      }));
      return [...prev, ...next];
    });
  }, []);

  const removeImage = (id: string) => {
    setImages((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((i) => i.id !== id);
    });
  };

  const generate = async () => {
    if (images.length === 0) return;
    setError(null);
    setGenerating(true);
    try {
      const fd = new FormData();
      for (const img of images) fd.append("images", img.file, img.name);
      fd.append("language", language);
      const res = await fetch("/api/vinted/wrapped", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Something went wrong. Try again.");
        setGenerating(false);
        return;
      }
      const s = data.stats as WrappedStats;
      if (!s.username && s.itemsSold == null && s.followers == null && s.rating == null) {
        setError(
          language === "Polish"
            ? "Nie wygląda to na screenshot profilu Vinted — wrzuć zrzut ekranu swojego profilu sprzedawcy (z liczbą sprzedanych rzeczy / opinii)."
            : "That doesn't look like a Vinted profile screenshot — upload a screenshot of your seller profile (with sold items / reviews visible).",
        );
        setGenerating(false);
        return;
      }
      setStats(s);
      setGenerating(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error.");
      setGenerating(false);
    }
  };

  const restart = () => {
    setStats(null);
    setImages((prev) => {
      prev.forEach((i) => URL.revokeObjectURL(i.url));
      return [];
    });
  };

  const pl = language === "Polish";

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header
        title={
          <span className="flex items-center gap-1.5">
            <VintedBrand /> Wrapped
          </span>
        }
        subtitle="Free Tools"
        actions={
          <span
            className="text-[11px] font-semibold px-2 py-1 rounded-full"
            style={{ color: VINTED_COLOR, background: `${VINTED_COLOR}18` }}
          >
            FREE
          </span>
        }
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-xl mx-auto px-4 py-8">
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
                {pl
                  ? "Darmowe · Jak Spotify Wrapped, ale dla Vinted"
                  : "Free · Like Spotify Wrapped, but for Vinted"}
              </span>
            </div>
            <h1 className="text-[28px] font-black text-white tracking-[-0.03em] mb-2 flex items-center justify-center gap-2 flex-wrap">
              <Gift className="w-6 h-6" style={{ color: VINTED_COLOR }} />
              <VintedBrand className="text-[28px]" /> Wrapped
            </h1>
            <p className="text-[13.5px] text-white/50 max-w-sm mx-auto">
              {pl
                ? "Wrzuć screenshot swojego profilu Vinted → dostaniesz swoje podsumowanie roku: sprzedaże, zarobki, spirit animal i pozycję na tle całej Polski. 🇵🇱"
                : "Upload a screenshot of your Vinted profile → get your year in review: sales, earnings, spirit animal, and how you rank nationally."}
            </p>
          </motion.div>

          {/* Upload */}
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
              "border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all mb-4",
              dragOver ? "bg-white/5" : "border-white/12 hover:border-white/25 bg-white/2",
            )}
            style={
              dragOver ? { borderColor: VINTED_COLOR, background: `${VINTED_COLOR}08` } : undefined
            }
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/heic"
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
            <div className="text-[14px] font-semibold text-white/85 mb-1">
              {pl ? "Wrzuć screenshot profilu Vinted" : "Drop your Vinted profile screenshot"}
            </div>
            <div className="text-[11.5px] text-white/40">
              {pl
                ? `Do ${MAX_FILES} zrzutów · profil, opinie, Twoja szafa`
                : `Up to ${MAX_FILES} screenshots · profile, reviews, your closet`}
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mb-4">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="relative group aspect-[9/16] rounded-lg overflow-hidden border border-white/10 bg-black"
                >
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(img.id)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mb-5">
            <label className="text-[12px] font-semibold text-white/70 block mb-1.5">
              {pl ? "Język" : "Language"}
            </label>
            <select
              className="w-full bg-white/4 border border-white/10 rounded-xl px-3 py-2 text-[13px] text-white/85 focus:outline-none focus:bg-white/6 transition-all"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          <Button
            size="lg"
            loading={generating}
            disabled={images.length === 0}
            onClick={generate}
            icon={<Sparkles className="w-4 h-4" />}
            className="w-full text-white border-0"
            style={{
              background:
                images.length > 0
                  ? `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`
                  : undefined,
              boxShadow: images.length > 0 ? `0 4px 20px ${VINTED_COLOR}50` : undefined,
            }}
          >
            {generating
              ? pl
                ? "AI liczy Twój rok…"
                : "AI is crunching your year…"
              : images.length === 0
                ? pl
                  ? "Najpierw wrzuć screenshot"
                  : "Upload a screenshot first"
                : pl
                  ? "Pokaż mój Wrapped"
                  : "Show my Wrapped"}
          </Button>

          {error && (
            <div className="mt-3 p-3 rounded-lg border border-red-500/25 bg-red-500/8 text-[12px] text-red-300 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-6 p-4 rounded-xl border border-white/6 bg-white/2 text-[11.5px] text-white/45 leading-relaxed">
            <div className="font-semibold text-white/70 mb-1">
              {pl ? "Jak to działa" : "How it works"}
            </div>
            {pl
              ? "AI odczytuje statystyki z Twojego screenshota (nic nie zapisujemy z obrazu — tylko anonimowe liczby do rankingu krajowego). Percentyl liczony jest z realnego rozkładu sprzedawców Vinted w Polsce — im więcej osób wygeneruje Wrapped, tym dokładniejsze dane."
              : "AI reads the stats from your screenshot (we store nothing from the image — only anonymous numbers for the national ranking). Your percentile is computed from the real distribution of Vinted sellers — the more people generate a Wrapped, the more accurate it gets."}
          </div>

          <div className="mt-4 text-center">
            <a
              href="/vinted"
              className="inline-flex items-center gap-1.5 text-[12px] text-white/40 hover:text-white/70 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />{" "}
              {pl ? "Wróć do Vinted Toolkit" : "Back to Vinted Toolkit"}
            </a>
          </div>
        </div>
      </div>

      {stats && <Slideshow stats={stats} onRestart={restart} />}
    </div>
  );
}
