"use client";

import { motion } from "framer-motion";
import { ArrowRight, Captions, Mic, Clapperboard, ExternalLink, Sparkles } from "lucide-react";

/**
 * Cross-promo banner for Trackly — the browser video toolkit.
 * Ultra-minimalist, aesthetic design matching modern studio styling.
 */
export function TracklyBanner() {
  return (
    <motion.a
      href="https://trackly.promptive.pl"
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative block overflow-hidden rounded-2xl bg-white border border-zinc-200 p-6 shadow-sm hover:border-zinc-300 hover:shadow-md transition-all duration-200"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
            <Clapperboard className="w-5.5 h-5.5" strokeWidth={2} />
          </div>

          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600">
                <Sparkles className="w-3 h-3 text-indigo-500" />
                Trackly Video Studio
              </span>
              <span className="text-[11px] text-zinc-400 font-medium">Free Browser Tool</span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-zinc-900 tracking-tight flex items-center gap-1.5">
              Meet Trackly — your video toolkit
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>

            <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed max-w-xl">
              Auto-caption clips, generate voice-overs in 5 voices, trim, extract audio, change
              speed &amp; merge — 100% free in your browser.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 border border-zinc-200/80 px-2.5 py-1 text-xs font-medium text-zinc-700">
                <Captions className="w-3.5 h-3.5 text-indigo-600" /> Auto captions
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-50 border border-zinc-200/80 px-2.5 py-1 text-xs font-medium text-zinc-700">
                <Mic className="w-3.5 h-3.5 text-indigo-600" /> Text-to-speech
              </span>
              <span className="text-xs text-zinc-400 font-medium ml-1">+ 4 editing tools</span>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 self-end sm:self-center">
          <span className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 text-white px-4 py-2.5 text-xs font-semibold group-hover:bg-zinc-800 transition-colors shadow-sm">
            Open Trackly
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}
