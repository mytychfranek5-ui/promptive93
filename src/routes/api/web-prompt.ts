import { createFileRoute } from "@tanstack/react-router";
import { type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getPreset } from "@/lib/presets";
import type { ProjectSettings } from "@/lib/types";
import { getDesignStyleSpec, composePrompt, composeNoStylePrompt } from "@/lib/design-styles";

// ─────────────────────────────────────────────────────────────────────
// This route is a THIN controller. All design-style knowledge lives in
// `@/lib/design-styles/*` — modular spec files per style + a composer.
// Gemini is asked ONLY for project-specific narrative (story, sections,
// copy voice). The composer wraps that narrative in the hardcoded style
// DNA (tokens, CSS starter, ornaments, rules, QA) so the final prompt
// cannot drift away from the selected style family.
// ─────────────────────────────────────────────────────────────────────

const RATE_LIMIT_PER_HOUR = 20;

const MODELS = process.env.GEMINI_WEB_PROMPT_MODEL
  ? [process.env.GEMINI_WEB_PROMPT_MODEL]
  : ["gemini-pro-latest", "gemini-3.6-flash", "gemini-flash-latest"];
const geminiUrl = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

// Cloudflare fronts promptive.pl and challenges same-origin POST /api/*, so
// the client calls the direct Vercel URL from that host.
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

// ─── Narrow system prompts. Gemini's ONLY job is the project story. ───

const NEW_SITE_SYSTEM = `You write ONE narrow section of a master website prompt for an AI website
builder. The visual style DNA, CSS starter, mandatory ornaments, and QA
checklist are composed deterministically around your output by our system.
You do NOT write CSS, colors, shadows, typography, or generic design advice.

Write EXACTLY these sections in this order, no others:

## Project story
2-3 dense sentences: what this site IS, who it is FOR, and the ONE feeling
someone should get in the first 3 seconds. Ground it in the industry and
target audience concretely.

## Sections (build in this order)
Numbered list of 6-10 sections tailored to the website type and business
goals. For EACH section give:
  - Section name and 1-sentence purpose
  - 3-4 concrete content ideas SPECIFIC to this project's industry
    (real service names, plausible feature names, invented but on-brand
    stat numbers — never generic placeholders)
  - Layout note: how many columns / what's the visual anchor
Skip filler sections (no boilerplate "About Us", no boilerplate "Contact form").

## Copy voice
- **Hero headline:** TWO candidate headlines the builder can pick from. Both
  specific to this project, punchy, under 10 words.
- **Hero subheadline:** ONE candidate, 15-20 words.
- **Tone bullets:** 3-4 short rules (e.g. "sentences under 12 words", "no
  buzzwords, no 'seamless'", "second person, warm and direct").
- **Ban list:** 6-8 words/phrases this site MUST NOT use (world-class,
  cutting-edge, seamless, revolutionize, etc.).

## Feature ideas beyond the obvious
5-7 specific, unusual features/interactions the builder should include that
make THIS site memorable — tied to the industry. Concrete examples like
"a Sunday-only booking banner that appears based on local time" or "a
3D SVG scissors that follows the cursor across the hero". Not generic
"smooth animations" advice.

## Section-specific style overrides (optional)
If any section needs a visual detail beyond the base style DNA, specify it
in 2-4 sentences per section. Otherwise omit this section entirely.

RULES:
- Output MUST be pure Markdown starting DIRECTLY with "## Project story".
  NO H1 (system adds it), NO preamble, NO closing note.
- Length: 400-700 words TOTAL. Dense and specific.
- Do NOT invent CSS, hex codes, shadow recipes, or typography rules —
  those come from the deterministic starter block.
- Write in ENGLISH regardless of user language. Preserve brand names.
- Every bullet must be actionable and specific to THIS project — no
  generic template copy.`;

const REDESIGN_SYSTEM = `You write ONE narrow section of a master REDESIGN prompt for an AI website
builder. The visual style DNA + starter CSS is composed deterministically
around your output. You do NOT write CSS, colors, shadows, typography, or
generic style advice.

Write EXACTLY these sections in this order, no others:

## Redesign brief
2-3 sentences: what site is being redesigned, what the user wants changed,
and what the target FEELING should be.

## Before → After (inferred)
Based on the current site URL/description, infer the current look in 2-3
bullets (e.g. "generic Bootstrap-era layout with muted blues"). Then in
2-3 bullets describe what the transformed site should feel like at a
glance. Both grounded in what THIS site actually is.

## Element-by-element visual changes
For each of these, one crisp instruction on what to change (NO hex codes,
NO shadows — those come from the starter):
- Hero
- Navbar
- Buttons (default, hover, active)
- Cards
- Inputs / forms
- Section spacing
- Images / illustrations
- Footer

## Section-specific style overrides (optional)
If any specific section needs unique treatment beyond base style DNA,
specify it in 2-4 sentences per section. Otherwise omit.

## Motion & interaction upgrades
5-7 specific motion/interaction additions tailored to this site — e.g.
"testimonial cards fade + slide in on scroll", "pricing tier card scales
1.03x on hover with accent glow". Concrete, per-element.

RULES:
- Output MUST be pure Markdown starting DIRECTLY with "## Redesign brief".
  NO H1, NO preamble, NO closing note.
- Length: 400-700 words TOTAL.
- Do NOT invent CSS, hex codes, shadow recipes, or typography rules.
- Write in ENGLISH.
- Every instruction must be specific to THIS site.`;

// ─── User-message builders — feed Gemini only what it needs ───

function truncate(s: string | undefined, n: number): string {
  if (!s) return "";
  return s.length > n ? s.slice(0, n) : s;
}

function buildNewSiteUserMessage(settings: ProjectSettings): string {
  const preset = getPreset(settings.stylePreset);
  const styleContext = settings.designStyle
    ? `VISUAL STYLE FAMILY: ${settings.designStyle.toUpperCase()} — the system will inject the full CSS starter, tokens, and mandatory ornaments around your output. You write project narrative only.`
    : `NO DESIGN STYLE FAMILY chosen — focus on project narrative; system will only add light QA scaffolding.`;

  const project = [
    `PROJECT NAME: ${settings.name || "(unnamed)"}`,
    `WEBSITE TYPE: ${settings.websiteType}`,
    `INDUSTRY: ${settings.industry || "n/a"}`,
    `TARGET AUDIENCE: ${settings.targetAudience || "(infer a smart default)"}`,
    `USER DESCRIPTION:\n${truncate(settings.description, 2000) || "(none)"}`,
    `TONE: ${settings.tone || "professional"}`,
    `BRAND PERSONALITY: ${(settings.brandPersonality || []).join(", ") || "n/a"}`,
    `BUSINESS GOALS: ${(settings.businessGoals || []).join(", ") || "n/a"}`,
    `LANGUAGE FOR COPY: ${settings.language || "English"}`,
    `TARGET COUNTRY: ${settings.targetCountry || "global"}`,
  ].join("\n");

  const custom = settings.customInstructions
    ? `USER'S CUSTOM INSTRUCTIONS (must respect):\n${truncate(settings.customInstructions, 1000)}`
    : "";

  const presetHint = `PRESET FLAVOR (copy/industry hints only — not visual): ${preset.name} (${preset.tagline}). Best for: ${preset.bestFor.join(", ")}. Copy adjectives to embrace: ${preset.adjectives.slice(0, 5).join(", ")}. Copy adjectives to avoid: ${preset.avoidAdjectives.slice(0, 5).join(", ")}.`;

  return [
    styleContext,
    "=== PROJECT ===",
    project,
    custom,
    presetHint,
    "",
    `Now write ONLY the project-narrative sections. Start DIRECTLY with "## Project story". No H1. No preamble.`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function buildRedesignUserMessage(settings: ProjectSettings): string {
  const preset = getPreset(settings.stylePreset);
  const styleContext = settings.designStyle
    ? `TARGET VISUAL STYLE FAMILY: ${settings.designStyle.toUpperCase()} — the system will inject the full CSS starter and mandatory ornaments around your output. You write redesign narrative only.`
    : `NO DESIGN STYLE FAMILY chosen — focus on redesign narrative only.`;

  const project = [
    `CURRENT SITE URL: ${settings.currentSiteUrl || "(not provided — infer from description)"}`,
    `PROJECT NAME: ${settings.name || "(unnamed redesign)"}`,
    `WHAT THE USER WANTS CHANGED:\n${truncate(settings.redesignGoals || "", 2000) || "(general visual refresh using the target style)"}`,
  ].join("\n");

  const presetHint = `PRESET FLAVOR (copy/industry hints only): ${preset.name} (${preset.tagline}). Copy adjectives to embrace: ${preset.adjectives.slice(0, 5).join(", ")}.`;

  return [
    styleContext,
    "=== REDESIGN CONTEXT ===",
    project,
    presetHint,
    "",
    `Now write ONLY the redesign narrative sections. Start DIRECTLY with "## Redesign brief". No H1. No preamble.`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

// ─── POST handler ───

interface GenPayload {
  settings: ProjectSettings;
}

async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return jsonWithCors(origin, { error: "Server missing GOOGLE_API_KEY." }, { status: 500 });
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`web-prompt:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    const mins = Math.ceil((rl.resetAt - Date.now()) / 60000);
    return jsonWithCors(
      origin,
      {
        error: `Web prompt limit reached (${RATE_LIMIT_PER_HOUR}/hour). Try again in ~${mins} min.`,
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
  if (!payload?.settings) {
    return jsonWithCors(origin, { error: "Missing settings." }, { status: 400 });
  }

  const settings = payload.settings;
  const isRedesign = !!settings.redesignMode;
  const spec = getDesignStyleSpec(settings.designStyle);

  const systemPrompt = isRedesign ? REDESIGN_SYSTEM : NEW_SITE_SYSTEM;
  const userMessage = isRedesign
    ? buildRedesignUserMessage(settings)
    : buildNewSiteUserMessage(settings);

  const body = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: "user", parts: [{ text: userMessage }] }],
    // Lower temperature — we want dense, project-specific narrative,
    // not creative style tangents (style DNA is deterministic).
    generationConfig: { temperature: 0.4, topP: 0.9, maxOutputTokens: 4096 },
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

  for (const model of MODELS) {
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
      if (res.status === 429 || res.status === 404 || res.status >= 500) continue;
      break;
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.map((pt) => pt.text ?? "").join("") ?? "";
    if (text.trim()) {
      const preset = getPreset(settings.stylePreset);
      const finalPrompt = spec
        ? composePrompt({
            projectName: settings.name || "",
            websiteType: settings.websiteType,
            industry: settings.industry,
            aiTarget: settings.aiTarget,
            framework: settings.framework,
            spec,
            aiNarrative: text.trim(),
            isRedesign,
            currentSiteUrl: settings.currentSiteUrl,
          })
        : composeNoStylePrompt({
            projectName: settings.name || "",
            aiTarget: settings.aiTarget,
            framework: settings.framework,
            presetName: preset.name,
            aiNarrative: text.trim(),
            isRedesign,
            currentSiteUrl: settings.currentSiteUrl,
          });
      return jsonWithCors(origin, { prompt: finalPrompt, model });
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
          : "The AI couldn't produce a prompt. Try again.",
      ...(debug ? { diag } : {}),
    },
    { status: 502 },
  );
}

export const Route = createFileRoute("/api/web-prompt")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => OPTIONS(request as NextRequest),
      POST: ({ request }) => POST(request as NextRequest),
    },
  },
});
