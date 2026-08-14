import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const MAX_FILES = 12;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const RATE_LIMIT_PER_HOUR = 10;
const ACCEPTED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);
const EXT_TO_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
};

function resolveMime(file: File): string | null {
  const raw = file.type.toLowerCase();
  if (ACCEPTED_MIME.has(raw)) return raw;
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (ext && EXT_TO_MIME[ext]) return EXT_TO_MIME[ext];
  return null;
}

const GEMINI_MODEL = "gemini-flash-latest";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

// Cloudflare fronts promptive.pl and its Managed Challenge rejects same-origin
// POST /api/vinted/generate with an HTML challenge page (Cf-Mitigated: challenge),
// so the browser sees an HTML body instead of JSON. The workaround: the client
// calls the direct Vercel URL (see VintedPage.tsx), and this endpoint must
// accept that cross-origin request from promptive.pl.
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
  return Response.json(body, {
    status: init?.status ?? 200,
    headers: corsHeaders(origin),
  });
}

interface GeneratedListing {
  title: string;
  description: string;
  hashtags: string[];
  suggestedPriceMin: number | null;
  suggestedPriceMax: number | null;
  detectedCondition: string;
  detectedCategory: string;
  detectedBrand: string;
  currency: string;
  language: string;
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: {
      type: "STRING",
      description: "Vinted listing title, max 80 chars, in requested language",
    },
    description: {
      type: "STRING",
      description:
        "Short native-Vinted description (150-350 chars). 4-8 short lines separated by newlines. Each line = one fact + one relevant emoji. Casual, exclamation marks OK. No bullet points, no section headers.",
    },
    hashtags: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "12-18 hashtags without the # symbol",
    },
    suggestedPriceMin: {
      type: "NUMBER",
      description: "Suggested minimum price for the item in the requested currency",
    },
    suggestedPriceMax: {
      type: "NUMBER",
      description: "Suggested maximum price for the item in the requested currency",
    },
    detectedCondition: {
      type: "STRING",
      description: "One of: New with tags, New without tags, Very good, Good, Satisfactory",
    },
    detectedCategory: {
      type: "STRING",
      description: "Best-guess Vinted category path, e.g. Women > Dresses > Mini",
    },
    detectedBrand: {
      type: "STRING",
      description: "Brand name visible on the item, or empty string if none",
    },
    currency: {
      type: "STRING",
      description: "3-letter ISO currency code for the price (e.g. PLN, EUR, GBP)",
    },
    language: { type: "STRING", description: "Language the listing text is written in" },
  },
  required: [
    "title",
    "description",
    "hashtags",
    "detectedCondition",
    "detectedCategory",
    "detectedBrand",
    "currency",
    "language",
  ],
};

function buildPrompt(opts: {
  language: string;
  condition: string;
  category: string;
  brand: string;
  size: string;
  askingPrice: string;
  extraNotes: string;
  imageCount: number;
}): string {
  return `You are an expert Vinted seller and copywriter. You will analyze ${opts.imageCount} product photo${opts.imageCount === 1 ? "" : "s"} and write a complete Vinted listing.

WRITE ALL LISTING TEXT IN: ${opts.language}
(Hashtags may stay in the closest natural language for the platform — English is fine unless the item is very country-specific.)

Rules:
1. HONESTY FIRST. Vinted has a strict returns policy — any defect, wear, stain, hole, discoloration, missing button, pilling, or fade you see in the photos MUST be disclosed in the description. Never invent condition or materials you cannot see.
2. If you see a brand tag, use that brand. If you do not see one, leave detectedBrand as an empty string — do not guess.
3. If you see a size label, use the exact size. If not, describe the fit ("slim fit", "oversized", "true to size look").
4. Title: max 80 characters. Format: "[Brand] [Item type] [key detail] [size]" — e.g. "Zara oversized wool blazer beige S". Front-load the searchable keywords.

5. DESCRIPTION STYLE — this is CRITICAL. Vinted descriptions are NOT eBay descriptions. Do NOT write formal sections, bullet lists, or "Product details:" headers. Write like a real casual Vinted seller posting on their phone.

   FORMAT:
   • 4-8 short lines separated by a single newline (\\n).
   • Each line = ONE fact + ONE emoji (either at the start OR the end of the line).
   • Use exclamation marks liberally — it's Vinted, not a legal document.
   • Total description: 150-350 characters.
   • NO section headers ("Details:", "Condition:", etc).
   • NO bullet lists or dashes.
   • NO paragraphs — every line is 3-15 words max.

   TYPICAL LINE PATTERNS (adapt to the item):
   ✨ [item type + brand + key attribute] in [condition]!
   📸 [Condition detail — matches photos, be honest]
   Size: [size]!    (or the equivalent in the chosen language)
   📦 Fast shipping and safe packaging!
   💬 Questions welcome! (friendly CTA)

   EMOJI VOCABULARY (use naturally — 1 per line, not stuffed):
   ✨ (condition/new)  📸 (photos)  📦 (shipping)  🚚 (delivery)  💬 (questions)  💌 (friendly close)
   😊 😃 🩷 (warmth)  🔥 (hot item)  💯 (perfect condition)  🛍️ (shopping)

   TONE by language:
   • Polish: casual, "Sprzedam...", exclamation marks, warm.
   • English: casual, "Selling this...", exclamation marks OK, friendly.
   • German: direct, less emoji spam, still friendly.
   • French/Italian/Spanish: warm and expressive.

   EXAMPLE (English, jeans):
   ✨ Tommy Hilfiger jeans in very good condition!
   📸 Condition matches the photos, no hidden flaws.
   Size: XS women's!
   📦 Fast shipping and safe packaging!
   💬 Feel free to ask any questions! 😊

   EXAMPLE (English, ultra-short):
   Selling this Zara dress! ✨
   New with tags!
   Size S!
   Fast shipping! 📦
   Highly recommend! 😃

6. Hashtags: 12-18 tags, mix of broad (#dress, #vintage) and specific (#slipdress, #y2kfashion, #zaraminidress). Lowercase, no spaces, no # symbol in the array.
7. Price: give a realistic Vinted resale range in ${opts.language === "Polish" ? "PLN" : opts.language === "German" ? "EUR" : opts.language === "French" ? "EUR" : opts.language === "Italian" ? "EUR" : opts.language === "Spanish" ? "EUR" : opts.language === "Portuguese" ? "EUR" : opts.language === "Dutch" ? "EUR" : opts.language === "Czech" ? "CZK" : opts.language === "Lithuanian" ? "EUR" : "EUR"}. Consider brand tier, visible condition, item type.

Seller inputs (may be empty — verify or override from photos):
- Condition hint: ${opts.condition || "not provided — infer from photos"}
- Category hint: ${opts.category || "not provided — infer from photos"}
- Brand hint: ${opts.brand || "not provided — read from label if visible"}
- Size hint: ${opts.size || "not provided — read from label if visible"}
- Seller's asking price: ${opts.askingPrice || "not provided — suggest a range"}
- Extra seller notes: ${opts.extraNotes || "none"}

Analyze every photo before writing. Base the description on what you actually see. Output JSON matching the schema.`;
}

async function fileToInlinePart(
  file: File,
  mime: string,
): Promise<{ inline_data: { mime_type: string; data: string } }> {
  const buf = Buffer.from(await file.arrayBuffer());
  return {
    inline_data: {
      mime_type: mime,
      data: buf.toString("base64"),
    },
  };
}

async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return jsonWithCors(
      origin,
      { error: "Server missing GOOGLE_API_KEY. The site owner must configure it in Vercel." },
      { status: 500 },
    );
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`vinted:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    const mins = Math.ceil((rl.resetAt - Date.now()) / 60000);
    return jsonWithCors(
      origin,
      {
        error: `You've hit the free limit of ${RATE_LIMIT_PER_HOUR} listings per hour. Try again in ~${mins} min.`,
        rateLimit: { remaining: 0, resetAt: rl.resetAt },
      },
      { status: 429 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonWithCors(origin, { error: "Invalid form data." }, { status: 400 });
  }

  const files = formData.getAll("images").filter((v): v is File => v instanceof File);
  if (files.length === 0) {
    return jsonWithCors(origin, { error: "Attach at least one product photo." }, { status: 400 });
  }
  if (files.length > MAX_FILES) {
    return jsonWithCors(
      origin,
      { error: `Maximum ${MAX_FILES} photos per listing.` },
      { status: 400 },
    );
  }
  const resolvedMimes: string[] = [];
  for (const f of files) {
    const mime = resolveMime(f);
    if (!mime) {
      return jsonWithCors(
        origin,
        { error: `Unsupported image type: ${f.name} (${f.type || "unknown"}).` },
        { status: 400 },
      );
    }
    if (f.size > MAX_FILE_BYTES) {
      return jsonWithCors(origin, { error: `"${f.name}" is larger than 15 MB.` }, { status: 400 });
    }
    resolvedMimes.push(mime);
  }

  const opts = {
    language: String(formData.get("language") ?? "English"),
    condition: String(formData.get("condition") ?? ""),
    category: String(formData.get("category") ?? ""),
    brand: String(formData.get("brand") ?? ""),
    size: String(formData.get("size") ?? ""),
    askingPrice: String(formData.get("askingPrice") ?? ""),
    extraNotes: String(formData.get("extraNotes") ?? ""),
    imageCount: files.length,
  };

  let imageParts;
  try {
    imageParts = await Promise.all(files.map((f, i) => fileToInlinePart(f, resolvedMimes[i])));
  } catch {
    return jsonWithCors(
      origin,
      { error: "Could not read one of the uploaded images." },
      { status: 400 },
    );
  }

  const body = {
    contents: [
      {
        parts: [{ text: buildPrompt(opts) }, ...imageParts],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.7,
      maxOutputTokens: 2048,
    },
    safetySettings: [
      { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
    ],
  };

  let geminiRes: Response;
  try {
    geminiRes = await fetch(`${GEMINI_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (e) {
    return jsonWithCors(
      origin,
      { error: `Could not reach the AI provider. ${e instanceof Error ? e.message : ""}` },
      { status: 502 },
    );
  }

  if (!geminiRes.ok) {
    const txt = await geminiRes.text().catch(() => "");
    console.error("Gemini error", geminiRes.status, txt.slice(0, 500));
    return jsonWithCors(
      origin,
      { error: `AI provider returned ${geminiRes.status}. Try again in a moment.` },
      { status: 502 },
    );
  }

  interface GeminiResponse {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    promptFeedback?: { blockReason?: string };
  }
  const data = (await geminiRes.json()) as GeminiResponse;
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    if (data.promptFeedback?.blockReason) {
      return jsonWithCors(
        origin,
        {
          error: `The photos were blocked by the AI's safety filter (${data.promptFeedback.blockReason}).`,
        },
        { status: 400 },
      );
    }
    return jsonWithCors(origin, { error: "AI returned an empty response." }, { status: 502 });
  }

  let listing: GeneratedListing;
  try {
    listing = JSON.parse(rawText);
  } catch {
    return jsonWithCors(
      origin,
      { error: "AI returned malformed JSON. Try again." },
      { status: 502 },
    );
  }

  if (!Array.isArray(listing.hashtags)) listing.hashtags = [];
  listing.hashtags = listing.hashtags
    .map((t) => String(t).replace(/^#+/, "").trim())
    .filter(Boolean)
    .slice(0, 18);

  return jsonWithCors(origin, {
    listing,
    rateLimit: { remaining: rl.remaining, resetAt: rl.resetAt },
  });
}

export const Route = createFileRoute("/api/vinted/generate")({
  server: {
    handlers: {
      OPTIONS: ({ request, params }) => OPTIONS(request as NextRequest),
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
