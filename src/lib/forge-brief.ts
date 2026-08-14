"use client";
import { useEffect, useRef } from "react";

// AIChatStudio → tool-page hand-off. When Forge finishes collecting a brief
// and the user clicks the CTA, the payload lands in sessionStorage under this
// key. Each tool page reads it once on mount, applies matching fields to its
// form, then clears the key so a page refresh doesn't re-apply.

const KEY = "forge-brief";

export type ForgeBrief<T = Record<string, unknown>> = {
  tool: string;
  payload: T;
  ts: number;
};

/**
 * Read (and clear) any brief that Forge stashed for a given tool. Returns
 * the payload once — subsequent calls return null.
 */
export function readForgeBrief<T = Record<string, unknown>>(expectTool: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ForgeBrief<T>;
    if (parsed?.tool !== expectTool) return null;
    // 10 minute expiry so a stale brief from earlier this morning doesn't leak in.
    if (typeof parsed.ts !== "number" || Date.now() - parsed.ts > 10 * 60 * 1000) {
      sessionStorage.removeItem(KEY);
      return null;
    }
    sessionStorage.removeItem(KEY);
    return parsed.payload ?? null;
  } catch {
    return null;
  }
}

/**
 * React hook — runs `onBrief(payload)` exactly once on mount if a matching
 * brief is present in sessionStorage. Guaranteed to only fire once even in
 * React strict mode.
 */
export function useForgeBrief<T = Record<string, unknown>>(
  expectTool: string,
  onBrief: (payload: T) => void,
) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const payload = readForgeBrief<T>(expectTool);
    if (payload) onBrief(payload);
    // Intentionally empty deps — apply once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
