"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, ArrowRight, Search } from "lucide-react";
import { Link } from "@/lib/nav";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { getAllPresets, PRESET_CATEGORIES } from "@/lib/presets";
import type { StylePreset } from "@/lib/types";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

const allPresets = getAllPresets();

type PresetItem = {
  name: string;
  description: string;
  emoji: string;
  tagline: string;
  adjectives: string[];
};

function PresetCard({ presetKey, preset }: { presetKey: StylePreset; preset: PresetItem }) {
  return (
    <Link href={`/new?preset=${presetKey}`}>
      <motion.div
        whileHover={{ y: -3, transition: { duration: 0.15 } }}
        className="group relative rounded-xl border border-white/7 bg-white/2 hover:bg-white/5 hover:border-white/14 transition-all p-4 cursor-pointer h-full"
      >
        <div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(236,72,153,0.04), transparent 70%)",
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <ClayIcon icon={presetIcon(presetKey)} tone={presetTone(presetKey)} size="lg" />
            <span className="text-[10px] font-medium text-violet-400/70 bg-violet-500/10 border border-violet-500/15 px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              Use →
            </span>
          </div>
          <h3 className="text-[13.5px] font-bold text-white/85 mb-0.5">{preset.name}</h3>
          <p className="text-[11.5px] text-white/40 mb-3 line-clamp-2 leading-relaxed">
            {preset.tagline || preset.description}
          </p>
          <div className="flex flex-wrap gap-1">
            {preset.adjectives.slice(0, 3).map((adj) => (
              <span
                key={adj}
                className="text-[10px] text-white/30 bg-white/4 border border-white/6 px-1.5 py-0.5 rounded"
              >
                {adj}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function PagePresets() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Object.entries(PRESET_CATEGORIES);

  const filteredPresets = allPresets.filter(({ key, preset }) => {
    const p = preset as unknown as PresetItem;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.tagline || "").toLowerCase().includes(search.toLowerCase()) ||
      p.adjectives.some((a) => a.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory =
      !activeCategory ||
      (
        PRESET_CATEGORIES[activeCategory as keyof typeof PRESET_CATEGORIES] as StylePreset[]
      )?.includes(key);
    return matchesSearch && matchesCategory;
  });

  return (
    <AppShell>
      <Header title="Style Presets" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center">
                <Layers className="w-4 h-4 text-violet-400" />
              </div>
              <h1 className="text-[20px] font-bold tracking-[-0.03em] text-white/90">
                Style Presets
              </h1>
            </div>
            <p className="text-[13px] text-white/40 ml-11">
              {allPresets.length} curated design languages — each crafted by world-class designers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="space-y-3 mb-6"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search presets..."
                className="w-full h-9 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/80 placeholder-white/25 focus:outline-none focus:border-violet-500/40 transition-all"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setActiveCategory(null)}
                className={`text-[11.5px] px-3 py-1.5 rounded-lg border transition-all ${!activeCategory ? "bg-violet-500/15 border-violet-500/30 text-violet-300" : "border-white/8 text-white/40 hover:text-white/65 hover:border-white/14"}`}
              >
                All
              </button>
              {categories.map(([cat]) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                  className={`text-[11.5px] px-3 py-1.5 rounded-lg border transition-all ${activeCategory === cat ? "bg-violet-500/15 border-violet-500/30 text-violet-300" : "border-white/8 text-white/40 hover:text-white/65 hover:border-white/14"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {search || activeCategory ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
            >
              {filteredPresets.map(({ key, preset }) => (
                <PresetCard key={key} presetKey={key} preset={preset as unknown as PresetItem} />
              ))}
            </motion.div>
          ) : (
            <div className="space-y-8">
              {categories.map(([category, presetKeys], i) => {
                const catPresets = allPresets.filter(({ key }) =>
                  (presetKeys as string[]).includes(key),
                );
                if (!catPresets.length) return null;
                return (
                  <motion.section
                    key={category}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-[13px] font-semibold text-white/60 uppercase tracking-[0.06em]">
                        {category}
                      </h2>
                      <button
                        onClick={() => setActiveCategory(category)}
                        className="text-[11px] text-violet-400/70 hover:text-violet-300 flex items-center gap-1 transition-colors"
                      >
                        See all <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {catPresets.map(({ key, preset }) => (
                        <PresetCard
                          key={key}
                          presetKey={key}
                          preset={preset as unknown as PresetItem}
                        />
                      ))}
                    </div>
                  </motion.section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
