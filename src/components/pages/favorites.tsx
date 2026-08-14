"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Search, Copy, Download, Trash2, Clock } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { useHistoryStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { getPreset } from "@/lib/presets";
import type { Project } from "@/lib/types";
import toast from "react-hot-toast";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

function FavoriteCard({ project }: { project: Project }) {
  const preset = getPreset(project.settings.stylePreset);
  const { toggleFavorite, deleteProject } = useHistoryStore();

  const handleCopy = () => {
    if (project.generatedPrompt?.content) {
      navigator.clipboard.writeText(project.generatedPrompt.content);
      toast.success("Prompt copied!");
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
      toast.success("Downloaded!");
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group rounded-xl border border-amber-500/12 bg-amber-500/3 hover:bg-amber-500/6 hover:border-amber-500/20 transition-all p-4"
    >
      <div className="flex items-start gap-3">
        <ClayIcon
          icon={presetIcon(project.settings.stylePreset)}
          tone={presetTone(project.settings.stylePreset)}
          size="md"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-[13px] font-semibold text-white/85 truncate">
                {project.settings.name || project.settings.description.slice(0, 50) + "..."}
              </h3>
              <p className="text-[11.5px] text-white/40 mt-0.5 line-clamp-2 leading-relaxed">
                {project.settings.description}
              </p>
            </div>
            <button
              onClick={() => toggleFavorite(project.id)}
              className="w-6 h-6 flex items-center justify-center rounded text-amber-400 hover:text-amber-300 transition-colors flex-shrink-0"
            >
              <Star className="w-3.5 h-3.5" fill="currentColor" />
            </button>
          </div>
          <div className="flex items-center gap-2.5 mt-2.5">
            <span className="text-[10.5px] text-white/30 bg-white/5 px-2 py-0.5 rounded">
              {preset?.name}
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
          <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
            {project.generatedPrompt && (
              <>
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
                  <Download className="w-3 h-3" /> Download
                </button>
              </>
            )}
            <button
              onClick={() => {
                if (confirm("Remove this project?")) deleteProject(project.id);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-red-500/15 text-white/30 hover:text-red-400 text-[11px] transition-all ml-auto"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PageFavorites() {
  const { getFavoriteProjects, searchProjects } = useHistoryStore();
  const [query, setQuery] = useState("");

  const favorites = getFavoriteProjects();
  const filtered = query ? searchProjects(query).filter((p) => p.favorite) : favorites;

  return (
    <AppShell>
      <Header title="Favorites" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/20 flex items-center justify-center">
                <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
              </div>
              <h1 className="text-[20px] font-bold tracking-[-0.03em] text-white/90">Favorites</h1>
            </div>
            <p className="text-[13px] text-white/40 ml-11">
              Your starred prompts, always within reach.
            </p>
          </motion.div>

          {favorites.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mb-5"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search favorites..."
                  className="w-full h-9 pl-9 pr-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/80 placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all"
                />
              </div>
            </motion.div>
          )}

          {favorites.length > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-[12px] text-white/35 mb-5"
            >
              <span className="text-amber-400/80 font-semibold">{favorites.length}</span> favorited
              prompt{favorites.length !== 1 ? "s" : ""}
            </motion.p>
          )}

          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500/8 border border-amber-500/15 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-amber-400/40" />
              </div>
              <h3 className="text-[14px] font-semibold text-white/40 mb-1">
                {query ? "No results" : "No favorites yet"}
              </h3>
              <p className="text-[12.5px] text-white/25 max-w-xs leading-relaxed">
                {query
                  ? `No favorites match "${query}".`
                  : "Star a prompt in the Library or History to save it here."}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((p) => (
                <FavoriteCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
