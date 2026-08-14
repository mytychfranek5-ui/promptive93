"use client";
import { motion } from "framer-motion";
import { Link } from "@/lib/nav";
import { ArrowRight, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { getAllPresets, PRESET_CATEGORIES, getPreset } from "@/lib/presets";
import type { StylePreset } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

const TEMPLATES = [
  {
    name: "SaaS Growth Landing",
    preset: "startup" as StylePreset,
    type: "landing",
    desc: "Conversion-optimized SaaS landing with dark glassmorphism, feature bento grid, and pricing section.",
    tags: ["popular", "dark"],
    wordEstimate: "~9,000",
  },
  {
    name: "Luxury Fashion Brand",
    preset: "luxury" as StylePreset,
    type: "ecommerce",
    desc: "Editorial luxury fashion with full-bleed photography, gold accents, and cinematic scroll.",
    tags: ["editorial", "premium"],
    wordEstimate: "~11,000",
  },
  {
    name: "AI Product Showcase",
    preset: "ai" as StylePreset,
    type: "landing",
    desc: "Neural network vibes with animated particle background, capability cards, and API playground.",
    tags: ["tech", "popular"],
    wordEstimate: "~10,000",
  },
  {
    name: "Creative Agency Portfolio",
    preset: "agency" as StylePreset,
    type: "portfolio",
    desc: "Bold agency site with work showcase, theatrical animations, and magnetic cursor effects.",
    tags: ["creative", "animated"],
    wordEstimate: "~8,500",
  },
  {
    name: "Fine Dining Restaurant",
    preset: "restaurant" as StylePreset,
    type: "restaurant",
    desc: "Warm editorial restaurant with menu photography, reservation system, and chef story.",
    tags: ["warm", "conversion"],
    wordEstimate: "~7,500",
  },
  {
    name: "Premium Hotel Resort",
    preset: "hotel" as StylePreset,
    type: "hotel",
    desc: "Full-bleed resort photography, room showcase, and booking system integration.",
    tags: ["luxury", "booking"],
    wordEstimate: "~8,000",
  },
  {
    name: "Developer Portfolio",
    preset: "portfolio" as StylePreset,
    type: "portfolio",
    desc: "Stunning developer portfolio with project case studies, skills visualization, and GitHub integration.",
    tags: ["personal", "tech"],
    wordEstimate: "~7,000",
  },
  {
    name: "Apple-Style Product",
    preset: "apple" as StylePreset,
    type: "landing",
    desc: "Meticulous Apple-quality product page with parallax sections and cinematic product reveals.",
    tags: ["premium", "minimal"],
    wordEstimate: "~12,000",
  },
  {
    name: "Cyberpunk Gaming Studio",
    preset: "cyberpunk" as StylePreset,
    type: "gaming",
    desc: "Neon-soaked gaming studio with glitch effects, HUD UI, and particle systems.",
    tags: ["dark", "animated"],
    wordEstimate: "~8,000",
  },
  {
    name: "Fintech Banking App",
    preset: "fintech" as StylePreset,
    type: "saas",
    desc: "Trust-first banking landing with dashboard mockup, security badges, and conversion flow.",
    tags: ["trust", "conversion"],
    wordEstimate: "~9,000",
  },
  {
    name: "Architecture Firm",
    preset: "architecture" as StylePreset,
    type: "portfolio",
    desc: "Spatial architecture portfolio with project photography, team section, and process timeline.",
    tags: ["minimal", "premium"],
    wordEstimate: "~8,500",
  },
  {
    name: "Ultra-Minimal Portfolio",
    preset: "minimal" as StylePreset,
    type: "portfolio",
    desc: "Swiss-design minimalism with typography-driven layout and zero unnecessary elements.",
    tags: ["minimal", "typography"],
    wordEstimate: "~6,000",
  },
];

export function TemplatesPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header title="Templates" subtitle="Library" />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-5xl mx-auto space-y-8">
          <div>
            <h2 className="text-[20px] font-bold tracking-[-0.03em] text-white/90 mb-1">
              Curated templates
            </h2>
            <p className="text-[13px] text-white/40">
              Pre-configured projects with expert settings for every use case.
            </p>
          </div>

          {Object.entries(PRESET_CATEGORIES)
            .slice(0, -1)
            .map(([category, presetKeys]) => {
              const categoryTemplates = TEMPLATES.filter((t) => presetKeys.includes(t.preset));
              if (categoryTemplates.length === 0) return null;
              return (
                <section key={category}>
                  <div className="text-[11.5px] font-semibold text-white/28 uppercase tracking-[0.08em] mb-3">
                    {category}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {categoryTemplates.map((template, i) => (
                      <TemplateCard key={template.name} template={template} index={i} />
                    ))}
                  </div>
                </section>
              );
            })}

          {/* All templates grid */}
          <section>
            <div className="text-[11.5px] font-semibold text-white/28 uppercase tracking-[0.08em] mb-3">
              All Templates
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TEMPLATES.map((template, i) => (
                <TemplateCard key={template.name + "-all"} template={template} index={i} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ template, index }: { template: (typeof TEMPLATES)[0]; index: number }) {
  const preset = getPreset(template.preset);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.04,
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      }}
    >
      <Link href={`/new?preset=${template.preset}&template=${encodeURIComponent(template.name)}`}>
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          className="card p-4 space-y-3 cursor-pointer group h-full"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ClayIcon
                icon={presetIcon(template.preset)}
                tone={presetTone(template.preset)}
                size="sm"
              />
              <div className="min-w-0">
                <Badge variant="violet" className="text-[10.5px] truncate max-w-[110px] block">
                  {preset.name}
                </Badge>
              </div>
            </div>
            <div className="text-[11px] text-white/28 tabular-nums whitespace-nowrap flex-shrink-0">
              {template.wordEstimate}
            </div>
          </div>

          <div>
            <div className="text-[13px] font-semibold text-white/85 group-hover:text-white transition-colors mb-1">
              {template.name}
            </div>
            <p className="text-[11.5px] text-white/38 leading-relaxed line-clamp-3">
              {template.desc}
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {template.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-[12px] text-violet-400/60 group-hover:text-violet-400 transition-colors pt-1 border-t border-white/5">
            <Sparkles className="w-3 h-3" />
            <span>Use this template</span>
            <ArrowRight className="w-3 h-3 ml-auto" />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
