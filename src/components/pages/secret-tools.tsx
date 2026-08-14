"use client";
import { motion } from "framer-motion";
import { Lock, KeyRound, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Link } from "@/lib/nav";
import { VintedBrand } from "@/components/ui/BrandLogos";

export default function PageSecretTools() {
  return (
    <AppShell>
      <Header title="Secret Tools" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
                <Lock className="w-4 h-4 text-white/70" strokeWidth={2.4} />
              </div>
              <h1 className="text-[20px] font-bold tracking-[-0.03em] text-white/90">
                Secret Tools
              </h1>
            </div>
            <p className="text-[13px] text-white/40 ml-11">
              Private tools hidden from the main navigation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            <Link
              href="/vinted"
              className="group flex items-center gap-3 px-4 py-4 rounded-[1.4rem] transition-all hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(160deg, #b8f0ee 0%, #8ddfdd 45%, #5cc7c9 100%)",
                boxShadow:
                  "inset 0 2px 0 rgba(255,255,255,0.7), inset 0 -8px 14px rgba(23,132,138,0.25), 0 12px 22px -12px rgba(92,199,201,0.6)",
                border: "1px solid rgba(255,255,255,0.6)",
              }}
            >
              <span className="flex-1 min-w-0 flex items-baseline gap-1.5 leading-none">
                <VintedBrand colored={false} className="text-[21px] text-[#0a5f66]" />
                <span className="text-[12.5px] font-semibold text-[#0a5f66]/80">Toolkit</span>
              </span>
              <span
                className="text-[9px] font-bold px-1.5 py-0.5 rounded-full text-[#0a5f66]"
                style={{ background: "rgba(255,255,255,0.95)" }}
              >
                FREE
              </span>
              <ChevronRight className="w-4 h-4 text-[#0a5f66]/70 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/secret-tool"
              className="group flex items-center gap-3 px-4 py-4 rounded-[1.4rem] transition-all hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(160deg, #ffffff 0%, #eceff4 45%, #d8dde5 100%)",
                boxShadow:
                  "inset 0 2px 0 rgba(255,255,255,0.9), inset 0 -8px 14px rgba(110,120,140,0.18), 0 12px 22px -12px rgba(70,80,100,0.45)",
                border: "1px solid rgba(255,255,255,0.75)",
              }}
            >
              <KeyRound className="w-4 h-4 text-[#4b5566] flex-shrink-0" strokeWidth={2.4} />
              <span className="flex-1 min-w-0 font-bold text-[13px] leading-none text-[#3a4354]">
                Secret Tool
              </span>
              <span
                className="text-[9px] font-bold px-1.5 py-0.5 rounded-full text-[#5a6474]"
                style={{ background: "rgba(255,255,255,0.95)" }}
              >
                PIN
              </span>
              <ChevronRight className="w-4 h-4 text-[#4b5566]/70 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
