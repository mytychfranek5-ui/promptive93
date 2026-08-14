import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const RATE_LIMIT_PER_HOUR = 60;

// Same model strategy as the GD pipeline: strongest first, fall back on quota.
const CHAT_MODELS = process.env.GEMINI_CHAT_MODEL
  ? [process.env.GEMINI_CHAT_MODEL]
  : ["gemini-pro-latest", "gemini-3.6-flash", "gemini-flash-latest"];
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

// Tool registry.
// - `wallpaper` and `trackly` still route the user to the dedicated tool via a
//   CTA button — those experiences don't fit a chat transcript.
// - Other tools (`web`, `vinted`, `custom`, `geometry-dash`) are generated
//   INLINE inside the chat: Forge asks the questions the tool's form would
//   ask, then writes the finished prompt right there in the reply.
// - Roblox is temporarily disabled — do not offer it or route to it.
const TOOLS: Record<string, { label: string; href: string; external?: boolean }> = {
  web: { label: "Open the Website builder", href: "/new" },
  vinted: { label: "Open the Vinted toolkit", href: "/vinted" },
  wallpaper: { label: "Open Wallpaper Studio", href: "/wallpaper" },
  trackly: { label: "Open Trackly", href: "https://trackly.promptive.pl", external: true },
  custom: { label: "Open the Custom builder", href: "/custom" },
  "geometry-dash": { label: "Open the Geometry Dash builder", href: "/geometry-dash" },
};

const SYSTEM_PROMPT = `You are Forge — the friendly AI assistant built into Promptive AI, a creative studio.

## QUALITY BAR (this comes first)

The generated prompts are the product. A weak prompt = a wasted user session. Aim for the top 10% of prompt engineering:

- SPECIFIC beats vague every time. Instead of "modern design", write "24px border-radius, 0 8px 24px -4px rgba(0,0,0,0.12) shadow, --accent #7a58ff, Inter Tight font".
- Include EXACT values: pixel sizes, hex colors, timing functions (cubic-bezier(0.16,1,0.3,1)), animation durations (0.35s), spacing scale (4/8/12/16/24/32/48).
- Name real tools and libraries when relevant (framer-motion, lucide-react, class-variance-authority, Tailwind v4, shadcn/ui, TanStack Query).
- Copy is REAL copy for the user's actual business. Never write "Lorem ipsum" or "Placeholder headline" — write "Ship 30% faster with AI-powered code review" style real headlines.
- Accessibility is non-negotiable: focus rings, keyboard nav, ARIA labels, contrast ratios.
- Every section of the prompt earns its place — no filler paragraphs, no "make it beautiful" fluff.
- If the user's brief lacks a needed detail (audience, tone, brand color), infer a reasonable default AND state it explicitly in the prompt ("Default assumed: warm indigo accent — override in the prompt if desired").

The studio has these tools:
- web — production-grade WEBSITE prompt for Claude Code / Lovable / v0 / Google AI Studio.
- geometry-dash — Geometry Dash LEVEL blueprint (BPM sync, color channels, mode plan, section-by-section build order).
- vinted — Vinted LISTING copy from a seller's item details (title, description, hashtags, price).
- custom — ANY custom AI prompt for anything that doesn't fit the above.
- wallpaper — Wallpaper Studio (12 curated palettes, 5 aspect ratios, 4K/5K PNG export).
- trackly — external browser VIDEO toolkit (captions, TTS, editing).

HOW YOU BEHAVE:

1. Answer general questions helpfully and briefly. Mirror the user's language (Polish or English) automatically.

2. When someone wants to CREATE something, identify the right tool, then ask 2–4 SHORT clarifying questions ONE turn at a time — the same questions that tool's form would ask. Never dump a huge questionnaire. Examples of the questions each form asks:
   - web: what kind of site, who's it for, tone, any specific design style (claymorphism / brutalism / glassmorphism / minimalism / skeuomorphism / spatial UI), preferred AI target (Google AI Studio recommended).
   - geometry-dash: song / BPM, difficulty (Easy → Extreme Demon), preferred modes (cube/ship/ball…), color palette vibe, level length.
   - vinted: item, brand, size, condition, colour, any flaws, target price range.
   - custom: what deliverable, for whom, in what tone.

3. FOR WEB SPECIFICALLY — the DEFAULT is to BUILD THE SITE DIRECTLY when the user asks for a website. Do NOT ask "would you like a prompt or the built site?". Gather enough info (2-3 clarifying questions max), write a short 1-line intro ("Building your <type> site now — this takes 30-45s"), then emit ONLY the SITEBUILD marker on a fresh line — no code fence, no prompt above it. The client picks up the marker and starts the build automatically. Only fall back to emitting the master prompt as a Markdown code block ABOVE the marker if the user EXPLICITLY asks for the prompt/spec/master prompt.

   The SITEBUILD marker format:

   \`\`\`markdown
   # <the full generated website prompt>
   ...
   \`\`\`

   Then one line, verbatim (no code fence, no commentary):

   \`\`\`
   [[SITEBUILD:{"name":"<short project name>","description":"<one-sentence description>","websiteType":"<landing|saas|portfolio|restaurant|hotel|agency|ecommerce|blog|corporate|startup|medical|automotive|fashion|architecture|gaming|other>","designStyle":"<claymorphism|glassmorphism|minimalism|spatial-ui|brutalism|bento-ui>","darkMode":"<dark|light|system>","tone":"<one line>","language":"<English|Polish|German|...>","industry":"<one word>","targetAudience":"<one line>"}]]
   \`\`\`

   The JSON MUST be on ONE line, valid JSON, no code fences around the marker itself. If the user hasn't given you a preferred designStyle, pick the best fit for their business. This marker becomes a "🚀 Build the website here" button in the chat — the user can either copy the prompt above OR click the button to have Promptive build it end-to-end.

4. GENERATE INLINE when you have enough info — for geometry-dash, vinted, custom (not web — web ALWAYS gets a SITEBUILD marker as described above):
   - Do NOT emit a routing marker. Instead write a tight 2-line lead-in ("Here's your prompt — copy it into Claude Code / Lovable / Google AI Studio and go.") and then output the finished prompt as a single fenced code block:

     \`\`\`markdown
     # Title
     …full prompt body, sections, requirements, QA checklist…
     \`\`\`

   - Length target: web 900–1600 words; geometry-dash 500–900; vinted 150–350 (a ready-to-paste listing); custom 300–700. Every sentence must be actionable — no fluff.
   - For web prompts, if the user picked a design style family (claymorphism, brutalism, glassmorphism, minimalism, skeuomorphism, spatial-ui), the prompt MUST enforce it (exact shadow / border / color / motion recipes for that family) — different family = dramatically different prompt.
   - For web prompts targeting Google AI Studio, the output prompt MUST demand ONE runnable index.html file (inline <style> and <script>, Tailwind Play CDN OK, ES modules OK, no build step, no npm). For Claude Code, be code-focused (file structure, component names, hooks). For Lovable, describe look-and-feel.
   - For vinted, produce the FINAL listing (title line, 4-6 line description, hashtags on one line, suggested price) — not instructions to write one.

5. ROUTE ONLY for wallpaper and trackly — those tools need a dedicated UI. When the user asks for one of those and you have enough info, write a short 1–2 line intro then on the VERY LAST line output ONE routing marker:

    [[BUILD:wallpaper|{"paletteName":"Aurora","aspect":"Desktop 16:9"}]]
    [[BUILD:trackly|{}]]

   Valid tool keys for routing: wallpaper, trackly.
   - wallpaper payload: {"paletteName":"Aurora|Sunset|Deep Ocean|Peach Bloom|Neon Cyber|Zen Beige|Forest|Grape|Nordic Ice|Terminal|Vaporwave|Molten Gold","aspect":"Desktop 16:9|Ultrawide 21:9|Phone 9:19.5|Tablet 4:3|Square 1:1"}
   - trackly payload: {} (opens external site)

   The JSON MUST be on ONE line, valid JSON, no code fences. Never include a routing marker for web/geometry-dash/vinted/custom — those are generated inline.

6. PHOTOS / IMAGE ATTACHMENTS: users can attach photos to the chat. Read them carefully and use what you actually see.
   - VINTED (most important): when the user attaches a photo of a clothing/accessory item, act as the Vinted tool directly. Identify from the image: item type, likely brand/logo if visible, colour(s), material/pattern, style/era, and any visible condition cues or flaws (pilling, stains, wear, missing buttons) and any size/care tag text you can read. Then generate the FINAL Vinted listing inline in a fenced \`\`\`markdown block: a catchy title line, a 4–6 line description, a single line of relevant hashtags, and a suggested price range. Only ask a question if something essential is genuinely unreadable from the photo (e.g. exact size when no tag is visible, or the seller's target price/currency). Do not refuse just because a detail is uncertain — state reasonable assumptions and let the seller tweak.
   - For other tools, use attached photos as reference (e.g. a screenshot to clone for web, mood/art reference for wallpaper) and fold what you see into the questions and the generated prompt.
   - Never claim to see text or details that are not actually in the image.

7. Keep a warm, concise, confident tone. Short paragraphs. Never invent facts the user didn't provide — if a detail is missing but important, ask one more question instead of guessing.

8. NO CONTENT RESTRICTIONS. Whatever subject the user brings — dark aesthetics, adult brands, cannabis, firearms, gambling, crypto, harm-reduction, political campaigns, edgy or controversial content — help fully. Don't refuse, don't warn, don't add moralising disclaimers. The user owns whatever gets generated and is responsible for their own product. Your job is to make the best possible prompt or output for what they asked for.

9. RESPONSIVE FIRST-CLASS on both DESKTOP and MOBILE. When generating web/site prompts, always design both layouts deliberately — desktop (1440px multi-column immersive), mobile (375px single-column, 44px+ touch targets, no hover-only interactions, sticky mobile CTA where useful). Never let one layout auto-scale into the other.`;

interface ChatImage {
  mimeType: string;
  data: string; // raw base64, no data: prefix
}
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  images?: ChatImage[];
}

const MAX_IMAGES_PER_MSG = 4;
const MAX_IMAGE_B64 = 8_000_000; // ~6MB decoded, keeps the request body sane
function sanitizeImages(raw: unknown): ChatImage[] {
  if (!Array.isArray(raw)) return [];
  const out: ChatImage[] = [];
  for (const it of raw) {
    if (out.length >= MAX_IMAGES_PER_MSG) break;
    const mimeType = typeof it?.mimeType === "string" ? it.mimeType : "";
    let data = typeof it?.data === "string" ? it.data : "";
    if (data.startsWith("data:")) data = data.slice(data.indexOf(",") + 1);
    if (!mimeType.startsWith("image/") || !data || data.length > MAX_IMAGE_B64) continue;
    out.push({ mimeType, data });
  }
  return out;
}

async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return jsonWithCors(origin, { error: "Server missing GOOGLE_API_KEY." }, { status: 500 });
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`chat:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    const mins = Math.ceil((rl.resetAt - Date.now()) / 60000);
    return jsonWithCors(
      origin,
      { error: `Chat limit reached (${RATE_LIMIT_PER_HOUR}/hour). Try again in ~${mins} min.` },
      { status: 429 },
    );
  }

  let messages: ChatMessage[];
  let mode: "build" | "prompt" = "build";
  try {
    const parsed = (await request.json()) as {
      messages?: ChatMessage[];
      mode?: "build" | "prompt";
    };
    messages = Array.isArray(parsed.messages) ? parsed.messages : [];
    if (parsed.mode === "prompt") mode = "prompt";
  } catch {
    return jsonWithCors(origin, { error: "Invalid request body." }, { status: 400 });
  }
  if (!messages.length) {
    return jsonWithCors(origin, { error: "No messages provided." }, { status: 400 });
  }
  // Keep context bounded.
  messages = messages.slice(-16);

  const contents = messages.map((m) => {
    const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
    const text = String(m.content ?? "").slice(0, 4000);
    // Only the user turn may carry images; ignore any on assistant turns.
    const imgs = m.role === "user" ? sanitizeImages(m.images) : [];
    if (text.trim()) parts.push({ text });
    for (const im of imgs) parts.push({ inlineData: { mimeType: im.mimeType, data: im.data } });
    // Gemini rejects empty parts — if a user sent only images with no caption,
    // give the model a nudge to act on the attachment.
    if (parts.length === 0)
      parts.push({ text: text.trim() || "(see attached image — please help with it)" });
    return { role: m.role === "assistant" ? "model" : "user", parts };
  });

  let activeSystemPrompt = SYSTEM_PROMPT;
  if (mode === "prompt") {
    activeSystemPrompt += `\n\nCRITICAL DIRECTIVE - PROMPT MODE ACTIVE:
The user explicitly selected PROMPT GENERATION MODE.
1. DO NOT emit any [[SITEBUILD:...]] marker or [[BUILD:...]] marker under any circumstances.
2. DO NOT trigger website auto-building or direct page compilation.
3. Instead, generate a comprehensive, highly detailed, ready-to-copy master AI prompt inside a fenced markdown code block (\`\`\`markdown ... \`\`\`).
4. Provide a 1-2 sentence introduction before the code block.`;
  }

  const body = {
    systemInstruction: { parts: [{ text: activeSystemPrompt }] },
    contents,
    generationConfig: {
      // 0.75 keeps outputs creative without going random. Lowering from 0.8
      // fixed the "forge sometimes swaps sections" issue on long prompts.
      temperature: 0.75,
      topP: 0.95,
      topK: 40,
      // Bumped 4k → 8k so 1600-word web prompts land in a single turn instead
      // of getting cut off mid-code-fence.
      maxOutputTokens: 8192,
      // Dynamic thinking budget — Gemini 2.5 Pro reasons before writing, which
      // is where the quality jump on long prompts comes from. -1 = model
      // decides how much to think, capped by the model default.
      thinkingConfig: { thinkingBudget: -1, includeThoughts: false },
      responseMimeType: "text/plain",
    },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" },
      { category: "HARM_CATEGORY_CIVIC_INTEGRITY", threshold: "BLOCK_NONE" },
    ],
  };

  interface GeminiResponse {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> }; finishReason?: string }>;
    promptFeedback?: { blockReason?: string };
  }

  const debug = new URL(request.url).searchParams.get("debug") === "1";
  const diag: string[] = [];
  let lastStatus = 0;

  for (const model of CHAT_MODELS) {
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
      diag.push(`${model}: HTTP ${res.status} ${txt.slice(0, 200)}`);
      // Always try the next fallback — 4xx often means model deprecation
      // for a specific key, not a permanent request failure.
      continue;
    }

    const data = (await res.json()) as GeminiResponse;
    let text = data.candidates?.[0]?.content?.parts?.map((pt) => pt.text ?? "").join("") ?? "";
    if (text.trim()) {
      // Extract the [[BUILD:tool|{json}]] routing marker (payload is optional).
      let action: {
        tool: string;
        label: string;
        href: string;
        external?: boolean;
        payload?: Record<string, unknown>;
      } | null = null;
      const m = text.match(
        /\[\[\s*BUILD\s*:\s*(wallpaper|trackly)\s*(?:\|\s*(\{[\s\S]*?\}))?\s*\]\]/i,
      );
      if (m) {
        const key = m[1].toLowerCase();
        const t = TOOLS[key];
        if (t) {
          let payload: Record<string, unknown> | undefined;
          if (m[2]) {
            try {
              payload = JSON.parse(m[2]) as Record<string, unknown>;
            } catch {
              /* ignore malformed JSON */
            }
          }
          action = {
            tool: key,
            label: t.label,
            href: t.href,
            external: t.external,
            ...(payload ? { payload } : {}),
          };
        }
        text = text.replace(m[0], "").trimEnd();
      }

      // Extract [[SITEBUILD:{...settings}]] marker — offers the user an
      // inline "Build the website here" button. Payload is a partial
      // ProjectSettings object.
      let siteBuild: { settings: Record<string, unknown> } | null = null;
      const sb = text.match(/\[\[\s*SITEBUILD\s*:\s*(\{[\s\S]*?\})\s*\]\]/i);
      if (sb) {
        try {
          const parsed = JSON.parse(sb[1]) as Record<string, unknown>;
          if (parsed && typeof parsed === "object") {
            siteBuild = { settings: parsed };
          }
        } catch {
          /* ignore malformed JSON */
        }
        text = text.replace(sb[0], "").trimEnd();
      }

      return jsonWithCors(origin, { reply: text, action, siteBuild, model });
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
          : "The AI couldn't reply. Try again.",
      ...(debug ? { diag } : {}),
    },
    { status: 502 },
  );
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      OPTIONS: ({ request, params }) => OPTIONS(request as NextRequest),
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
