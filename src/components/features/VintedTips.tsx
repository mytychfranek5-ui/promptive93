"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Camera, DollarSign, Hash, ShieldCheck, ChevronDown } from "lucide-react";
import { VINTED_COLOR, VINTED_COLOR_DARK } from "@/components/ui/BrandLogos";
import { VINTED_TIPS, type VintedTip } from "@/lib/vinted-tips";

type Category = VintedTip["category"] | "all";

const CATEGORIES: { id: Category; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All", icon: null },
  { id: "timing", label: "Timing", icon: <Clock className="w-3 h-3" /> },
  { id: "photos", label: "Photos", icon: <Camera className="w-3 h-3" /> },
  { id: "pricing", label: "Pricing", icon: <DollarSign className="w-3 h-3" /> },
  { id: "keywords", label: "SEO", icon: <Hash className="w-3 h-3" /> },
  { id: "trust", label: "Trust", icon: <ShieldCheck className="w-3 h-3" /> },
];

export function VintedTips() {
  const [category, setCategory] = useState<Category>("all");
  const [open, setOpen] = useState<number | null>(0);

  const tips = useMemo(
    () => (category === "all" ? VINTED_TIPS : VINTED_TIPS.filter((t) => t.category === category)),
    [category],
  );

  return (
    <section className="max-w-3xl mx-auto px-4 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border overflow-hidden"
        style={{
          borderColor: `${VINTED_COLOR}22`,
          background: `linear-gradient(180deg, ${VINTED_COLOR}08 0%, transparent 100%)`,
        }}
      >
        <div className="px-5 pt-5 pb-3 border-b" style={{ borderColor: `${VINTED_COLOR}14` }}>
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${VINTED_COLOR} 0%, ${VINTED_COLOR_DARK} 100%)`,
              }}
            >
              <span className="text-white text-[10px] font-black">i</span>
            </div>
            <h2 className="text-[15px] font-bold text-white tracking-[-0.01em]">
              Vinted seller tips
            </h2>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: `${VINTED_COLOR}18`, color: VINTED_COLOR }}
            >
              {VINTED_TIPS.length}
            </span>
          </div>
          <div className="text-[11.5px] text-white/40 ml-8">
            Real seller playbook — bumps, photos, pricing tactics that actually move items.
          </div>
        </div>

        <div className="px-5 pt-3 pb-2 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  setOpen(0);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all"
                style={
                  active
                    ? {
                        borderColor: VINTED_COLOR,
                        background: `${VINTED_COLOR}22`,
                        color: VINTED_COLOR,
                      }
                    : {
                        borderColor: "rgba(255,255,255,0.1)",
                        background: "rgba(255,255,255,0.04)",
                        color: "rgba(255,255,255,0.55)",
                      }
                }
              >
                {cat.icon}
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="p-3 pt-1 space-y-1.5">
          {tips.map((tip, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={`${tip.category}-${tip.title}`}
                className="rounded-lg border overflow-hidden transition-colors"
                style={{
                  borderColor: isOpen ? `${VINTED_COLOR}30` : "rgba(255,255,255,0.06)",
                  background: isOpen ? `${VINTED_COLOR}08` : "rgba(255,255,255,0.02)",
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-white/2 transition-colors"
                >
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex-shrink-0"
                    style={{ background: `${VINTED_COLOR}18`, color: VINTED_COLOR }}
                  >
                    {tip.category}
                  </span>
                  <span className="flex-1 text-[12.5px] font-semibold text-white/85">
                    {tip.title}
                  </span>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-white/40 transition-transform flex-shrink-0"
                    style={{ transform: isOpen ? "rotate(180deg)" : undefined }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3.5 pb-3 text-[12px] text-white/60 leading-relaxed pl-[64px] -mt-0.5">
                        {tip.body}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
