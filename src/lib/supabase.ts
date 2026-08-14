import { createClient } from "@supabase/supabase-js";

// Strip BOM (U+FEFF) and other non-printable-ASCII chars that can sneak into env vars
const clean = (s: string | undefined) => (s ?? "").replace(/[^\x20-\x7E]/g, "").trim();

const env =
  (typeof import.meta !== "undefined"
    ? (import.meta as unknown as { env?: Record<string, string> }).env
    : undefined) ?? {};
// VITE_* is exposed by the base config; NEXT_PUBLIC_* is baked in via vite.config
// `define` (that's where the real values live in Vercel). process.env is a last
// resort for any non-browser context.
const url =
  clean(env.VITE_SUPABASE_URL) ||
  clean(env.NEXT_PUBLIC_SUPABASE_URL) ||
  clean(typeof process !== "undefined" ? process.env?.NEXT_PUBLIC_SUPABASE_URL : undefined) ||
  "https://placeholder.supabase.co";
const key =
  clean(env.VITE_SUPABASE_ANON_KEY) ||
  clean(env.NEXT_PUBLIC_SUPABASE_ANON_KEY) ||
  clean(typeof process !== "undefined" ? process.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY : undefined) ||
  "placeholder-anon-key";

export const supabase = createClient(url, key);

export interface DbProfile {
  id: string;
  name: string;
  plan: "free" | "pro" | "max";
  prompts_used: number;
  roblox_prompts_used: number;
  reset_date: string;
}
