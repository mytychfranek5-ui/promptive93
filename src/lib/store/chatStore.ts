"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Attachment = {
  dataUrl: string;
  mimeType: string;
  data: string;
  name?: string;
};

export type Msg = {
  role: "user" | "assistant";
  content: string;
  images?: Attachment[];
  replyTo?: {
    role: "user" | "assistant";
    content: string;
  } | null;
  action?: {
    tool: string;
    label: string;
    href: string;
    external?: boolean;
    payload?: Record<string, unknown>;
  } | null;
  siteBuild?: {
    settings: Record<string, unknown>;
  } | null;
};

export interface ChatSession {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  mode: "build" | "prompt";
  messages: Msg[];
}

interface ChatStoreState {
  sessions: ChatSession[];
  activeSessionId: string | null;
  setActiveSessionId: (id: string | null) => void;
  createSession: (initialPrompt?: string, mode?: "build" | "prompt") => ChatSession;
  saveCurrentMessages: (messages: Msg[], mode?: "build" | "prompt") => void;
  renameSession: (id: string, newTitle: string) => void;
  deleteSession: (id: string) => void;
  clearAllSessions: () => void;
  newChat: () => void;
}

export function generateSessionTitle(prompt?: string, assistantReply?: string): string {
  if (!prompt || !prompt.trim()) return "New Chat";

  const raw = prompt.replace(/\r?\n+/g, " ").trim();

  // Strip conversational filler prefixes (Polish & English)
  const cleaned = raw
    .replace(/^(cześć|hej|siema|witam|witaj|hello|hi|hey)\b[\s,.]*/i, "")
    .replace(
      /^(zrób mi|zrob mi|stwórz mi|stworz mi|zbuduj mi|napisz mi|stwórz|stworz|zrób|zrob|zbuduj|napisz|wygeneruj|chciałbym|chcialbym|chcę|chce|pomóż mi|pomoz mi|możesz zrobić|mozesz zrobic)\s+/i,
      "",
    )
    .replace(
      /^(can you create|can you make|can you build|could you build|please create|please make|create a|build a|generate a|make a|i want to build|i need a|i want a|design a|write a)\s+/i,
      "",
    )
    .replace(
      /^(stronę internetową dla|stronę dla|strone dla|stronę|strone|website for|landing page for|web app for|app for)\s+/i,
      "",
    )
    .trim();

  const source = cleaned.length >= 3 ? cleaned : raw;

  // Detect specific topics / keywords to formulate creative contextual titles
  const lower = source.toLowerCase();

  // Web & UI niches
  if (lower.includes("barber") || lower.includes("fryzjer")) return "Barbershop Experience Web";
  if (
    lower.includes("restauracj") ||
    lower.includes("restaurant") ||
    lower.includes("pizz") ||
    lower.includes("burger")
  ) {
    return "Culinary Bistro Website";
  }
  if (lower.includes("kawiarni") || lower.includes("cafe") || lower.includes("coffee")) {
    return "Artisan Coffee Lounge";
  }
  if (
    lower.includes("fitness") ||
    lower.includes("gym") ||
    lower.includes("siłowni") ||
    lower.includes("trener")
  ) {
    return "Elite Fitness & Gym Hub";
  }
  if (
    lower.includes("nieruchomoś") ||
    lower.includes("real estate") ||
    lower.includes("mieszkan")
  ) {
    return "Luxury Real Estate Portal";
  }
  if (lower.includes("fotograf") || lower.includes("photo") || lower.includes("portfolio")) {
    return "Creative Visual Portfolio";
  }
  if (lower.includes("saas") || lower.includes("startup") || lower.includes("software")) {
    return "Modern SaaS Landing Engine";
  }
  if (
    lower.includes("sklep") ||
    lower.includes("ecommerce") ||
    lower.includes("e-commerce") ||
    lower.includes("shop")
  ) {
    return "E-Commerce Boutique Store";
  }
  if (lower.includes("vinted")) return "Vinted Smart Assistant";
  if (lower.includes("roblox")) return "Roblox Studio Generator";
  if (lower.includes("geometry dash") || lower.includes("gd level")) {
    return "Geometry Dash Level Studio";
  }
  if (lower.includes("agency") || lower.includes("agencj")) return "Digital Agency Showcase";
  if (lower.includes("hotel") || lower.includes("resort") || lower.includes("booking")) {
    return "Luxury Hotel & Booking";
  }
  if (
    lower.includes("krypto") ||
    lower.includes("crypto") ||
    lower.includes("web3") ||
    lower.includes("token")
  ) {
    return "Web3 & Crypto Protocol";
  }
  if (lower.includes("architekt") || lower.includes("architecture")) {
    return "Modern Architectural Studio";
  }
  if (lower.includes("kancelari") || lower.includes("law") || lower.includes("prawnik")) {
    return "Legal Advisory Services";
  }
  if (lower.includes("podcast") || lower.includes("audio")) return "Media & Podcast Network";

  // Styles
  if (lower.includes("neo brutal") || lower.includes("neobrutal")) return "Neo-Brutalism Web Craft";
  if (lower.includes("dark luxury") || lower.includes("luxury dark")) {
    return "Dark Luxury Aesthetic";
  }
  if (lower.includes("minimal") || lower.includes("minimalist")) return "Minimalist Design System";
  if (lower.includes("cyberpunk") || lower.includes("futuristic")) {
    return "Cyberpunk Futuristic Grid";
  }
  if (lower.includes("glassmorph")) return "Glassmorphism UI Concept";

  // General formatting: clean up punctuation, trim, capitalize nicely
  const words = source
    .replace(/[?!.:,;]+$/g, "")
    .split(/\s+/)
    .slice(0, 5)
    .join(" ");

  if (words.length > 0) {
    const formatted = words.charAt(0).toUpperCase() + words.slice(1);
    return formatted.length > 32 ? formatted.slice(0, 30).trim() + "…" : formatted;
  }

  return "Forge 1.0 Exploration";
}

export const useChatStore = create<ChatStoreState>()(
  persist(
    (set, get) => ({
      sessions: [],
      activeSessionId: null,

      setActiveSessionId: (id) => set({ activeSessionId: id }),

      createSession: (initialPrompt, mode = "build") => {
        const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
        const title = generateSessionTitle(initialPrompt);
        const newSession: ChatSession = {
          id,
          title,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          mode,
          messages: [],
        };
        set((state) => ({
          sessions: [newSession, ...state.sessions],
          activeSessionId: id,
        }));
        return newSession;
      },

      saveCurrentMessages: (messages, mode = "build") => {
        const { activeSessionId, sessions } = get();
        if (messages.length === 0) return;

        const firstUserMsg = messages.find((m) => m.role === "user")?.content;
        const autoTitle = generateSessionTitle(firstUserMsg);

        if (!activeSessionId) {
          const id = "chat_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
          const newSession: ChatSession = {
            id,
            title: autoTitle,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            mode,
            messages,
          };
          set({
            sessions: [newSession, ...sessions],
            activeSessionId: id,
          });
        } else {
          set({
            sessions: sessions.map((s) => {
              if (s.id === activeSessionId) {
                return {
                  ...s,
                  title: s.title === "New Chat" ? autoTitle : s.title,
                  updatedAt: Date.now(),
                  messages,
                  mode: mode ?? s.mode,
                };
              }
              return s;
            }),
          });
        }
      },

      renameSession: (id, newTitle) => {
        const trimmed = newTitle.trim();
        if (!trimmed) return;
        set((state) => ({
          sessions: state.sessions.map((s) => (s.id === id ? { ...s, title: trimmed } : s)),
        }));
      },

      deleteSession: (id) => {
        set((state) => {
          const nextSessions = state.sessions.filter((s) => s.id !== id);
          const nextActiveId = state.activeSessionId === id ? null : state.activeSessionId;
          return {
            sessions: nextSessions,
            activeSessionId: nextActiveId,
          };
        });
      },

      clearAllSessions: () => {
        set({
          sessions: [],
          activeSessionId: null,
        });
      },

      newChat: () => {
        set({ activeSessionId: null });
      },
    }),
    {
      name: "promptive_chat_sessions_v1",
    },
  ),
);
