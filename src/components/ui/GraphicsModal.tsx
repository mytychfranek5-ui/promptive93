"use client";
import { motion } from "framer-motion";
import { Image, Cpu, X, ChevronRight } from "lucide-react";
import { Check } from "lucide-react";

interface GraphicsModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (type: "simple" | "advanced") => void;
}

const OPTIONS = [
  {
    id: "simple" as const,
    icon: Image,
    title: "Simple graphics",
    subtitle: "Fast & effective",
    description:
      "Stock photos, clean SVGs, minimal illustrations. Pages load instantly and work on every device.",
    features: [
      "Stock photos (Unsplash API)",
      "Simple icons & SVGs",
      "CSS gradients",
      "Lottie micro-animations",
      "Lighthouse 90+",
    ],
    color: "border-blue-500/30 bg-blue-500/5",
    accent: "text-blue-400",
    badge: "Recommended",
  },
  {
    id: "advanced" as const,
    icon: Cpu,
    title: "Advanced graphics",
    subtitle: "Spectacular WOW effect",
    description:
      "Custom 3D illustrations, WebGL effects, Lottie animations, particle systems. Pages that leave a stunning impression.",
    features: [
      "3D scenes (Three.js / R3F)",
      "WebGL shader effects",
      "Particle systems",
      "Custom AI illustrations",
      "Glitch & distortion FX",
    ],
    color: "border-pink-500/30 bg-pink-500/5",
    accent: "text-pink-400",
    badge: "Premium",
  },
];

export function GraphicsModal({ open, onClose, onSelect }: GraphicsModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="relative w-full max-w-xl z-10"
      >
        <div className="rounded-2xl border border-white/10 bg-[#eef5ff]/95 backdrop-blur-xl overflow-hidden shadow-2xl">
          <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-violet-500 to-pink-500" />
          <div className="p-6">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h2 className="text-[17px] font-bold text-white/90">What type of graphics?</h2>
                <p className="text-[12.5px] text-white/40 mt-0.5">
                  Choose the approach that fits your project
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/8 text-white/40 hover:text-white/70 transition-all"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              {OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <motion.button
                    key={opt.id}
                    whileHover={{ y: -2 }}
                    onClick={() => {
                      onSelect(opt.id);
                      onClose();
                    }}
                    className={`relative p-4 rounded-xl border text-left transition-all cursor-pointer ${opt.color} hover:brightness-125`}
                  >
                    <div className="absolute top-3 right-3">
                      <span
                        className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full border ${opt.id === "simple" ? "border-blue-500/30 text-blue-400" : "border-pink-500/30 text-pink-400"} bg-white/5`}
                      >
                        {opt.badge}
                      </span>
                    </div>
                    <Icon className={`w-5 h-5 ${opt.accent} mb-3`} />
                    <div className={`text-[14px] font-bold ${opt.accent} mb-0.5`}>{opt.title}</div>
                    <div className="text-[11px] text-white/40 mb-3">{opt.subtitle}</div>
                    <p className="text-[11.5px] text-white/55 leading-relaxed mb-3">
                      {opt.description}
                    </p>
                    <ul className="space-y-1">
                      {opt.features.map((f) => (
                        <li
                          key={f}
                          className={`text-[10.5px] ${opt.accent} flex items-center gap-1.5 opacity-75`}
                        >
                          <Check className="w-3 h-3 flex-shrink-0" strokeWidth={3} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className={`flex items-center gap-1 mt-3 text-[11px] ${opt.accent} font-medium`}
                    >
                      Select <ChevronRight className="w-3 h-3" />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <p className="mt-4 text-[11px] text-white/25 text-center">
              AI agents will tailor graphic specs and animations to your chosen approach.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
