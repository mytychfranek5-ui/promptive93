"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Star,
  Trash2,
  Copy,
  Download,
  ExternalLink,
  Clock,
  FileText,
  ChevronRight,
  Filter,
  Grid,
  List,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useHistoryStore } from "@/lib/store";
import { getPreset } from "@/lib/presets";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

export function HistoryPage() {
  const { projects, deleteProject, toggleFavorite, searchProjects } = useHistoryStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [filter, setFilter] = useState<"all" | "favorites">("all");

  const displayed = searchQuery
    ? searchProjects(searchQuery)
    : filter === "favorites"
      ? projects.filter((p) => p.favorite)
      : projects;

  const handleDelete = (id: string) => {
    deleteProject(id);
    toast.success("Project deleted");
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Prompt copied!");
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Header title="History" subtitle="Projects" />

      <div className="border-b border-white/5 px-6 py-3 flex items-center gap-3 flex-shrink-0">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full h-8 pl-8 pr-3 bg-white/4 border border-white/8 rounded-lg text-[12.5px] text-white/80 placeholder-white/25 focus:outline-none focus:border-white/25 transition-all"
          />
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all",
              filter === "all" ? "bg-white/8 text-white/85" : "text-white/40 hover:text-white/65",
            )}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setFilter("favorites")}
            className={cn(
              "px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all",
              filter === "favorites"
                ? "bg-white/8 text-white/85"
                : "text-white/40 hover:text-white/65",
            )}
          >
            Favorites ({projects.filter((p) => p.favorite).length})
          </button>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "w-7 h-7 flex items-center justify-center rounded-md transition-colors",
              viewMode === "list"
                ? "bg-white/8 text-white/80"
                : "text-white/30 hover:text-white/55",
            )}
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={cn(
              "w-7 h-7 flex items-center justify-center rounded-md transition-colors",
              viewMode === "grid"
                ? "bg-white/8 text-white/80"
                : "text-white/30 hover:text-white/55",
            )}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {displayed.length === 0 ? (
          <EmptyState />
        ) : viewMode === "list" ? (
          <div className="space-y-2">
            <AnimatePresence>
              {displayed.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                >
                  <ProjectListRow
                    project={project}
                    onDelete={() => handleDelete(project.id)}
                    onToggleFavorite={() => toggleFavorite(project.id)}
                    onCopy={() =>
                      project.generatedPrompt && handleCopy(project.generatedPrompt.content)
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            <AnimatePresence>
              {displayed.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <ProjectCard
                    project={project}
                    onDelete={() => handleDelete(project.id)}
                    onToggleFavorite={() => toggleFavorite(project.id)}
                    onCopy={() =>
                      project.generatedPrompt && handleCopy(project.generatedPrompt.content)
                    }
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectListRow({
  project,
  onDelete,
  onToggleFavorite,
  onCopy,
}: {
  project: import("@/lib/types").Project;
  onDelete: () => void;
  onToggleFavorite: () => void;
  onCopy: () => void;
}) {
  const preset = getPreset(project.settings.stylePreset);

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-white/5 hover:border-white/9 hover:bg-white/2 transition-all group">
      <ClayIcon
        icon={presetIcon(project.settings.stylePreset)}
        tone={presetTone(project.settings.stylePreset)}
        size="sm"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-white/85 truncate">
            {project.settings.name || "Untitled Project"}
          </span>
          {project.favorite && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
        </div>
        <div className="text-[11.5px] text-white/35 truncate mt-0.5">
          {project.settings.description}
        </div>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        {project.generatedPrompt && (
          <div className="text-[11.5px] text-white/35 tabular-nums">
            {project.generatedPrompt.wordCount.toLocaleString()}w
          </div>
        )}
        {project.generatedPrompt && (
          <div className="text-[11.5px]">
            <span
              className={cn(
                "font-medium tabular-nums",
                project.generatedPrompt.qualityScore >= 80
                  ? "text-emerald-400"
                  : project.generatedPrompt.qualityScore >= 60
                    ? "text-amber-400"
                    : "text-white/40",
              )}
            >
              {project.generatedPrompt.qualityScore}%
            </span>
          </div>
        )}
        <Badge variant="violet" className="text-[10.5px]">
          {preset.name}
        </Badge>
        <div className="text-[11px] text-white/25 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {formatDate(project.createdAt)}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onCopy}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/8 text-white/40 hover:text-white/70 transition-all"
          >
            <Copy className="w-3 h-3" />
          </button>
          <button
            onClick={onToggleFavorite}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/8 transition-all"
          >
            <Star
              className={cn(
                "w-3 h-3 transition-colors",
                project.favorite
                  ? "text-amber-400 fill-amber-400"
                  : "text-white/40 hover:text-amber-400",
              )}
            />
          </button>
          <button
            onClick={onDelete}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500/15 text-white/30 hover:text-red-400 transition-all"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  onDelete,
  onToggleFavorite,
  onCopy,
}: {
  project: import("@/lib/types").Project;
  onDelete: () => void;
  onToggleFavorite: () => void;
  onCopy: () => void;
}) {
  const preset = getPreset(project.settings.stylePreset);

  return (
    <div className="card p-4 space-y-3 group">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <ClayIcon
            icon={presetIcon(project.settings.stylePreset)}
            tone={presetTone(project.settings.stylePreset)}
            size="sm"
          />
          <Badge variant="violet">{preset.name}</Badge>
        </div>
        <button onClick={onToggleFavorite}>
          <Star
            className={cn(
              "w-3.5 h-3.5 transition-colors",
              project.favorite
                ? "text-amber-400 fill-amber-400"
                : "text-white/20 hover:text-amber-400",
            )}
          />
        </button>
      </div>
      <div>
        <div className="text-[13px] font-semibold text-white/85 mb-0.5 truncate">
          {project.settings.name || "Untitled"}
        </div>
        <div className="text-[11.5px] text-white/35 line-clamp-2 leading-relaxed">
          {project.settings.description}
        </div>
      </div>
      {project.generatedPrompt && (
        <div className="flex items-center gap-3 pt-1 border-t border-white/5 text-[11px]">
          <span className="text-white/35">
            {project.generatedPrompt.wordCount.toLocaleString()} words
          </span>
          <span className="text-emerald-400 font-medium">
            {project.generatedPrompt.qualityScore}% quality
          </span>
          <span className="ml-auto text-white/25">{formatDate(project.createdAt)}</span>
        </div>
      )}
      <div className="flex items-center gap-1.5 pt-1">
        <Button variant="secondary" size="sm" className="flex-1" onClick={onCopy}>
          <Copy className="w-3 h-3 mr-1" />
          Copy
        </Button>
        <button
          onClick={onDelete}
          className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-500/15 text-white/30 hover:text-red-400 transition-all border border-white/7"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-12 h-12 rounded-2xl bg-white/4 border border-white/7 flex items-center justify-center mb-4">
        <FileText className="w-5 h-5 text-white/25" />
      </div>
      <div className="text-[14px] font-semibold text-white/60 mb-1">No projects yet</div>
      <div className="text-[12.5px] text-white/30 mb-6 max-w-xs">
        Create your first project and your generated prompts will appear here.
      </div>
      <Button variant="gradient" size="sm">
        <a href="/new">Create First Project</a>
      </Button>
    </div>
  );
}
