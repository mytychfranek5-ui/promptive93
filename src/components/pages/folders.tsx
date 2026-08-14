"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FolderOpen, FolderPlus, Folder, X } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { useHistoryStore } from "@/lib/store";
import { getPreset } from "@/lib/presets";
import { formatDate } from "@/lib/utils";
import type { Project } from "@/lib/types";
import toast from "react-hot-toast";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { presetIcon, presetTone } from "@/lib/preset-icons";

const FOLDER_COLORS = [
  {
    bg: "bg-violet-500/15",
    border: "border-violet-500/25",
    text: "text-violet-400",
    dot: "bg-violet-400",
  },
  { bg: "bg-pink-500/15", border: "border-pink-500/25", text: "text-pink-400", dot: "bg-pink-400" },
  { bg: "bg-blue-500/15", border: "border-blue-500/25", text: "text-blue-400", dot: "bg-blue-400" },
  {
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/25",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  {
    bg: "bg-amber-500/15",
    border: "border-amber-500/25",
    text: "text-amber-400",
    dot: "bg-amber-400",
  },
];

interface FolderData {
  id: string;
  name: string;
  colorIndex: number;
  projectIds: string[];
}

function useFolders() {
  const [folders, setFolders] = useState<FolderData[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("pf-folders") || "[]");
    } catch {
      return [];
    }
  });
  const save = (f: FolderData[]) => {
    setFolders(f);
    localStorage.setItem("pf-folders", JSON.stringify(f));
  };
  return {
    folders,
    createFolder: (name: string, colorIndex: number) =>
      save([...folders, { id: crypto.randomUUID(), name, colorIndex, projectIds: [] }]),
    deleteFolder: (id: string) => save(folders.filter((f) => f.id !== id)),
    addToFolder: (folderId: string, projectId: string) =>
      save(
        folders.map((f) =>
          f.id === folderId && !f.projectIds.includes(projectId)
            ? { ...f, projectIds: [...f.projectIds, projectId] }
            : f,
        ),
      ),
    removeFromFolder: (folderId: string, projectId: string) =>
      save(
        folders.map((f) =>
          f.id === folderId
            ? { ...f, projectIds: f.projectIds.filter((id) => id !== projectId) }
            : f,
        ),
      ),
  };
}

function CreateFolderModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (name: string, ci: number) => void;
}) {
  const [name, setName] = useState("");
  const [ci, setCi] = useState(0);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-sm z-10 rounded-2xl border border-white/10 bg-[#eef5ff]/95 p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-bold text-white/85">New folder</h3>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/8 text-white/30 transition-all"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && name.trim()) {
              onCreate(name.trim(), ci);
              onClose();
            }
          }}
          placeholder="Folder name..."
          className="w-full h-10 px-3 bg-white/4 border border-white/8 rounded-xl text-[13px] text-white/85 placeholder-white/25 focus:outline-none focus:border-violet-500/40 transition-all mb-4"
        />
        <div className="flex items-center gap-2 mb-5">
          {FOLDER_COLORS.map((c, i) => (
            <button
              key={i}
              onClick={() => setCi(i)}
              className={`w-7 h-7 rounded-lg border-2 transition-all ${c.bg} ${ci === i ? "scale-110 border-white/40" : "border-transparent opacity-50 hover:opacity-80"}`}
            />
          ))}
        </div>
        <button
          disabled={!name.trim()}
          onClick={() => {
            if (name.trim()) {
              onCreate(name.trim(), ci);
              onClose();
            }
          }}
          className="w-full h-9 rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 text-[13px] font-semibold text-white disabled:opacity-40 hover:from-pink-500 hover:to-violet-500 transition-all"
        >
          Create folder
        </button>
      </motion.div>
    </div>
  );
}

function FolderCard({
  folder,
  projects,
  onDelete,
  onRemove,
}: {
  folder: FolderData;
  projects: Project[];
  onDelete: () => void;
  onRemove: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const c = FOLDER_COLORS[folder.colorIndex] || FOLDER_COLORS[0];
  return (
    <motion.div layout className={`rounded-xl border ${c.border} ${c.bg} overflow-hidden`}>
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-3 p-4 hover:bg-white/3 transition-all"
      >
        <Folder className={`w-4 h-4 ${c.text} flex-shrink-0`} />
        <span className="flex-1 text-[13px] font-semibold text-white/80 text-left">
          {folder.name}
        </span>
        <span className="text-[11px] text-white/30 mr-2">{projects.length}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500/15 text-white/20 hover:text-red-400 transition-all"
        >
          <X className="w-3 h-3" />
        </button>
      </button>
      {expanded && (
        <div className="px-4 pb-4 space-y-2">
          {projects.length === 0 ? (
            <p className="text-[12px] text-white/25 py-3 text-center">No projects yet.</p>
          ) : (
            projects.map((p) => {
              const preset = getPreset(p.settings.stylePreset);
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-2 py-2 px-3 rounded-lg bg-white/3 border border-white/5"
                >
                  <ClayIcon
                    icon={presetIcon(p.settings.stylePreset)}
                    tone={presetTone(p.settings.stylePreset)}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-white/75 truncate">
                      {p.settings.name || p.settings.description.slice(0, 35)}
                    </div>
                    <div className="text-[11px] text-white/30">{formatDate(p.createdAt)}</div>
                  </div>
                  <button
                    onClick={() => onRemove(p.id)}
                    className="w-5 h-5 flex items-center justify-center rounded hover:bg-white/8 text-white/20 hover:text-white/50 transition-all"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function PageFolders() {
  const { projects } = useHistoryStore();
  const { folders, createFolder, deleteFolder, addToFolder, removeFromFolder } = useFolders();
  const [showCreate, setShowCreate] = useState(false);
  const [addingTo, setAddingTo] = useState<string | null>(null);

  const unorganized = projects.filter((p) => !folders.some((f) => f.projectIds.includes(p.id)));

  return (
    <AppShell>
      <Header title="Folders" />
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start justify-between mb-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                  <FolderOpen className="w-4 h-4 text-blue-400" />
                </div>
                <h1 className="text-[20px] font-bold tracking-[-0.03em] text-white/90">Folders</h1>
              </div>
              <p className="text-[13px] text-white/40 ml-11">
                Organize your prompts into custom folders.
              </p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-pink-600/80 to-violet-600/80 hover:from-pink-500 hover:to-violet-500 text-white text-[12.5px] font-semibold transition-all"
            >
              <FolderPlus className="w-3.5 h-3.5" /> New folder
            </button>
          </motion.div>

          {folders.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/4 border border-white/7 flex items-center justify-center mb-4">
                <FolderOpen className="w-6 h-6 text-white/20" />
              </div>
              <h3 className="text-[14px] font-semibold text-white/40 mb-1">No folders yet</h3>
              <p className="text-[12.5px] text-white/25 max-w-xs leading-relaxed">
                Create folders to organize your prompts by project, client, or category.
              </p>
              <button
                onClick={() => setShowCreate(true)}
                className="mt-5 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/8 border border-white/8 text-white/55 text-[12.5px] font-medium transition-all"
              >
                <FolderPlus className="w-3.5 h-3.5" /> Create your first folder
              </button>
            </motion.div>
          )}

          {folders.length > 0 && (
            <div className="space-y-3 mb-8">
              {folders.map((f) => (
                <FolderCard
                  key={f.id}
                  folder={f}
                  projects={projects.filter((p) => f.projectIds.includes(p.id))}
                  onDelete={() => deleteFolder(f.id)}
                  onRemove={(pid) => removeFromFolder(f.id, pid)}
                />
              ))}
            </div>
          )}

          {unorganized.length > 0 && folders.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-[12px] font-semibold text-white/35 uppercase tracking-[0.06em] mb-3">
                Unfiled ({unorganized.length})
              </h2>
              <div className="space-y-2">
                {unorganized.map((p) => {
                  const preset = getPreset(p.settings.stylePreset);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-3 rounded-xl border border-white/6 bg-white/2 hover:bg-white/4 transition-all"
                    >
                      <ClayIcon
                        icon={presetIcon(p.settings.stylePreset)}
                        tone={presetTone(p.settings.stylePreset)}
                        size="md"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[12.5px] font-medium text-white/70 truncate">
                          {p.settings.name || p.settings.description.slice(0, 50)}
                        </div>
                        <div className="text-[11px] text-white/30">{formatDate(p.createdAt)}</div>
                      </div>
                      {addingTo === p.id ? (
                        <div className="flex items-center gap-1.5">
                          {folders.map((f) => {
                            const c = FOLDER_COLORS[f.colorIndex] || FOLDER_COLORS[0];
                            return (
                              <button
                                key={f.id}
                                onClick={() => {
                                  addToFolder(f.id, p.id);
                                  setAddingTo(null);
                                  toast.success(`Added to "${f.name}"`);
                                }}
                                className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-medium transition-all ${c.bg} ${c.border} ${c.text}`}
                              >
                                {f.name}
                              </button>
                            );
                          })}
                          <button
                            onClick={() => setAddingTo(null)}
                            className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/8 text-white/30"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAddingTo(p.id)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/9 border border-white/8 text-white/35 hover:text-white/60 text-[10.5px] transition-all"
                        >
                          <FolderPlus className="w-3 h-3" /> Add to folder
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
      {showCreate && (
        <CreateFolderModal
          onClose={() => setShowCreate(false)}
          onCreate={(name, ci) => {
            createFolder(name, ci);
            toast.success(`Folder "${name}" created!`);
          }}
        />
      )}
    </AppShell>
  );
}
