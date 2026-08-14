import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  getMarketModel,
  percentileForItemsSold,
  distributionTableForPrompt,
  livePercentileForItemsSold,
  logWrappedStats,
  wrappedCommunityCount,
} from "@/lib/vinted-benchmarks";

const MAX_FILES = 4;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const RATE_LIMIT_PER_HOUR = 10;
const ACCEPTED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/heic"]);

const GEMINI_MODEL = "gemini-flash-latest";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export interface WrappedStats {
  username: string;
  itemsSold: number | null;
  followers: number | null;
  rating: number | null;
  reviewsCount: number | null;
  memberSince: string;
  topBrands: string[];
  estimatedEarnings: number | null;
  currency: string;
  spiritAnimal: string;
  spiritAnimalEmoji: string;
  spiritAnimalDesc: string;
  funFacts: string[];
  percentileLine: string;
  percentile: number | null;
  liveSampleSize: number | null;
  communityCount: number | null;
  hypeLine: string;
  language: string;
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    username: {
      type: "STRING",
      description: "Seller username visible on the profile, or empty string",
    },
    itemsSold: {
      type: "NUMBER",
      description:
        "Number of items sold, inferred from reviews/sold count. Null-like: use -1 if not visible",
    },
    followers: { type: "NUMBER", description: "Follower count, -1 if not visible" },
    rating: { type: "NUMBER", description: "Star rating 0-5, -1 if not visible" },
    reviewsCount: { type: "NUMBER", description: "Number of reviews, -1 if not visible" },
    memberSince: { type: "STRING", description: "Join date/period if visible, else empty string" },
    topBrands: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Up to 3 brands visible in the seller's listings, empty array if none visible",
    },
    estimatedEarnings: {
      type: "NUMBER",
      description:
        "Rough estimated total earnings: itemsSold x realistic avg price for the visible item types. -1 if impossible to estimate",
    },
    currency: {
      type: "STRING",
      description:
        "3-letter currency code matching the requested language market (PLN for Polish, EUR default)",
    },
    spiritAnimal: {
      type: "STRING",
      description:
        "A funny 2-3 word seller archetype name in the requested language, e.g. 'Student Flipper', 'Vintage Queen', 'Closet Minimalist'",
    },
    spiritAnimalEmoji: { type: "STRING", description: "One emoji matching the archetype" },
    spiritAnimalDesc: {
      type: "STRING",
      description:
        "One funny sentence (max 15 words) describing the archetype, in the requested language",
    },
    funFacts: {
      type: "ARRAY",
      items: { type: "STRING" },
      description:
        "2-3 short punchy celebratory lines about this seller's stats, in the requested language, each with one emoji",
    },
    percentileLine: {
      type: "STRING",
      description:
        "Template sentence in the requested language with the literal placeholder {P} for the percentile number, e.g. 'You've sold more than {P}% of Vinted sellers!' — do NOT insert a number, keep {P}",
    },
    hypeLine: {
      type: "STRING",
      description: "One short motivational closing line for next year, in the requested language",
    },
    language: { type: "STRING", description: "Language the texts are written in" },
  },
  required: [
    "username",
    "itemsSold",
    "followers",
    "rating",
    "reviewsCount",
    "memberSince",
    "topBrands",
    "estimatedEarnings",
    "currency",
    "spiritAnimal",
    "spiritAnimalEmoji",
    "spiritAnimalDesc",
    "funFacts",
    "percentileLine",
    "hypeLine",
    "language",
  ],
};

function buildPrompt(
  language: string,
  imageCount: number,
  distributionTable: string,
  avgPrice: number,
  currency: string,
): string {
  return `You are the engine behind "Vinted Wrapped" — a fun, Spotify-Wrapped-style year in review for Vinted sellers.

The user attached ${imageCount} screenshot${imageCount === 1 ? "" : "s"} of a Vinted seller profile (their own). Extract every stat you can actually SEE, then generate the fun content.

WRITE ALL TEXT IN: ${language}

National market context (real Vinted seller distribution — items sold per active seller):
${distributionTable}
Average sale price on this market: ~${avgPrice} ${currency}.

Rules:
1. Only read numbers that are actually visible (sold items, reviews, followers, rating, join date, brands in listings). Use -1 for any number you cannot see. Never invent precise stats.
2. estimatedEarnings: itemsSold × ~${avgPrice} ${currency} (adjust up/down if the visible items are clearly premium or cheap). If itemsSold is not visible, use -1.
3. spiritAnimal: invent a FUNNY seller archetype based on what you see (what they sell, how much, their vibe). Examples: "Student Flipper", "Vintage Queen", "Closet Minimalist", "Deal Hunter", "Brand Hunter". Make it feel personal to THIS profile.
4. funFacts: celebratory, punchy, Wrapped-style. Use the profile's numbers and the national context above (e.g. compare to the average seller). Never mock the seller.
5. percentileLine: a TEMPLATE with the literal placeholder {P} — the server computes the real percentile from national data and substitutes it. Example: "You've sold more than {P}% of Vinted sellers! 🔥". Keep {P} exactly as-is.
6. Tone: warm, fun, slightly over-the-top celebration — like Spotify Wrapped.
7. If the screenshots are NOT a Vinted profile (random photo, meme, etc.), still return the schema but set username to "" and all numbers to -1 — the frontend will handle it.

Output JSON matching the schema.`;
}

async function fileToInlinePart(file: File) {
  const buf = Buffer.from(await file.arrayBuffer());
  const mime = file.type === "image/heic" ? "image/jpeg" : file.type;
  return { inline_data: { mime_type: mime, data: buf.toString("base64") } };
}

async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "Server missing GOOGLE_API_KEY." }, { status: 500 });
  }

  const ip = getClientIp(request.headers);
  const rl = checkRateLimit(`wrapped:${ip}`, RATE_LIMIT_PER_HOUR);
  if (!rl.ok) {
    const mins = Math.ceil((rl.resetAt - Date.now()) / 60000);
    return Response.json(
      { error: `Rate limit reached (${RATE_LIMIT_PER_HOUR}/hour). Try again in ~${mins} min.` },
      { status: 429 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Invalid form data." }, { status: 400 });
  }

  const files = formData.getAll("images").filter((v): v is File => v instanceof File);
  if (files.length === 0) {
    return Response.json({ error: "Attach at least one profile screenshot." }, { status: 400 });
  }
  if (files.length > MAX_FILES) {
    return Response.json({ error: `Maximum ${MAX_FILES} screenshots.` }, { status: 400 });
  }
  for (const f of files) {
    if (!ACCEPTED_MIME.has(f.type.toLowerCase())) {
      return Response.json({ error: `Unsupported image type: ${f.name}.` }, { status: 400 });
    }
    if (f.size > MAX_FILE_BYTES) {
      return Response.json({ error: `"${f.name}" is larger than 15 MB.` }, { status: 400 });
    }
  }

  const language = String(formData.get("language") ?? "English");

  let imageParts;
  try {
    imageParts = await Promise.all(files.map(fileToInlinePart));
  } catch {
    return Response.json({ error: "Could not read one of the uploaded images." }, { status: 400 });
  }

  const market = getMarketModel(language);
  const body = {
    contents: [
      {
        parts: [
          {
            text: buildPrompt(
              language,
              files.length,
              distributionTableForPrompt(market),
              market.avgItemPrice,
              market.currency,
            ),
          },
          ...imageParts,
        ],
      },
    ],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.9,
      maxOutputTokens: 1500,
    },
  };

  let geminiRes: Response;
  try {
    geminiRes = await fetch(`${GEMINI_URL}?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (e) {
    return Response.json(
      { error: `Could not reach the AI provider. ${e instanceof Error ? e.message : ""}` },
      { status: 502 },
    );
  }

  if (!geminiRes.ok) {
    const txt = await geminiRes.text().catch(() => "");
    console.error("Gemini wrapped error", geminiRes.status, txt.slice(0, 500));
    return Response.json(
      { error: `AI provider returned ${geminiRes.status}. Try again.` },
      { status: 502 },
    );
  }

  interface GeminiResponse {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  }
  const data = (await geminiRes.json()) as GeminiResponse;
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    return Response.json({ error: "AI returned an empty response." }, { status: 502 });
  }

  let stats: WrappedStats;
  try {
    stats = JSON.parse(rawText);
  } catch {
    return Response.json({ error: "AI returned malformed JSON. Try again." }, { status: 502 });
  }

  // Normalize -1 sentinels to null for the frontend
  const nn = (v: number | null) => (v == null || v < 0 ? null : v);
  stats.itemsSold = nn(stats.itemsSold);
  stats.followers = nn(stats.followers);
  stats.rating = nn(stats.rating);
  stats.reviewsCount = nn(stats.reviewsCount);
  stats.estimatedEarnings = nn(stats.estimatedEarnings);
  if (!Array.isArray(stats.topBrands)) stats.topBrands = [];
  if (!Array.isArray(stats.funFacts)) stats.funFacts = [];

  // Percentile: live national dataset when big enough, else seed market model.
  stats.percentile = null;
  stats.liveSampleSize = null;
  if (stats.itemsSold != null) {
    const live = await livePercentileForItemsSold(stats.itemsSold, language);
    if (live) {
      stats.percentile = live.percentile;
      stats.liveSampleSize = live.sampleSize;
    } else {
      stats.percentile = percentileForItemsSold(stats.itemsSold, market);
    }
    stats.percentileLine = (stats.percentileLine || "{P}%").replace(
      "{P}",
      String(stats.percentile),
    );
  } else {
    stats.percentileLine = "";
  }

  // Community counter + anonymous stats log (compounding national dataset).
  stats.communityCount = await wrappedCommunityCount();
  void logWrappedStats({
    items_sold: stats.itemsSold,
    followers: stats.followers,
    rating: stats.rating,
    estimated_earnings: stats.estimatedEarnings,
    currency: stats.currency || market.currency,
    language,
  });

  return Response.json({ stats });
}

export const Route = createFileRoute("/api/vinted/wrapped")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
