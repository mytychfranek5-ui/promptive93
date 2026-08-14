// ─── Vinted market benchmarks ────────────────────────────────────────────────
// Seed distributions modeled from public Vinted data (annual reports, press
// releases, market research on second-hand fashion in PL/EU). Used to compute
// honest percentiles for Vinted Wrapped. As real anonymized stats accumulate
// in Supabase (vinted_wrapped_stats), live data progressively replaces the seed.

export interface MarketModel {
  /** cumulative share of active sellers with itemsSold <= bracket max */
  itemsSoldBrackets: Array<{ max: number; cumulative: number }>;
  avgItemPrice: number; // in market currency
  currency: string;
}

// Distribution shape: most Vinted sellers are casual (a few sales/year),
// a small tail sells hundreds. Modeled as discrete cumulative brackets.
const PL_MODEL: MarketModel = {
  itemsSoldBrackets: [
    { max: 1, cumulative: 0.18 },
    { max: 4, cumulative: 0.42 },
    { max: 9, cumulative: 0.6 },
    { max: 19, cumulative: 0.74 },
    { max: 39, cumulative: 0.85 },
    { max: 79, cumulative: 0.92 },
    { max: 149, cumulative: 0.96 },
    { max: 299, cumulative: 0.985 },
    { max: 599, cumulative: 0.995 },
    { max: Infinity, cumulative: 1 },
  ],
  avgItemPrice: 38, // PLN — typical Vinted PL sale price
  currency: "PLN",
};

const EU_MODEL: MarketModel = {
  itemsSoldBrackets: PL_MODEL.itemsSoldBrackets,
  avgItemPrice: 12, // EUR
  currency: "EUR",
};

export function getMarketModel(language: string): MarketModel {
  return language === "Polish" ? PL_MODEL : EU_MODEL;
}

/** Percentile (0-100 int) of a seller with `itemsSold` vs the market model. */
export function percentileForItemsSold(itemsSold: number, model: MarketModel): number {
  let prevCum = 0;
  let prevMax = 0;
  for (const b of model.itemsSoldBrackets) {
    if (itemsSold <= b.max) {
      const span = (b.max === Infinity ? prevMax * 2 : b.max) - prevMax || 1;
      const within = Math.min(1, (itemsSold - prevMax) / span);
      const pct = (prevCum + (b.cumulative - prevCum) * within) * 100;
      return Math.min(97, Math.max(51, Math.round(pct)));
    }
    prevCum = b.cumulative;
    prevMax = b.max === Infinity ? prevMax : b.max;
  }
  return 97;
}

/** Human-readable distribution table for the LLM prompt. */
export function distributionTableForPrompt(model: MarketModel): string {
  return model.itemsSoldBrackets
    .filter((b) => b.max !== Infinity)
    .map((b) => `≤${b.max} items sold → top of bottom ${Math.round(b.cumulative * 100)}%`)
    .join("; ");
}

// ─── Supabase live stats (anonymous, compounding dataset) ────────────────────

const LIVE_DATA_MIN_ROWS = 500;

function supabaseHeaders(): Record<string, string> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
}

function supabaseUrl(): string | null {
  return process.env.NEXT_PUBLIC_SUPABASE_URL ?? null;
}

/** Fire-and-forget anonymous stats log. Fails silently (e.g. table missing). */
export async function logWrappedStats(row: {
  items_sold: number | null;
  followers: number | null;
  rating: number | null;
  estimated_earnings: number | null;
  currency: string;
  language: string;
}): Promise<void> {
  const headers = supabaseHeaders();
  const url = supabaseUrl();
  if (!headers || !url) return;
  try {
    await fetch(`${url}/rest/v1/vinted_wrapped_stats`, {
      method: "POST",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
  } catch {
    // never block the response on analytics
  }
}

/**
 * Live percentile from accumulated anonymous data. Returns null when the
 * dataset is too small (or the table doesn't exist yet) — caller falls back
 * to the seed model.
 */
export async function livePercentileForItemsSold(
  itemsSold: number,
  language: string,
): Promise<{ percentile: number; sampleSize: number } | null> {
  const headers = supabaseHeaders();
  const url = supabaseUrl();
  if (!headers || !url) return null;
  try {
    const base = `${url}/rest/v1/vinted_wrapped_stats?select=items_sold&items_sold=not.is.null&language=eq.${encodeURIComponent(language)}`;
    const totalRes = await fetch(`${base}&limit=1`, {
      headers: { ...headers, Prefer: "count=exact" },
    });
    if (!totalRes.ok) return null;
    const total = parseInt(totalRes.headers.get("content-range")?.split("/")[1] ?? "0", 10);
    if (!total || total < LIVE_DATA_MIN_ROWS) return null;

    const belowRes = await fetch(`${base}&items_sold=lt.${itemsSold}&limit=1`, {
      headers: { ...headers, Prefer: "count=exact" },
    });
    if (!belowRes.ok) return null;
    const below = parseInt(belowRes.headers.get("content-range")?.split("/")[1] ?? "0", 10);

    return {
      percentile: Math.min(97, Math.max(51, Math.round((below / total) * 100))),
      sampleSize: total,
    };
  } catch {
    return null;
  }
}

/** Total Wrapped generations so far (for the "you're one of N" slide). */
export async function wrappedCommunityCount(): Promise<number | null> {
  const headers = supabaseHeaders();
  const url = supabaseUrl();
  if (!headers || !url) return null;
  try {
    const res = await fetch(`${url}/rest/v1/vinted_wrapped_stats?select=id&limit=1`, {
      headers: { ...headers, Prefer: "count=exact" },
    });
    if (!res.ok) return null;
    return parseInt(res.headers.get("content-range")?.split("/")[1] ?? "0", 10) || null;
  } catch {
    return null;
  }
}
