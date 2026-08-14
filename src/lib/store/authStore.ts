"use client";
import { create } from "zustand";
import { supabase, type DbProfile } from "@/lib/supabase";

export type Plan = "free" | "pro" | "max";

export const PLAN_LIMITS: Record<Plan, number> = { free: 3, pro: 7, max: 22 };
export const ROBLOX_PLAN_LIMITS: Record<Plan, number> = { free: 0, pro: 10, max: 30 };
export const PLAN_PRICES: Record<Plan, number | null> = { free: null, pro: 39.99, max: 79.99 };
export const PLAN_NAMES: Record<Plan, string> = { free: "Basic", pro: "Pro", max: "Max" };

export const PLAN_FEATURES: Record<Plan, string[]> = {
  free: ["3 prompts per month", "Basic style presets (5)", "Clipboard export", "History (last 10)"],
  pro: [
    "7 prompts per month",
    "All 21 style presets",
    "Advanced agent settings",
    "Markdown / JSON / ZIP export",
    "Unlimited history",
    "Simple + advanced graphics",
    "Animated websites (7/mo)",
    "Roblox Studio Generator (10/mo)",
    "Priority generation",
  ],
  max: [
    "22 prompts per month",
    "Everything in Pro",
    "Animated websites (22/mo)",
    "⚡ Suite Mode — 5 pages at once",
    "⚡ Component specs bundle (20+)",
    "⚡ Design system token export",
    "⚡ Developer Handoff mode",
    "⚡ Multi-page generation (Home+5)",
    "Roblox Studio Generator (30/mo)",
    "Dedicated support",
  ],
};

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  promptsUsed: number;
  robloxPromptsUsed: number;
  avatarUrl?: string | null;
}

interface AuthState {
  currentUser: UserProfile | null;
  guestPromptsUsed: number;
  guestAvatarUrl: string | null;
  authModalOpen: boolean;
  authModalMode: "login" | "register";
  planGateOpen: boolean;
  initialized: boolean;

  init: () => () => void;
  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  setAvatarUrl: (url: string | null) => void;
  canGenerate: () => boolean;
  getRemaining: () => number;
  consumePrompt: () => void;
  canGenerateRoblox: () => boolean;
  getRobloxRemaining: () => number;
  consumeRobloxPrompt: () => void;
  openAuth: (mode: "login" | "register") => void;
  closeAuth: () => void;
  openPlanGate: () => void;
  closePlanGate: () => void;
  upgradePlan: (plan: Plan) => void;
}

function isNewMonth(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() !== now.getMonth() || d.getFullYear() !== now.getFullYear();
}

async function fetchAndNormalizeProfile(
  userId: string,
  email: string,
): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single<DbProfile>();

  if (error || !data) return null;

  let profile = data;

  // Monthly reset
  if (isNewMonth(profile.reset_date)) {
    const { data: updated } = await supabase
      .from("profiles")
      .update({ prompts_used: 0, roblox_prompts_used: 0, reset_date: new Date().toISOString() })
      .eq("id", userId)
      .select()
      .single<DbProfile>();
    if (updated) profile = updated;
  }

  const storedAvatar =
    typeof window !== "undefined" && userId ? localStorage.getItem(`pf-avatar-${userId}`) : null;

  return {
    id: profile.id,
    name: profile.name,
    email,
    plan: profile.plan,
    promptsUsed: profile.prompts_used,
    robloxPromptsUsed: profile.roblox_prompts_used,
    avatarUrl: storedAvatar,
  };
}

function loadGuestUsed(): number {
  if (typeof window === "undefined") return 0;
  return parseInt(localStorage.getItem("pf-guest-used") || "0", 10);
}
function saveGuestUsed(n: number) {
  if (typeof window !== "undefined") localStorage.setItem("pf-guest-used", String(n));
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  currentUser: null,
  guestPromptsUsed: 0,
  guestAvatarUrl: null,
  authModalOpen: false,
  authModalMode: "login",
  planGateOpen: false,
  initialized: false,

  init: () => {
    // Load guest usage from localStorage
    set({
      guestPromptsUsed: loadGuestUsed(),
      guestAvatarUrl: null,
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const profile = await fetchAndNormalizeProfile(session.user.id, session.user.email!);
        set({ currentUser: profile, initialized: true });
      } else {
        set({ currentUser: null, initialized: true, guestAvatarUrl: null });
      }
    });

    return () => subscription.unsubscribe();
  },

  setAvatarUrl: (url: string | null) => {
    const { currentUser } = get();
    if (!currentUser) return;

    if (typeof window !== "undefined") {
      if (url) {
        localStorage.setItem(`pf-avatar-${currentUser.id}`, url);
      } else {
        localStorage.removeItem(`pf-avatar-${currentUser.id}`);
      }
    }
    set((s) => ({
      currentUser: s.currentUser ? { ...s.currentUser, avatarUrl: url } : null,
      guestAvatarUrl: null,
    }));
  },

  register: async (name, email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });

    if (error) {
      if (
        error.message.includes("already registered") ||
        error.message.includes("User already registered")
      ) {
        return { ok: false, error: "This email is already taken." };
      }
      return { ok: false, error: error.message };
    }

    if (!data.user) return { ok: false, error: "Registration failed. Please try again." };

    // Profile is auto-created by the database trigger
    // onAuthStateChange will fire and update currentUser
    return { ok: true };
  },

  login: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.message.includes("Invalid login credentials")) {
        return { ok: false, error: "Invalid email or password." };
      }
      return { ok: false, error: error.message };
    }

    // onAuthStateChange fires and updates currentUser
    return { ok: true };
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ currentUser: null });
  },

  canGenerate: () => {
    const { currentUser, guestPromptsUsed } = get();
    if (!currentUser) return guestPromptsUsed < 1;
    return currentUser.promptsUsed < PLAN_LIMITS[currentUser.plan];
  },

  getRemaining: () => {
    const { currentUser, guestPromptsUsed } = get();
    if (!currentUser) return Math.max(0, 1 - guestPromptsUsed);
    return Math.max(0, PLAN_LIMITS[currentUser.plan] - currentUser.promptsUsed);
  },

  consumePrompt: () => {
    const { currentUser } = get();
    if (!currentUser) {
      const next = loadGuestUsed() + 1;
      saveGuestUsed(next);
      set({ guestPromptsUsed: next });
      return;
    }
    const nextCount = currentUser.promptsUsed + 1;
    set((s) => ({
      currentUser: s.currentUser ? { ...s.currentUser, promptsUsed: nextCount } : null,
    }));
    supabase
      .from("profiles")
      .update({ prompts_used: nextCount })
      .eq("id", currentUser.id)
      .then(() => {});
  },

  canGenerateRoblox: () => {
    const { currentUser } = get();
    if (!currentUser) return false;
    const limit = ROBLOX_PLAN_LIMITS[currentUser.plan];
    if (limit === 0) return false;
    return currentUser.robloxPromptsUsed < limit;
  },

  getRobloxRemaining: () => {
    const { currentUser } = get();
    if (!currentUser) return 0;
    return Math.max(0, ROBLOX_PLAN_LIMITS[currentUser.plan] - currentUser.robloxPromptsUsed);
  },

  consumeRobloxPrompt: () => {
    const { currentUser } = get();
    if (!currentUser) return;
    const nextCount = currentUser.robloxPromptsUsed + 1;
    set((s) => ({
      currentUser: s.currentUser ? { ...s.currentUser, robloxPromptsUsed: nextCount } : null,
    }));
    supabase
      .from("profiles")
      .update({ roblox_prompts_used: nextCount })
      .eq("id", currentUser.id)
      .then(() => {});
  },

  openAuth: (mode) => set({ authModalOpen: true, authModalMode: mode }),
  closeAuth: () => set({ authModalOpen: false }),
  openPlanGate: () => set({ planGateOpen: true }),
  closePlanGate: () => set({ planGateOpen: false }),

  upgradePlan: (plan) => {
    const { currentUser } = get();
    if (!currentUser) return;
    set((s) => ({ currentUser: s.currentUser ? { ...s.currentUser, plan } : null }));
    supabase
      .from("profiles")
      .update({ plan })
      .eq("id", currentUser.id)
      .then(() => {});
  },
}));
