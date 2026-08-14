// ─── Vinted prompt generators ─────────────────────────────────────────────────
// Two prompt types the user copies into ChatGPT / Claude (with vision).
// Both assume the user will ALSO attach the same product photos in the AI chat —
// the generated prompt tells the model exactly what to do with those images.

export type VintedMode = "background" | "listing";

export interface VintedInput {
  mode: VintedMode;
  imageCount: number;
  imageNames?: string[];

  // Background-modifier options
  backgroundStyle?: string; // e.g. "clean white studio", "beige linen texture", "wooden floor"
  keepShadow?: boolean;
  outputAspect?: string; // e.g. "1:1 square", "3:4 portrait"

  // Listing options
  language?: string; // e.g. "English", "Polish", "German"
  category?: string; // e.g. "Women's dresses", "Men's sneakers"
  brand?: string; // e.g. "Zara", "Nike"
  size?: string; // e.g. "M", "42 EU"
  condition?: string; // e.g. "Very good", "New with tags"
  askingPrice?: string; // e.g. "45 PLN"
  extraNotes?: string; // anything else the seller wants to mention
}

// ─── Helper ──────────────────────────────────────────────────────────────────
const bullet = (label: string, value?: string) =>
  value && value.trim() ? `- **${label}:** ${value.trim()}\n` : "";

// ─── Background modifier prompt ──────────────────────────────────────────────
// Purpose: user pastes this into ChatGPT-4o / Claude with the same product
// photos attached — the model then produces an image-editing brief the user
// can feed into DALL·E / Nano Banana / Sora Image / any image editor,
// OR (if the model has native image gen) generates the cleaned-up photos itself.
function buildBackgroundPrompt(input: VintedInput): string {
  const style =
    input.backgroundStyle?.trim() ||
    "clean off-white studio background (#F7F5F1) with a subtle natural gradient";
  const shadow = input.keepShadow
    ? "Keep a soft, realistic contact shadow directly under the item so it feels grounded."
    : "Remove all shadows and add ONLY a very subtle contact shadow under the item.";
  const aspect = input.outputAspect?.trim() || "1:1 square";
  const count = input.imageCount;

  return `Please generate ${count === 1 ? "a new version of this photo" : `${count} new versions — one for each attached photo`} for my Vinted listing.

For each attached photo, output ONE clean image with the background replaced. Do NOT write analysis or a brief — just generate the image directly.

INSTRUCTIONS (apply to every photo):

1. Keep the product itself EXACTLY as in the original: same color, same texture, same folds, same buttons/zippers/tags, same wear marks or defects. Do not retouch or hide anything on the item.
2. Remove the current background completely (floor, bed, hand holding the item, mirror reflections, phone cables, clutter, other people, pets, patterned tiles — anything that isn't the product).
3. Replace the background with: ${style}.
4. Lighting: soft diffused daylight coming from the upper-left at about 45°. Gentle falloff to the corners. Color temperature ~5500K (neutral, not warm and not cool). No harsh highlights on the item.
5. Shadow: ${shadow}
6. Framing: aspect ratio ${aspect}. Center the item with ~10% padding on all sides. If the original was tilted, subtly straighten it without warping the fabric.
7. Color accuracy is critical — the item's color must match the original exactly. Do not brighten, saturate, warm, or cool it. Vinted buyers return items that don't match photos.

DO NOT:
- Change the shape, fit or drape of the item.
- Hide or erase any wear, stains, holes, pilling, or defects (Vinted requires honesty — hidden defects = returns + bad reviews).
- Add reflections, gloss, or shine that weren't in the original.
- Add a mannequin, hanger, or model unless the item was already on one.
- Fabricate labels, tags, brand logos, or price stickers.
- Add borders, watermarks, or captions.

STYLE: Photorealistic, magazine-quality product photography. No illustration, no painterly effect, no over-smoothing, no plastic look.

Generate the image${count === 1 ? "" : "s"} now.`;
}

// ─── Listing (title + description) prompt ────────────────────────────────────
function buildListingPrompt(input: VintedInput): string {
  const language = input.language?.trim() || "English";
  const count = input.imageCount;
  const files =
    input.imageNames && input.imageNames.length
      ? input.imageNames.map((n, i) => `  ${i + 1}. ${n}`).join("\n")
      : `  ${count} product photo(s) attached to this message`;

  const meta =
    bullet("Category", input.category) +
    bullet("Brand", input.brand) +
    bullet("Size", input.size) +
    bullet("Condition", input.condition) +
    bullet("Asking price", input.askingPrice) +
    bullet("Seller notes", input.extraNotes);

  const metaBlock = meta
    ? `## 📋 Seller-provided info (use as ground truth — do NOT contradict)\n${meta}`
    : "## 📋 Seller-provided info\n_None provided — extract everything you can from the photos alone._\n";

  return `# 🛍️ Vinted Listing Copywriter — Title + Description Generator

You are a **top-1% Vinted seller copywriter** with 10,000+ successful sales. You know exactly how the Vinted search algorithm ranks listings, which keywords buyers actually search for in ${language}, and how to write descriptions that convert scrollers into buyers without triggering the platform's "misleading listing" flag.

I am attaching **${count} product photo(s)** to this chat. Analyze **every single image** — front, back, tags, labels, defects, close-ups. Do NOT guess anything you can't see.

Attached files:
${files}

${metaBlock}

## 🎯 What I need

Produce the following, in **${language}**, formatted exactly as shown:

### 1. Photo Analysis (internal — 3–5 sentences)
Briefly state what you see across all photos: item type, color(s), pattern, material (if visible on the label), estimated size (if visible), brand (if visible), condition indicators, any wear/defects.

### 2. Title — 3 options (pick order = best to worst)
Vinted's title is **80 characters max**. Format for each option:
\`Option A (72 chars): [title]\`

Rules for titles:
- Front-load the **most-searched keyword** for this category in ${language} (e.g. "Dress", "Nike Shoes", "Leather Bag").
- Include: **brand → item type → key attribute (color/material/pattern) → size**.
- Use only characters buyers actually type. No emoji in the title (kills algorithmic weight).
- No ALL CAPS spam. No exclamation marks.
- If unbranded, replace brand slot with the strongest descriptor (e.g. "Vintage", "Y2K", "Oversized").

### 3. Description
Write in **${language}**. Structure:

**Opening line (hook):** One sentence that names the item + one emotional/style hook. Example (EN): "Effortless everyday wear — a soft cotton midi dress in a warm terracotta shade that flatters every skin tone."

**Product details (bullet list):**
- Brand: [from photo/label or "Not branded"]
- Size (on label): [exact label size + EU/UK/US equivalent if visible]
- Material composition: [from care label, e.g. "97% cotton, 3% elastane"] — if not visible, write "Material label not visible in photos"
- Color: [precise — "warm terracotta / burnt orange", not just "orange"]
- Pattern: [solid / striped / floral / geometric / …]
- Fit: [oversized / true to size / slim / regular / boxy]
- Measurements (flat lay, if askable): armpit-to-armpit, length, sleeve, waist. Only include if you can estimate them; otherwise write "Ask for measurements".

**Condition (be honest — Vinted returns kill your seller rating):**
Describe the exact condition you can see. If you spot wear, pilling, marks, missing buttons, faded print, small holes — list them. Use Vinted's condition tiers: New with tags / New without tags / Very good / Good / Satisfactory. Recommend the correct tier and justify in one line.

**Styling suggestions (2–3 short bullets):**
How to wear it, what to pair it with. This is the "sell the dream" part. Keep it short.

**Care & delivery (1 line each):**
- Care: [from label if visible, else "Follow care label"]
- Delivery: Ships within 24h after payment, carefully packaged.

**Closing line:** A short, warm CTA. Example (EN): "Message me for extra photos or measurements — happy to help!"

### 4. Vinted Hashtag Block (bottom of description)
Provide **12–18 hashtags** ranked by search volume in ${language}. Mix:
- 4–6 broad category tags (high volume, high competition)
- 4–6 mid-tier style/brand tags
- 4–6 niche/long-tail tags (low competition, high conversion)

Format on one line, space-separated: \`#tag1 #tag2 #tag3 …\`

### 5. Suggested Price Range
Based on the item, brand, condition, and current Vinted market (${language} region), suggest:
- **Fair price:** [number] ${input.language === "Polish" || language === "Polish" ? "PLN" : "the local currency"}
- **Quick-sale price:** [number] (drop 15–25% for fast turnover)
- **Ambitious price:** [number] (top of market — only if item is genuinely rare or as-new)

Include one line of reasoning per price.

### 6. Vinted SEO Notes (bullet points, max 5)
Specific search tricks for THIS listing:
- Which keyword in the title matters most and why.
- Whether to enable "Bundle discount" for this category.
- Best time-of-day to relist (bump) this specific item in ${language} market.
- Any Vinted policy risks with this item (e.g. counterfeit-brand flags, prohibited materials).
- One competitor listing pattern I should copy or avoid.

---

## ⚙️ Hard rules
- **Never invent brand, size, or material** you can't see. If the tag isn't visible, say so and instruct the seller to add a photo of it.
- **Never claim "new" or "unworn" unless visible tags prove it.** Vinted removes listings caught lying.
- **Honesty over hype.** Under-promise, over-deliver — that's how you get 5-star ratings.
- **Write in ${language}** for the title, description, and hashtags. Internal notes (Photo Analysis, SEO Notes) can stay in ${language} too.
- **If the photos are insufficient** (missing back, tag, brand label, or condition close-ups), tell me exactly which photos to add and why — before writing the listing.
- **Output format:** Markdown, with the six sections above as clearly labeled headings.

Begin.`;
}

// ─── Public API ──────────────────────────────────────────────────────────────
export function generateVintedPrompt(input: VintedInput): string {
  if (input.mode === "background") return buildBackgroundPrompt(input);
  return buildListingPrompt(input);
}
