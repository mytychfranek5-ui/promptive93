"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Project,
  ProjectSettings,
  AgentOutput,
  GeneratedPrompt,
  HistoryEntry,
} from "@/lib/types";
import { generateId } from "@/lib/utils";

// ─── Default Settings ─────────────────────────────────────────────────
export const DEFAULT_SETTINGS: ProjectSettings = {
  name: "",
  description: "",
  websiteType: "landing",
  industry: "technology",
  targetAudience: "",
  brandPersonality: ["professional", "modern"],
  businessGoals: ["leads", "awareness"],
  language: "English",
  tone: "professional",
  targetCountry: "Global",
  targetDevices: ["desktop", "mobile"],
  darkMode: "dark",
  framework: "nextjs",
  animationLib: ["framer-motion"],
  stylePreset: "startup",
  designStyle: undefined,
  animationLevel: 3,
  creativityLevel: 4,
  luxuryLevel: 3,
  appleFeeling: 60,
  minimalism: 50,
  interactivity: 70,
  performancePriority: 80,
  seoPriority: 70,
  accessibilityPriority: 80,
  customInstructions: "",
  graphicsComplexity: "simple",
  maxSuiteMode: false,
  animationMode: "static",
  includeSeoPositioning: false,
  aiTarget: "claude-code",
  redesignMode: false,
  currentSiteUrl: "",
  redesignGoals: "",
};

// ─── UI Store ─────────────────────────────────────────────────────────
interface UIState {
  sidebarOpen: boolean;
  activeSection: string;
  setSidebarOpen: (open: boolean) => void;
  setActiveSection: (section: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  activeSection: "dashboard",
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveSection: (section) => set({ activeSection: section }),
}));

// ─── Project Store ─────────────────────────────────────────────────────
interface ProjectState {
  currentProject: Project | null;
  settings: ProjectSettings;
  agentOutputs: Record<string, AgentOutput>;
  isGenerating: boolean;
  generationProgress: number;
  generatedPrompt: GeneratedPrompt | null;

  setSettings: (settings: Partial<ProjectSettings>) => void;
  resetSettings: () => void;
  setCurrentProject: (project: Project | null) => void;
  updateAgentOutput: (agentId: string, output: AgentOutput) => void;
  setGenerating: (generating: boolean) => void;
  setGenerationProgress: (progress: number) => void;
  setGeneratedPrompt: (prompt: GeneratedPrompt | null) => void;
  createNewProject: () => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  currentProject: null,
  settings: DEFAULT_SETTINGS,
  agentOutputs: {},
  isGenerating: false,
  generationProgress: 0,
  generatedPrompt: null,

  setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),

  resetSettings: () => set({ settings: DEFAULT_SETTINGS }),

  setCurrentProject: (project) => set({ currentProject: project }),

  updateAgentOutput: (agentId, output) =>
    set((state) => ({
      agentOutputs: { ...state.agentOutputs, [agentId]: output },
    })),

  setGenerating: (generating) => set({ isGenerating: generating }),

  setGenerationProgress: (progress) => set({ generationProgress: progress }),

  setGeneratedPrompt: (prompt) => set({ generatedPrompt: prompt }),

  createNewProject: () =>
    set({
      currentProject: null,
      agentOutputs: {},
      generatedPrompt: null,
      isGenerating: false,
      generationProgress: 0,
    }),
}));

// ─── Preferences Store ────────────────────────────────────────────────
// User-editable defaults, persisted to localStorage. Surfaced on the
// Settings page so every row is a real, editable control.
export interface Preferences {
  maxOutputWords: number;
  qualityLevel: "Draft" | "Standard" | "High" | "Ultra";
  defaultPreset: string;
  defaultFramework: string;
  defaultAnimationLevel: number; // 0–5
  maxHistoryItems: number;
  interfaceLanguage: string;
  contentLanguage: string;
  browserNotificationsEnabled: boolean;
  notificationSoundEnabled: boolean;
  customAvatarUrl: string | null;
}

export const DEFAULT_PREFERENCES: Preferences = {
  maxOutputWords: 15000,
  qualityLevel: "High",
  defaultPreset: "startup",
  defaultFramework: "nextjs",
  defaultAnimationLevel: 3,
  maxHistoryItems: 100,
  interfaceLanguage: "English",
  contentLanguage: "English (US)",
  browserNotificationsEnabled: true,
  notificationSoundEnabled: true,
  customAvatarUrl: null,
};

interface PreferencesState extends Preferences {
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
  resetPreferences: () => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,
      setPreference: (key, value) => set({ [key]: value } as Partial<PreferencesState>),
      resetPreferences: () => set({ ...DEFAULT_PREFERENCES }),
    }),
    { name: "promptive-preferences" },
  ),
);

// ─── History Store ────────────────────────────────────────────────────
interface HistoryState {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleFavorite: (id: string) => void;
  getRecentProjects: (limit?: number) => Project[];
  getFavoriteProjects: () => Project[];
  searchProjects: (query: string) => Project[];
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      projects: [],

      addProject: (project) =>
        set((state) => ({
          projects: [project, ...state.projects].slice(0, 100), // Keep last 100
        })),

      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p,
          ),
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),

      toggleFavorite: (id) =>
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)),
        })),

      getRecentProjects: (limit = 10) =>
        get()
          .projects.filter((p) => p.status === "complete")
          .slice(0, limit),

      getFavoriteProjects: () => get().projects.filter((p) => p.favorite),

      searchProjects: (query) => {
        const q = query.toLowerCase();
        return get().projects.filter(
          (p) =>
            p.settings.name.toLowerCase().includes(q) ||
            p.settings.description.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)),
        );
      },
    }),
    {
      name: "promptive-history",
      partialize: (state) => ({ projects: state.projects }),
    },
  ),
);

// ─── Factory Functions ─────────────────────────────────────────────────
export function createProject(settings: ProjectSettings): Project {
  const now = new Date().toISOString();
  return {
    id: generateId(),
    settings,
    agentOutputs: [],
    status: "draft",
    favorite: false,
    tags: [settings.stylePreset, settings.websiteType, settings.industry],
    createdAt: now,
    updatedAt: now,
  };
}

export function createHistoryEntry(project: Project): HistoryEntry {
  return {
    id: generateId(),
    projectId: project.id,
    projectName: project.settings.name || "Untitled Project",
    description: project.settings.description,
    preset: project.settings.stylePreset,
    wordCount: project.generatedPrompt?.wordCount || 0,
    qualityScore: project.generatedPrompt?.qualityScore || 0,
    createdAt: project.createdAt,
    favorite: project.favorite,
    tags: project.tags,
  };
}
