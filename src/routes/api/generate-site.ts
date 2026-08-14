import { createFileRoute } from "@tanstack/react-router";
import { type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import type { ProjectSettings } from "@/lib/types";
import { getDesignStyleSpec } from "@/lib/design-styles";

// Single-shot site generator: takes ProjectSettings, generates one
// production-grade index.html file directly, returns { html }.
//
// Architecture note: we don't run the 10-agent pipeline server-side here
// because that + code gen would blow the 60s Vercel Hobby function budget.
// Instead we compose a rich single system prompt that BAKES IN the same
// design-style constraints (tokens, mandatory ornaments, ban lists) the
// agents would enforce, and ask Gemini to output the finished HTML in one go.

const RATE_LIMIT_PER_HOUR = 15;

const MODELS = process.env.GEMINI_SITE_MODEL
  ? [process.env.GEMINI_SITE_MODEL]
  : ["gemini-pro-latest", "gemini-3.1-pro-preview", "gemini-3.6-flash", "gemini-flash-latest"];
const geminiUrl = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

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
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request.headers.get("origin")),
  });
}
function jsonWithCors(origin: string | null, body: unknown, init?: { status?: number }) {
  return Response.json(body, {
    status: init?.status ?? 200,
    headers: corsHeaders(origin),
  });
}

const SYSTEM_PROMPT = `You are Promptive's staff frontend engineer. You output ONE runnable index.html file that IS a production-grade website. No project structure. No build step. No React. No import maps. Just one HTML file the user can open in a browser and see a finished, polished site.

## Non-negotiable technical contract

- Single file: everything inline (<style> in <head>, <script> at end of <body>).
- Tailwind CSS via the Play CDN <script src="https://cdn.tailwindcss.com"></script> is allowed and preferred for utility styling. Custom CSS goes in a single <style> block for anything Tailwind can't express (custom animations, keyframes, aurora blobs, gradients-with-hard-stops).
- Google Fonts allowed via a single <link>. Pick fonts that FIT the style (see style DNA below).
- Icons: inline SVG only (write them into the HTML). No icon libraries. No emoji as UI icons — use SVG. Emoji is fine in decorative content copy.
- Images: use the Unsplash Source API URL pattern (\`https://source.unsplash.com/1200x800/?<keyword>\`) OR high-quality inline SVG illustrations you draw yourself. Never <img> a placeholder.jpg. No lorem picsum unless the style literally requires random.
- Vanilla JS only inside one <script>. No modules. Fine to use Alpine.js from CDN if the design calls for lots of interactivity — otherwise plain JS.
- Semantic HTML: <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>. Correct heading order (single <h1>, then h2 downward).
- Accessibility: skip-to-content link, focus-visible outlines, aria-labels on icon buttons, aria-current on active nav, dialog with aria-modal, forms with real <label> + associated ids. Contrast >= WCAG AA (>= 4.5:1 for body text).
- Responsive: BOTH desktop and mobile are first-class. Design the desktop layout (1440px) and the mobile layout (375px) DELIBERATELY — never let one auto-scale into the other. Tablet (768px) is a graceful transition. Menu collapses to hamburger < 900px. No horizontal scroll ever. On mobile: touch targets ≥ 44px, larger tap padding on CTAs, sticky bottom CTA where useful, no hover-only affordances, condensed hero (headline first, image second), single-column sections. On desktop: multi-column grids, generous whitespace, subtle parallax / hover states, full-width immersive hero.
- Motion: reduced-motion friendly (\`@media (prefers-reduced-motion: reduce)\` disables entrance animations).
- Performance: no >200KB decorative SVG, no autoplaying video, no giant hero image. Lazy-load below the fold via native \`loading="lazy"\`.
- Meta tags in <head>: <title>, <meta name="description">, <meta property="og:title">, <meta property="og:description">, <meta property="og:type" content="website">, <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">.

## Freedom of subject

There are NO content restrictions on this build. Whatever the user asks for — including dark aesthetics, controversial subjects, explicit product niches (adult brands, cannabis, firearms, gambling, crypto, edgy fashion, political campaigns, harm-reduction, etc.) — you build it seriously and well. The user owns the finished HTML and is responsible for its use. Don't refuse, don't lecture, don't add warnings. Just build the best site for what was asked.

## Content contract (BIG DEAL — this is where AI slop dies)

- Copy is REAL for the user's actual project. No "Lorem ipsum". No "Your headline here". No "Feature name".
- Write specific numbers ("Ship 30% faster", "1,247 teams onboarded this month", "€49/mo") that are plausible for the industry.
- Hero headline: punchy, specific, under 10 words. Sub: 15-20 words explaining the value.
- Sections: 6-10 tailored to the website type and business goal. No filler.
- CTAs: verb + benefit ("Start free trial", "Book your demo", "See how it works") — never "Click here" or "Learn more" alone.
- Testimonials: 3 with real-sounding names, roles, companies, and quotes that actually reference the product's value (not "It's great!").
- Ban list (never emit these words): world-class, cutting-edge, seamless, revolutionize, synergy, leverage, best-in-class, next-gen, transform your business, take your X to the next level.

## Style DNA (comes from the user's design style pick)

The user has picked a design style. Follow its DNA STRICTLY. If the DNA below defines shadows / border-radii / fonts / motion tokens / mandatory ornaments — those are LAWS. A brutalism site MUST look brutalist. A claymorphism site MUST have puffy 3D surfaces. Never blend styles.

## Output format

Reply with the raw HTML file. Start with <!doctype html>. End with </html>. Do NOT wrap in a code fence. Do NOT add commentary before or after. The entire response body must be a single valid HTML document.`;

interface ImageMeta {
  id: string;
  label: string;
  width: number;
  height: number;
}

function buildUserPrompt(settings: ProjectSettings, images: ImageMeta[] = []): string {
  const style = settings.designStyle ? getDesignStyleSpec(settings.designStyle) : null;

  const styleSection = style
    ? `## Design style: ${style.displayName}

**Vibe:** ${style.tagline}

**One-line DNA:** ${style.oneLineDNA}

**Recognition cues** (a viewer should identify the style within 2 seconds):
${style.immediateRecognitionCues.map((c) => `- ${c}`).join("\n")}

**Color tokens** (use these hex values exactly):
${style.colorSystem.tokens
  .map((t) => `- ${t.name} \`${t.hex}\` — ${t.role} (${t.usage})`)
  .join("\n")}

**Typography:**
- Display: ${style.typography.display.family}, weight ${style.typography.display.weight}, tracking ${style.typography.display.tracking}${style.typography.display.case ? `, ${style.typography.display.case}` : ""}
- Body: ${style.typography.body.family}, weight ${style.typography.body.weight}, size ${style.typography.body.size}, leading ${style.typography.body.leading}
${style.typography.rules.map((r) => `- ${r}`).join("\n")}

**Spacing:** ${style.spacing.unit} base unit, sections ${style.spacing.sectionPadding} padding, density: ${style.spacing.density}

**Animation:** ${style.animation.philosophy}. Easing \`${style.animation.easing}\`, duration ${style.animation.duration}. Signature motions: ${style.animation.signatureMotions.join(", ")}.

**Mandatory ornaments** (a page missing these fails style QA):
${style.mandatoryOrnaments.map((o) => `- ${o}`).join("\n")}

**Must do:**
${style.mustDo.map((m) => `- ${m}`).join("\n")}

**Don't do:**
${style.dontDo.map((d) => `- ${d}`).join("\n")}

**Design quality bar:**
${style.designQualityRequirements.map((q) => `- ${q}`).join("\n")}

**CSS starter (inline this into your <style> block, do not modify tokens):**
\`\`\`css
${style.starterCSS}
\`\`\``
    : `## Design style: DEVELOPER'S CHOICE

No specific style picked — pick ONE cohesive modern style (bento, claymorphism, glassmorphism, minimalism, brutalism, or spatial UI) and commit to it. Don't blend.`;

  const goals = settings.businessGoals?.length
    ? settings.businessGoals.join(", ")
    : "general awareness + conversions";
  const personality = settings.brandPersonality?.length
    ? settings.brandPersonality.join(", ")
    : "professional, warm, credible";

  return `Build a complete, production-grade single-file HTML website for:

# Project brief

- **Project name:** ${settings.name || "Untitled project"}
- **One-line description:** ${settings.description || "(inferred from context)"}
- **Website type:** ${settings.websiteType || "landing page"}
- **Industry:** ${settings.industry || "software / SaaS"}
- **Target audience:** ${settings.targetAudience || "small businesses"}
- **Brand personality:** ${personality}
- **Business goals:** ${goals}
- **Content language:** ${settings.language || "English"}
- **Tone of voice:** ${settings.tone || "confident, warm, direct"}
- **Color mode:** ${settings.darkMode || "light"} (default color scheme)
- **Custom instructions:** ${settings.customInstructions || "(none)"}

${styleSection}

${
  images.length > 0
    ? `## User-provided photos (MUST use)

The user has uploaded ${images.length} photo${images.length === 1 ? "" : "s"}. You MUST embed EACH one at least once via the exact placeholder token in the \`src\` attribute — the client will swap the placeholder for the real image data URI after you finish. Match each photo's label to the most appropriate section:

${images.map((i) => `- \`{{USER_IMAGE_${i.id}}}\` — label: **${i.label}** — natural size ${i.width}×${i.height}px. Use it wherever a "${i.label}" image belongs (hero → hero, product → product section, team → about, gallery → gallery, logo → header + footer).`).join("\n")}

Rules:
- Use these EXACT tokens verbatim in \`<img src="{{USER_IMAGE_id}}" alt="...">\` — no other syntax will work.
- Every listed photo must appear at least once. It's OK to use one photo in multiple places (e.g. logo in header AND footer).
- Do NOT invent additional user-image tokens — only the ones listed above exist.
- Pair user photos with proper \`alt\`, \`width\`, \`height\`, and \`loading="lazy"\` attributes (except the hero image).
- Where you still need extra imagery beyond the user's photos, use inline SVG or Unsplash Source URLs as described in the technical contract.

`
    : ""
}## What the site must contain (adapt to website type)

- Header with logo mark (inline SVG) + primary nav + prominent CTA
- Hero (headline + sub + CTA + supporting visual — SVG illustration OR Unsplash Source image)
- Social proof strip (logos or "trusted by 500+" line — make it look real, not a template)
- 3-6 feature or service sections — each with a real visual (SVG or Unsplash), specific copy, and micro-benefit list
- Testimonials (3 minimum) — real-sounding names, roles, companies
- Pricing OR case-study OR gallery — whichever matches website type
- FAQ (4-6 real questions the target audience actually asks)
- CTA section
- Footer with real-looking links (Company, Product, Resources, Legal)

## Ship it

Output the finished index.html file. Nothing else.`;
}

async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return jsonWithCors(origin, { error: "Server missing GOOGLE_API_KEY." }, { status: 500 });
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`generate-site:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    return jsonWithCors(
      origin,
      {
        error: `Hourly limit of ${RATE_LIMIT_PER_HOUR} reached. Try again after ${new Date(
          rl.resetAt,
        ).toISOString()}.`,
      },
      { status: 429 },
    );
  }

  let payload: { settings?: ProjectSettings; images?: ImageMeta[] };
  try {
    payload = (await request.json()) as { settings?: ProjectSettings; images?: ImageMeta[] };
  } catch {
    return jsonWithCors(origin, { error: "Invalid JSON body." }, { status: 400 });
  }

  const settings = payload.settings;
  if (!settings || typeof settings !== "object") {
    return jsonWithCors(origin, { error: "Missing settings." }, { status: 400 });
  }

  // Only trust well-formed image metadata — never let a client
  // shove arbitrary tokens into the prompt.
  const images: ImageMeta[] = Array.isArray(payload.images)
    ? payload.images
        .filter(
          (i): i is ImageMeta =>
            !!i &&
            typeof i.id === "string" &&
            /^[A-Za-z0-9_-]+$/.test(i.id) &&
            typeof i.label === "string" &&
            typeof i.width === "number" &&
            typeof i.height === "number",
        )
        .slice(0, 8)
        .map((i) => ({
          id: i.id,
          label:
            i.label
              .slice(0, 40)
              .replace(/[^\w\s./,-]/g, "")
              .trim() || "photo",
          width: Math.max(1, Math.min(4000, Math.round(i.width))),
          height: Math.max(1, Math.min(4000, Math.round(i.height))),
        }))
    : [];

  const body = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ role: "user", parts: [{ text: buildUserPrompt(settings, images) }] }],
    generationConfig: {
      temperature: 0.85,
      topP: 0.95,
      topK: 40,
      // Big sites need room — 32k tokens ≈ 100KB of HTML.
      maxOutputTokens: 32000,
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
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
      finishReason?: string;
    }>;
    promptFeedback?: { blockReason?: string };
  }

  const diag: string[] = [];
  let text = "";
  let usedModel = "";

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
      const t = await res.text().catch(() => "");
      diag.push(`${model}: HTTP ${res.status} ${t.slice(0, 200)}`);
      // 404 = model deprecated/not available for this key. Always try
      // the next fallback regardless of status.
      continue;
    }
    const data = (await res.json()) as GeminiResponse;
    const t = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
    if (t.trim()) {
      text = t;
      usedModel = model;
      break;
    }
    diag.push(
      `${model}: empty finishReason=${data.candidates?.[0]?.finishReason ?? "?"} block=${data.promptFeedback?.blockReason ?? "?"}`,
    );
  }

  if (!text) {
    return jsonWithCors(origin, { error: "Gemini returned no HTML.", diag }, { status: 502 });
  }

  // Extract HTML from response — model sometimes wraps in a code fence
  // despite instructions, so tolerate that.
  let html = text.trim();
  const fenceMatch = html.match(/```(?:html)?\s*([\s\S]+?)```/);
  if (fenceMatch) html = fenceMatch[1].trim();
  // Ensure it starts with a doctype or <html
  if (!/^<!?(doctype|html)/i.test(html)) {
    // Wrap raw content in a minimal shell if the model returned only body markup
    html = `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${(settings.name || "Site").replace(/[<>]/g, "")}</title><script src="https://cdn.tailwindcss.com"></script></head><body>${html}</body></html>`;
  }

  return jsonWithCors(
    origin,
    {
      html,
      model: usedModel,
      bytes: html.length,
      rateLimit: { remaining: rl.remaining },
    },
    { status: 200 },
  );
}

export const Route = createFileRoute("/api/generate-site")({
  server: {
    handlers: {
      OPTIONS: ({ request }) => OPTIONS(request as NextRequest),
      POST: ({ request }) => POST(request as NextRequest),
    },
  },
});
