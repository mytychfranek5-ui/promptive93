import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const RATE_LIMIT_PER_HOUR = 20;

// Stronger model than the Vinted flash pipeline — level design is a harder
// reasoning task. Try the strongest first; fall back down the chain on quota
// (429) or provider errors so the user still gets an AI plan. The last entry is
// the model the Vinted pipeline already runs, so it's known-good on this key.
const GD_MODELS = process.env.GEMINI_GD_MODEL
  ? [process.env.GEMINI_GD_MODEL]
  : ["gemini-2.5-pro", "gemini-flash-latest"];
const geminiUrl = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

// Cloudflare fronts promptive.pl and challenges same-origin POST /api/*, so
// the client calls the direct Vercel URL; this endpoint accepts that origin.
const ALLOWED_ORIGINS = new Set([
  "https://promptive.pl",
  "https://www.promptive.pl",
  "https://promtforge.tech",
  "https://www.promtforge.tech",
]);
function corsHeaders(origin: string | null): HeadersInit {
  const allow = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://promptive.pl";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
async function OPTIONS(request: NextRequest) {
  return new Response(null, { status: 204, headers: corsHeaders(request.headers.get("origin")) });
}
function jsonWithCors(origin: string | null, body: unknown, init?: { status?: number }) {
  return Response.json(body, { status: init?.status ?? 200, headers: corsHeaders(origin) });
}

interface UploadedSummary {
  name: string;
  objectCount: number;
  lengthBlocks: number;
  colors: { id: number; hex: string }[];
}
interface GenPayload {
  mode: "layout" | "nerf" | "";
  levelName: string;
  songName: string;
  songArtist: string;
  bpm: string;
  difficulty: string;
  buffDirection: string;
  intensity: string;
  gameplayStyles: string[];
  inspirationLevel: string;
  inspirationWhy: string;
  description: string;
  specialRequests: string;
  length: string;
  uploaded: UploadedSummary | null;
}

function buildPrompt(p: GenPayload): string {
  if (p.mode === "nerf") {
    const up = p.uploaded
      ? `Uploaded level: "${p.uploaded.name}", ${p.uploaded.objectCount} objects, ~${p.uploaded.lengthBlocks} blocks long.`
      : `(no level details)`;
    return [
      `You are a veteran Geometry Dash player helping someone make a level they find too hard EASIER, fairly.`,
      `The tool has already removed a share (${p.intensity || "some"}) of the level's spikes/saws automatically. Your job: a short, concrete plan of what ELSE to hand-adjust in the editor to make it fair without gutting it.`,
      up,
      p.inspirationWhy ? `Player says which parts are too hard: "${p.inspirationWhy}"` : ``,
      ``,
      `OUTPUT: GitHub-flavored Markdown, under ~350 words. Sections:`,
      `1. "## What was auto-changed" — 1-2 sentences (hazards thinned by ${p.intensity || "the chosen amount"}).`,
      `2. "## Nerf the hard parts" — concrete editor edits for the sections the player named (widen gaps, remove a timing, add a safe orb, slow a section with a speed portal).`,
      `3. "## Keep it fair, don't gut it" — what NOT to remove so the level still feels like itself.`,
      `Be honest: they still open it in the editor to apply these.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  // layout mode
  return [
    `You are a world-class Geometry Dash creator. The tool has GENERATED a playable, beat-synced LAYOUT (gameplay only, no decoration) from the settings below.`,
    `Write short, practical notes for turning that raw layout into a finished level. Be specific to THESE settings. Do NOT output a generic template, and never claim the layout is a finished/decorated level.`,
    ``,
    `SETTINGS:`,
    `- Level name: ${p.levelName || "(unnamed)"}`,
    `- Song: ${p.songName || "(set in editor)"}${p.songArtist ? ` by ${p.songArtist}` : ""} @ ${p.bpm || "?"} BPM`,
    `- Difficulty: ${p.difficulty || "?"}`,
    `- Length: ${p.length || "?"}`,
    `- Gamemodes in the layout: ${p.gameplayStyles.length ? p.gameplayStyles.join(", ") : "a varied cube/ship/wave/ufo mix"}`,
    p.description ? `- The creator's concept/description: "${p.description}"` : ``,
    p.specialRequests ? `- Notes: "${p.specialRequests}"` : ``,
    ``,
    `OUTPUT: GitHub-flavored Markdown, under ~500 words. Sections:`,
    `1. "## Your layout" — 2-3 sentences on what the generated ${p.length || ""} ${p.difficulty || ""} layout contains and how it uses the gamemodes.`,
    `2. "## Decorate it" — concrete deco direction for this theme/difficulty: color channels, glow, background, per-gamemode visual ideas.`,
    `3. "## Tighten the gameplay" — where to hand-adjust the raw layout to feel less procedural and more designed (add orbs, vary patterns, punctuate the drop).`,
    `4. "## Sync polish" — how to nudge sections tighter onto the ${p.bpm || ""} BPM beats.`,
    `Be honest that decoration and final feel are hand-work in the editor.`,
  ]
    .filter(Boolean)
    .join("\n");
}

async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return jsonWithCors(origin, { error: "Server missing GOOGLE_API_KEY." }, { status: 500 });
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`gd:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    const mins = Math.ceil((rl.resetAt - Date.now()) / 60000);
    return jsonWithCors(
      origin,
      {
        error: `You've hit the free limit of ${RATE_LIMIT_PER_HOUR} plans per hour. Try again in ~${mins} min.`,
      },
      { status: 429 },
    );
  }

  let payload: GenPayload;
  try {
    payload = (await request.json()) as GenPayload;
  } catch {
    return jsonWithCors(origin, { error: "Invalid request body." }, { status: 400 });
  }

  const body = {
    contents: [{ parts: [{ text: buildPrompt(payload) }] }],
    // 2.5 "thinking" models spend part of the budget on internal reasoning, so
    // give generous headroom or the visible answer comes back empty.
    generationConfig: { temperature: 0.85, maxOutputTokens: 8192 },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
    ],
  };

  interface GeminiResponse {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> }; finishReason?: string }>;
    promptFeedback?: { blockReason?: string };
  }

  const debug = new URL(request.url).searchParams.get("debug") === "1";
  const diag: string[] = [];
  let lastStatus = 0;
  for (const model of GD_MODELS) {
    let res: Response;
    try {
      res = await fetch(`${geminiUrl(model)}?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch (e) {
      diag.push(`${model}: fetch-fail ${e instanceof Error ? e.message : ""}`);
      continue;
    }

    if (!res.ok) {
      lastStatus = res.status;
      const txt = await res.text().catch(() => "");
      diag.push(`${model}: HTTP ${res.status} ${txt.slice(0, 160)}`);
      // Quota (429), model-not-found (404) and provider errors (5xx) → try the
      // next model. Only a genuine bad-request (400/403) fails for all → stop.
      if (res.status === 429 || res.status === 404 || res.status >= 500) continue;
      break;
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.map((pt) => pt.text ?? "").join("") ?? "";
    if (text.trim()) {
      return jsonWithCors(origin, { plan: text, model });
    }
    diag.push(
      `${model}: empty finishReason=${data.candidates?.[0]?.finishReason ?? "?"} block=${data.promptFeedback?.blockReason ?? "?"}`,
    );
    lastStatus = 502;
  }

  return jsonWithCors(
    origin,
    {
      error:
        lastStatus === 429
          ? "AI is rate-limited right now. Try again in a minute."
          : "The AI couldn't produce a plan. Try again.",
      ...(debug ? { diag } : {}),
    },
    { status: 502 },
  );
}

export const Route = createFileRoute("/api/geometry-dash/generate")({
  server: {
    handlers: {
      OPTIONS: ({ request, params }) => OPTIONS(request as NextRequest),
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
