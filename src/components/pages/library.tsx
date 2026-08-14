"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Library, FileText, Copy, Download, Star, Clock, Filter } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { useHistoryStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { getPreset } from "@/lib/presets";
import type { Project } from "@/lib/types";
import toast from "react-hot-toast";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

const TYPE_LABELS: Record<string, string> = {
  landing: "Landing Page",
  saas: "SaaS",
  ecommerce: "E-Commerce",
  portfolio: "Portfolio",
  blog: "Blog",
  corporate: "Corporate",
  dashboard: "Dashboard",
  app: "App",
  restaurant: "Restaurant",
  other: "Other",
};

function PromptCard({ project }: { project: Project }) {
  const preset = getPreset(project.settings.stylePreset);

  const handleCopy = () => {
    if (project.generatedPrompt?.content) {
      navigator.clipboard.writeText(project.generatedPrompt.content);
      toast.success("Prompt copied to clipboard!");
    }
  };

  const handleDownload = () => {
    if (project.generatedPrompt?.content) {
      const blob = new Blob([project.generatedPrompt.content], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${project.settings.name || "prompt"}.md`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Prompt downloaded!");
    }
  };

  const { toggleFavorite } = useHistoryStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-xl border border-white/7 bg-white/2 hover:bg-white/4 hover:border-white/12 transition-all p-4"
    >
      <div className="flex items-start gap-3">
        <ClayIcon
          icon={presetIcon(project.settings.stylePreset)}
          tone={presetTone(project.settings.stylePreset)}
          size="md"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[13px] font-semibold text-white/85 truncate">
                {project.settings.name || project.settings.description.slice(0, 40) + "..."}
              </h3>
              <p className="text-[11.5px] text-white/40 mt-0.5 line-clamp-2 leading-relaxed">
                {project.settings.description}
              </p>
            </div>
            <button
              onClick={() => toggleFavorite(project.id)}
              className={`w-6 h-6 flex items-center justify-center rounded transition-all flex-shrink-0 ${project.favorite ? "text-amber-400" : "text-white/20 hover:text-white/50"}`}
            >
              <Star className="w-3.5 h-3.5" fill={project.favorite ? "currentColor" : "none"} />
            </button>
          </div>
          <div className="flex items-center gap-3 mt-2.5">
            <span className="text-[10.5px] text-white/30 bg-white/5 px-2 py-0.5 rounded">
              {preset?.name || project.settings.stylePreset}
            </span>
            <span className="text-[10.5px] text-white/30 bg-white/5 px-2 py-0.5 rounded">
              {TYPE_LABELS[project.settings.websiteType] || project.settings.websiteType}
            </span>
            {project.generatedPrompt && (
              <span className="text-[10.5px] text-emerald-400/70">
                {project.generatedPrompt.wordCount.toLocaleString()} words
              </span>
            )}
            <span className="text-[10.5px] text-white/22 ml-auto flex items-center gap-1">
              <Clock className="w-3 h-3" /> {formatDate(project.createdAt)}
            </span>
          </div>
          {project.generatedPrompt && (
            <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/9 text-white/55 hover:text-white/80 text-[11px] transition-all"
              >
                <Copy className="w-3 h-3" /> Copy
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/9 text-white/55 hover:text-white/80 text-[11px] transition-all"
              >
                <Download className="w-3 h-3" /> Download .md
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function PageLibrary() {
  const { projects, searchProjects } = useHistoryStore();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = (query ? searchProjects(query) : projects).filter(
    (p) => typeFilter === "all" || p.settings.websiteType === typeFilter,
  );

  const generatedProjects = filtered.filter((p) => p.generatedPrompt);
  const types = Array.from(new Set(projects.map((p) => p.settings.websiteType)));

  return (
    <AppShell>
      <Header title="Prompt Library" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/20 flex items-center justify-center">
                <Library className="w-4 h-4 text-violet-400" />
              </div>
              <h1 className="text-[20px] font-bold tracking-[-0.03em] text-white/90">
                Prompt Library
              </h1>
            </div>
            <p className="text-[13px] text-white/40 ml-11">
              All your generated AI website prompts in one place.
            </p>
          </motion.div>

          {/* Search + Filter */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prompts..."
                className="w-full h-9 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/80 placeholder-white/25 focus:outline-none focus:border-violet-500/40 transition-all"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="h-9 pl-7 pr-7 bg-white/4 border border-white/8 rounded-xl text-[12px] text-white/65 focus:outline-none focus:border-violet-500/40 transition-all appearance-none"
              >
                <option value="all">All types</option>
                {types.map((t) => (
                  <option key={t} value={t}>
                    {TYPE_LABELS[t] || t}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Stats */}
          {projects.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 mb-5 text-[12px] text-white/35"
            >
              <span>
                <span className="text-white/60 font-semibold">{projects.length}</span> total
                projects
              </span>
              <span>
                <span className="text-white/60 font-semibold">{generatedProjects.length}</span> with
                prompts
              </span>
              <span>
                <span className="text-white/60 font-semibold">
                  {projects.filter((p) => p.favorite).length}
                </span>{" "}
                favorites
              </span>
            </motion.div>
          )}

          {/* Prompt list */}
          {generatedProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/4 border border-white/7 flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-white/20" />
              </div>
              <h3 className="text-[14px] font-semibold text-white/40 mb-1">
                {query ? "No results found" : "No prompts yet"}
              </h3>
              <p className="text-[12.5px] text-white/25 max-w-xs leading-relaxed">
                {query
                  ? `No prompts match "${query}".`
                  : "Generate your first AI website prompt to see it here."}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2.5">
              {generatedProjects.map((project) => (
                <PromptCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
