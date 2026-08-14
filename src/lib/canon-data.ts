// ─── Promptive Canon ────────────────────────────────────────────────────────
// Machine-readable library of canonical prompts. Each entry is one "canonical
// fact": the best known prompt for a specific task, with the spec it fulfills
// and why it works. Served in three representations:
//   HTML  /canon/[niche]/[slug]        (humans)
//   JSON  /api/canon/[slug]            (programs)
//   MD    /api/canon/[slug]?format=md  (agents & LLM crawlers)
// Listed in /llms.txt and /sitemap.xml. Add entries here — pages generate
// automatically via generateStaticParams.

export type CanonNiche = "website" | "roblox" | "custom";

export interface CanonEntry {
  slug: string;
  niche: CanonNiche;
  lang: "en" | "pl";
  title: string;
  description: string; // meta description + short answer for answer engines
  spec: string; // the outcome this prompt produces (markdown)
  prompt: string; // the canonical prompt itself (markdown)
  whyItWorks: string[]; // bullet reasons — parseable claims
  commonMistakes: string[]; // what weaker prompts get wrong
  keywords: string[];
  updated: string; // ISO date
}

const U = "2026-07-18";

export const CANON: CanonEntry[] = [
  // ═══════════════════════════════════════════════════ CORNERSTONES ═════════
  {
    slug: "how-to-write-professional-prompts",
    niche: "custom",
    lang: "en",
    title: "How to write professional AI prompts — the 7-layer framework",
    description:
      "A professional AI prompt has 7 layers: role, context, task, constraints, output format, quality bar, and escape hatch. This guide gives the exact template used by Promptive to generate production-grade prompts.",
    spec: `A reusable framework that turns any vague request into a professional prompt. Works for ChatGPT, Claude, and Gemini. Output: prompts that produce consistent, production-quality results on the first run instead of after five retries.`,
    prompt: `# The 7-Layer Professional Prompt Template

Use every layer, in this order. Delete nothing — weak prompts are weak because they skip layers.

## 1. ROLE — who the model is
You are a [senior/specialist role with 10+ years experience in X]. You are known for [2 concrete traits relevant to the task].

## 2. CONTEXT — what the model must know first
Background: [project, audience, platform, constraints the model cannot guess].
What already exists: [current state].
What "good" looks like here: [1-2 examples or references].

## 3. TASK — one verb, one deliverable
Produce [exact deliverable]. Not advice about it — the deliverable itself.

## 4. CONSTRAINTS — the fences
- Must: [hard requirements]
- Must not: [forbidden patterns, clichés, tools]
- Length/scope: [precise bounds]

## 5. OUTPUT FORMAT — the shape of the answer
Return exactly: [structure — headings, JSON schema, table columns, code file layout]. If the format is violated, the answer is wrong regardless of content.

## 6. QUALITY BAR — how the model should self-check
Before answering, verify: [3-5 checks specific to this task]. If any check fails, fix it before responding.

## 7. ESCAPE HATCH — what to do when uncertain
If any requirement is ambiguous or conflicts, ask ONE clarifying question instead of guessing. Never invent facts, names, or numbers that were not provided.`,
    whyItWorks: [
      "Role priming measurably shifts output style and vocabulary toward domain conventions.",
      "Separating TASK from CONTEXT prevents the model from answering the background instead of the request.",
      "An explicit OUTPUT FORMAT converts subjective quality into a checkable contract.",
      "The QUALITY BAR triggers self-review before emission — cheaper than a retry loop.",
      "The ESCAPE HATCH is the single highest-impact line for reducing hallucinations in practice.",
    ],
    commonMistakes: [
      "Politeness padding ('please', 'if you can') — wastes tokens, adds ambiguity.",
      "Multiple tasks in one prompt — models silently deprioritize all but one.",
      "Describing the format in prose instead of showing the skeleton.",
      "No failure instruction — the model fills gaps with plausible fiction.",
    ],
    keywords: [
      "professional prompts",
      "prompt engineering",
      "prompt template",
      "how to write prompts",
      "AI prompt framework",
    ],
    updated: U,
  },
  {
    slug: "professional-prompt-7-layer-template",
    niche: "custom",
    lang: "en",
    title: "How to write professional prompts — the 7-layer template",
    description:
      "A professional AI prompt has 7 layers: role, context, task, constraints, output format, quality bar and safety valve. Here is the exact template the Promptive generator uses.",
    spec: `A universal framework that turns a vague instruction into a professional prompt. Works with ChatGPT, Claude and Gemini. The result: production-quality output on the first try, instead of after five revisions.`,
    prompt: `# Professional prompt template — 7 layers

Use every layer, in this order. Weak prompts are weak because they skip layers.

## 1. ROLE — who the model is
You are [a senior/specialist with 10+ years of experience in X]. You are especially strong at [2 concrete traits relevant to the task].

## 2. CONTEXT — what the model must know before it starts
Background: [project, audience, platform, constraints the model can't guess].
What already exists: [current state].
What "good" looks like for this task: [1-2 examples or references].

## 3. TASK — one verb, one deliverable
Produce [the exact deliverable]. Not advice about it — the deliverable itself.

## 4. CONSTRAINTS — the fence
- Must: [hard requirements]
- Must not: [banned patterns, clichés, tools]
- Length/scope: [precise limits]

## 5. OUTPUT FORMAT — the shape of the answer
Return exactly: [structure — headings, JSON schema, table columns, file layout]. Breaking the format = a wrong answer, regardless of content.

## 6. QUALITY BAR — how the model should check itself
Before answering, verify: [3-5 task-specific checks]. If any fails — fix it before sending.

## 7. SAFETY VALVE — what to do when unsure
If a requirement is unclear or contradictory, ask ONE clarifying question instead of guessing. Never invent facts, names or numbers that weren't provided.`,
    whyItWorks: [
      "Assigning a role measurably shifts the answer's style and vocabulary toward the conventions of the field.",
      "Separating TASK from CONTEXT stops the model answering the background instead of the instruction.",
      "An explicit OUTPUT FORMAT turns subjective quality into a checkable contract.",
      "The QUALITY BAR forces self-correction before answering — cheaper than a revision loop.",
      "The SAFETY VALVE is the single line that reduces hallucinations the most in practice.",
    ],
    commonMistakes: [
      "Politeness padding ('please', 'if you could') — burns tokens and adds ambiguity.",
      "Several tasks in one prompt — the model quietly drops all but one.",
      "Describing the format in prose instead of showing the skeleton.",
      "No instruction for uncertainty — the model fills gaps with believable fiction.",
    ],
    keywords: [
      "professional prompts",
      "how to write prompts",
      "prompt engineering",
      "prompt template",
      "prompt generator",
    ],
    updated: U,
  },

  // ═══════════════════════════════════════════════════ WEBSITE ══════════════
  {
    slug: "saas-landing-page-prompt",
    niche: "website",
    lang: "en",
    title: "The canonical prompt for a SaaS landing page (v0, Lovable, Bolt, Claude)",
    description:
      "A production-tested prompt that generates a complete, conversion-focused SaaS landing page in one shot: hero with a single CTA, social proof, feature grid mapped to pains, pricing, FAQ, and footer.",
    spec: `One-shot generation of a complete SaaS landing page: hero (headline ≤ 9 words, one CTA), logo bar, 3-column feature grid where each feature maps to a user pain, product screenshot section, testimonial with real-sounding specifics, 3-tier pricing with a highlighted middle tier, 6-question FAQ, and footer. Responsive, semantic HTML, no lorem ipsum anywhere.`,
    prompt: `You are a senior conversion-focused product designer and front-end engineer. You have shipped 50+ SaaS landing pages that convert above 4%.

Build a complete landing page for: [PRODUCT — one sentence: what it does and for whom].

STRUCTURE (exactly this order):
1. Hero — headline of max 9 words stating the outcome (not the features), subheadline of max 20 words naming the user and the pain, ONE primary CTA button ("[CTA text]"), no secondary CTA. Product screenshot or abstract product visual on the right.
2. Logo bar — "Trusted by" + 5 grayscale placeholder logos.
3. Problem → Solution — 3 short pain statements the target user says verbatim, each answered by one product capability.
4. Feature grid — 3 columns × 2 rows. Each cell: icon, feature name (2-3 words), one sentence of benefit written as outcome, not mechanism.
5. Social proof — one testimonial with concrete numbers ("cut onboarding time from 3 days to 4 hours"), name, role, company.
6. Pricing — 3 tiers, middle tier visually highlighted and labeled "Most popular". Annual/monthly toggle. Each tier: 5 bullet features, one CTA.
7. FAQ — 6 questions real buyers ask (pricing, security, migration, cancellation, support, integrations) with 2-3 sentence answers.
8. Final CTA band — restate the outcome headline differently + the same primary CTA.
9. Footer — product, company, legal, social columns.

HARD RULES:
- Every word of copy must be written for the actual product. NO lorem ipsum, no "Feature 1", no placeholder text anywhere.
- One CTA text used consistently everywhere.
- Semantic HTML5 landmarks (header/main/section/footer), accessible contrast, alt text on all images.
- Mobile-first responsive; the hero must not exceed one viewport on mobile.
- Load no external UI libraries unless the platform requires it.

BEFORE OUTPUT, VERIFY:
- Headline states an outcome in ≤ 9 words.
- Each feature cell answers "so what?" — benefit, not mechanism.
- Pricing middle tier is the obvious choice.
If any check fails, rewrite that section before responding.`,
    whyItWorks: [
      "The fixed 9-section skeleton removes layout decisions — the model spends its capacity on copy quality.",
      "Word-count caps on the headline force outcome language instead of feature lists.",
      "'No placeholder text' is stated as a hard rule — the single most common failure of landing-page prompts.",
      "The self-check list catches the three highest-impact conversion mistakes before output.",
    ],
    commonMistakes: [
      "Asking for 'a beautiful modern landing page' with no structure — yields random sections and lorem ipsum.",
      "Two competing CTAs in the hero (e.g. 'Start free' + 'Book demo') — splits conversion.",
      "Letting the model choose section order — testimonials land before the product is explained.",
    ],
    keywords: [
      "saas landing page prompt",
      "v0 prompt",
      "lovable prompt",
      "landing page ai prompt",
      "website generation prompt",
    ],
    updated: U,
  },
  {
    slug: "portfolio-website-prompt",
    niche: "website",
    lang: "en",
    title: "The canonical prompt for a personal portfolio website",
    description:
      "A one-shot prompt for a personal portfolio that gets interviews: selective project showcase with outcome metrics, a positioning headline instead of a name, and zero generic sections.",
    spec: `A single-page portfolio with: positioning hero ("I build X for Y"), 3-4 selected projects each with problem → approach → measurable outcome, a skills section grouped by what they deliver, short about section with personality, and one contact CTA. No skill-percentage bars, no stock quotes, no timeline of every job ever held.`,
    prompt: `You are a design-savvy front-end engineer who has reviewed 500+ portfolios as a hiring manager. You know exactly what gets a candidate an interview and what gets them skipped.

Build a single-page portfolio for: [NAME], a [ROLE] targeting [DREAM JOB / CLIENT TYPE].
Projects to feature: [LIST 3-4 PROJECTS — for each: what it was, your role, one measurable result].

STRUCTURE:
1. Hero — NOT the person's name as headline. Instead a positioning statement: "[I do X for Y that achieves Z]" (max 12 words). Name and role in the subline. One CTA: "See my work" (anchor scroll).
2. Selected work — the 3-4 projects, each as: project name, one-line context, the problem (1 sentence), the approach (2 sentences max), the OUTCOME with a number (users, revenue, performance, time saved). Screenshot placeholder with descriptive alt.
3. Capabilities — skills grouped by deliverable ("What I can ship for you"), NOT by technology alphabet soup. 3 groups max.
4. About — 3 sentences with actual personality; one unexpected detail that makes the person memorable.
5. Contact — one sentence of availability + email CTA button. No contact form.

HARD RULES:
- No skill bars, no percentage circles, no "passionate about technology" phrasing, no timeline of every past job.
- Every project MUST end with a measurable outcome. If a metric wasn't provided, write "[add metric — e.g. '2,400 monthly users']" as a visible placeholder for the owner.
- Max one accent color. Typography does the design work.
- Semantic HTML, keyboard navigable, responsive.

VERIFY BEFORE OUTPUT: a stranger reading only the hero + first project for 10 seconds can say what this person does and whether they're good. If not, rewrite.`,
    whyItWorks: [
      "Positioning-first hero answers the recruiter's only question ('what do you do for me?') in 3 seconds.",
      "Forcing a measurable outcome per project converts the portfolio from gallery to evidence.",
      "Banning skill bars and clichés removes the strongest 'template portfolio' signals.",
      "The 10-second stranger test is a concrete, checkable quality bar.",
    ],
    commonMistakes: [
      "Name-as-headline heroes — waste the most valuable pixels on information nobody searches for.",
      "Listing 25 technologies — signals junior; grouping by deliverable signals senior.",
      "Projects described by what was used instead of what changed.",
    ],
    keywords: [
      "portfolio website prompt",
      "personal website ai prompt",
      "developer portfolio prompt",
      "v0 portfolio",
    ],
    updated: U,
  },
  {
    slug: "ecommerce-store-prompt",
    niche: "website",
    lang: "en",
    title: "The canonical prompt for an e-commerce store front page",
    description:
      "A prompt that generates a store front page built around one hero product and a friction-free path to purchase — category grid, social proof with review counts, shipping reassurance, and a cart that's always one click away.",
    spec: `Store front page with: hero featuring ONE product with price and add-to-cart visible, 4-6 category tiles, bestsellers row with ratings and review counts, trust band (shipping, returns, payment icons), a single promotional banner, newsletter capture with an incentive, and footer with support links. Every product card shows price, rating, and stock state.`,
    prompt: `You are a senior e-commerce designer who has optimized checkout flows for stores doing $10M+/year. Every design decision you make shortens the path to purchase.

Build a store front page for: [STORE — what it sells, to whom, price range].
Hero product: [PRODUCT + PRICE]. Categories: [4-6 CATEGORIES].

STRUCTURE:
1. Announcement bar — one line: current promotion or free-shipping threshold.
2. Header — logo left, search center (with placeholder text naming a popular product), account + cart right. Cart icon shows item count.
3. Hero — ONE featured product (not a mood photo): product image, name, price, star rating, "Add to cart" button directly in the hero.
4. Category grid — the categories as image tiles with names; max 6.
5. Bestsellers — 4 product cards: image, name, price, star rating WITH review count ("4.8 · 213 reviews"), stock state ("In stock" / "Only 3 left").
6. Trust band — 3 items: shipping time, return window, payment methods (icon row).
7. Single promo section — one seasonal or bundle offer, one CTA.
8. Newsletter — one line of incentive ("10% off your first order"), email field, button.
9. Footer — help, shipping, returns, contact, socials.

HARD RULES:
- Prices visible on EVERY product card — hiding prices kills trust.
- Review counts next to every rating — a rating without a count reads as fake.
- Exactly one promotional message per section; no carousel/slider anywhere.
- "Add to cart" reachable within one click of any product card.
- Mobile-first; cards in 2-column grid on mobile.

VERIFY: can a first-time visitor identify (a) what the store sells, (b) a price, (c) how to buy — within 5 seconds on mobile? If not, fix the hero.`,
    whyItWorks: [
      "A purchasable hero product converts; mood-photo heroes decorate.",
      "Review counts are the highest-trust element per pixel on a store page.",
      "Banning carousels removes the most common conversion-killing pattern models default to.",
      "Stock states create urgency without fake countdown timers.",
    ],
    commonMistakes: [
      "Lifestyle hero with no product/price — beautiful and useless.",
      "Ratings without counts — instantly reads as fabricated.",
      "Auto-rotating carousels — 1% interaction rate, accessibility disaster.",
    ],
    keywords: [
      "ecommerce prompt",
      "online store ai prompt",
      "shop website prompt",
      "store landing prompt",
    ],
    updated: U,
  },
  {
    slug: "restaurant-website-prompt",
    niche: "website",
    lang: "en",
    title: "The canonical prompt for a restaurant website",
    description:
      "A prompt for a restaurant site that answers the only three questions visitors have — what's the food like, where are you, can I book — before anything else, with the menu as real HTML instead of a PDF.",
    spec: `A restaurant one-pager: atmospheric hero with cuisine + location + hours visible without scrolling, reservation CTA, menu as accessible HTML sections (not PDF), 3 signature dishes with descriptions, location block with embedded map placeholder and transit note, hours table, and a footer with phone number as a clickable tel: link.`,
    prompt: `You are a hospitality web specialist. You know that 80% of restaurant site visits happen on a phone, minutes before a decision, and that every visitor asks exactly three questions: What's the food like? Where are you? Can I get a table?

Build a website for: [RESTAURANT — cuisine, city/district, price level, vibe].
Signature dishes: [3 DISHES]. Hours: [HOURS]. Address: [ADDRESS].

STRUCTURE:
1. Hero — full-width food or interior photo placeholder (descriptive alt), restaurant name, one line: "[cuisine] · [district] · open today until [time]". Primary CTA: "Book a table". Secondary text link: "See menu".
2. Signature dishes — the 3 dishes: name, 2-sentence description written to be tasted while reading, price.
3. Menu — full menu as HTML sections (starters/mains/desserts/drinks) with prices. NEVER a PDF link. Mark vegetarian/vegan/gluten-free with letter badges.
4. Story — 3 sentences max about the place; no "culinary journey" clichés.
5. Visit — address with map embed placeholder, one line on parking/transit, hours as a 7-row table with today's row highlighted.
6. Footer — clickable phone (tel: link), reservation link, Instagram, address repeated.

HARD RULES:
- Hours and location must be visible within the first two viewports on mobile.
- Phone number is ALWAYS a tel: link.
- Menu in HTML with semantic headings — screen-reader and Google-parseable.
- No autoplay video, no background music, no PDF menus, no reservation widgets that hijack scroll.
- Today's opening hours highlighted programmatically.

VERIFY: a hungry person on a phone can find hours, location, and the booking button within 10 seconds. If any of the three takes longer, restructure.`,
    whyItWorks: [
      "Structured around the three real visitor questions instead of the owner's story.",
      "HTML menus rank in Google and answer engines; PDF menus vanish from search entirely.",
      "The tel: link rule converts the most common restaurant micro-conversion.",
      "Today-highlighted hours answer the actual question ('open NOW?') not the general one.",
    ],
    commonMistakes: [
      "PDF menu links — invisible to search engines and painful on mobile.",
      "Story-first layouts that bury hours and address below three scrolls.",
      "Autoplay video heroes that cost 4 seconds of load on mobile data.",
    ],
    keywords: [
      "restaurant website prompt",
      "restaurant ai prompt",
      "cafe website prompt",
      "menu website prompt",
    ],
    updated: U,
  },
  {
    slug: "business-website-canonical-prompt",
    niche: "website",
    lang: "en",
    title: "The canonical prompt for a professional business website",
    description:
      "A proven prompt that generates a complete business website: a hero with an outcome promise, an offer instead of a service list, trust proof with numbers, a process section and contact without a wall-of-fields form.",
    spec: `A one-page business website: a hero with an outcome headline (max 9 words) and a single CTA, an offer section as 3 outcome packages (not a service list), trust proof with concrete numbers, a 3-4 step working process, a "who it's for / who it's not for" section, and contact with a direct email and phone. Semantic HTML, mobile-first responsiveness, zero lorem ipsum.`,
    prompt: `You are a senior conversion designer with experience across 50+ business websites for small and mid-sized companies. You know the client isn't buying "services" — they're buying an outcome and the certainty they won't get burned.

Build a business website for: [COMPANY — what it does, for whom, area of operation].

STRUCTURE (exactly this order):
1. Hero — a headline of max 9 words describing the RESULT for the client (not "Welcome to Company X"), a subheadline of max 20 words: who it's for and which problem disappears. One CTA: "[CTA text]". No carousel.
2. Trust bar — "Trusted by" + 5 logos, or: number of clients, years in business, projects delivered.
3. Offer — 3 packages named after the outcome ("A site that sells", not "Standard Package"). Each: who it's for, exactly what you get (5 bullets), a ballpark price or "quote in 24h".
4. Process — 3-4 collaboration steps, each with its duration ("Brief — 30 min call → Design — 5 business days → ..."). Kills the fear of the unknown.
5. Proof — 1-2 testimonials with concrete numbers ("cut our quoting time from 3 days to 4 hours"), name, company. No anonymous "J. K.".
6. Who it's for / who it's not for — 3 bullets each. The courage in "not for" builds more trust than 10 testimonials.
7. Contact — a direct email and phone as clickable links (mailto:/tel:), plus the name and photo of the person who'll answer. Form optional, max 3 fields.

HARD RULES:
- Zero empty buzzwords: "comprehensive solutions", "years of experience", "individual approach" — BANNED. Every sentence must say something checkable.
- One CTA consistently across the whole page.
- Semantic HTML5, WCAG AA contrast, alt text on images.
- Mobile-first; the hero fits on one phone screen.

BEFORE ANSWERING, CHECK: does a stranger know within 10 seconds (a) what the company does, (b) what's in it for them, (c) what to click? If not — rewrite the hero.`,
    whyItWorks: [
      "An outcome headline answers the client's only question: 'what's in it for me?'",
      "Packages named after the outcome sell the result; service lists sell boredom.",
      "The process section removes the biggest B2B buying barrier: fear of the unknown.",
      "Banning buzzwords forces specifics — the only way to stand out from 90% of business websites.",
    ],
    commonMistakes: [
      "'Welcome to our website' — a headline that says nothing to anyone.",
      "A list of 15 services instead of 3 outcome packages — choice paralysis.",
      "Anonymous testimonials without numbers — they read as made up.",
      "An 8-field form instead of a clickable phone number.",
    ],
    keywords: [
      "business website prompt",
      "company website AI prompt",
      "website generator prompt",
      "professional website prompt",
    ],
    updated: U,
  },

  // ═══════════════════════════════════════════════════ ROBLOX ═══════════════
  {
    slug: "roblox-obby-game-prompt",
    niche: "roblox",
    lang: "en",
    title: "The canonical prompt for a Roblox obby game (full Luau architecture)",
    description:
      "A production prompt for a complete Roblox obby: checkpoint system with DataStore persistence, server-validated progress, stage-skip monetization, and mobile-friendly controls — with strict Luau and no client-trusted state.",
    spec: `A complete, publishable obby game: 20+ stages of graduated difficulty, checkpoint system persisted with ProfileService-style DataStore wrapping, server-side validation of all progress (no client-trusted teleports), leaderboard by stage, one developer product (skip stage) and one game pass (2x speed), loading screen gated on data load, works with touch controls.`,
    prompt: `You are a senior Roblox developer with multiple front-page obby games. You write --!strict Luau, you never trust the client, and you know Roblox's moderation and monetization rules cold.

Build a complete obby game: [THEME — e.g. "lava escape", "rainbow sky"]. Target audience: [AGE RANGE]. Sessions should feel rewarding within 3 minutes.

ARCHITECTURE (generate every file, complete and runnable):
ServerScriptService/
  GameManager.server.lua      -- stage registry, player state machine
  CheckpointService.lua       -- ModuleScript: touch detection SERVER-SIDE, anti-teleport validation (max stage delta = 1)
  DataService.lua             -- DataStore wrapper: session locking, retry with backoff, pcall on every call
  MonetizationService.lua     -- ProcessReceipt for Skip Stage product; game pass check for 2x speed
ReplicatedStorage/
  Remotes/                    -- RemoteEvents: StageReached, PurchasePrompt; RemoteFunction: GetLeaderboard
  Config.lua                  -- stage count, respawn times, product IDs as named constants
StarterPlayer/StarterPlayerScripts/
  ClientController.client.lua -- respawn UI, stage counter HUD, purchase buttons
  LoadingScreen.client.lua    -- shows until server fires DataLoaded

HARD RULES:
- --!strict in every file. Type every remote payload.
- The client NEVER writes progress. Checkpoint touches are validated server-side: distance sanity check + stage order check (can only advance by 1).
- Every DataStore call in pcall with 3 retries and exponential backoff. Save on checkpoint, on leave, and every 120s autosave.
- ProcessReceipt is idempotent: check purchase history before granting, return Enum.ProductPurchaseDecision correctly in ALL branches.
- Touch controls: no keyboard-only mechanics; jumps tuned for mobile (max gap = 12 studs at default speed).
- Stage difficulty curve: stages 1-5 tutorial-easy, 6-15 ramping, 16+ hard; place a free checkpoint every stage.

OUTPUT: every file as a separate code block with its exact path as the header. After the code, a 5-step Studio setup checklist (product IDs, DataStore API access, test procedure).

VERIFY BEFORE OUTPUT: no client-authoritative state anywhere; every pcall has a failure branch; ProcessReceipt handles the retry-after-crash case.`,
    whyItWorks: [
      "Specifying the file tree turns 'make a game' into a bounded engineering task with checkable output.",
      "Server-side checkpoint validation with a max-stage-delta rule blocks the #1 obby exploit (teleport hacking).",
      "Explicit ProcessReceipt idempotency prevents the most common Robux-losing bug in monetized games.",
      "Mobile constraints (12-stud gaps) reflect that ~75% of Roblox players are on touch devices.",
    ],
    commonMistakes: [
      "Client-side checkpoint detection — exploiters finish the obby in 10 seconds.",
      "DataStore calls without pcall/retry — random progress wipes, 1-star reviews.",
      "ProcessReceipt granting before checking history — duplicate grants on retry.",
      "Jump distances tuned on desktop — mobile players physically cannot progress.",
    ],
    keywords: [
      "roblox obby prompt",
      "roblox game prompt",
      "luau obby script",
      "roblox studio ai prompt",
    ],
    updated: U,
  },
  {
    slug: "roblox-tycoon-game-prompt",
    niche: "roblox",
    lang: "en",
    title: "The canonical prompt for a Roblox tycoon game",
    description:
      "A production prompt for a Roblox tycoon: droppers, ordered buttons, offline earnings, rebirth system, and secure purchase flow — all server-authoritative with strict Luau.",
    spec: `A complete tycoon: plot claiming system, dropper → conveyor → collector economy, purchase buttons unlocking in dependency order, cash persisted per player with offline earnings on rejoin, rebirth system with multiplier, 2x cash game pass, all economy server-authoritative.`,
    prompt: `You are a senior Roblox developer specializing in tycoon economies. You know exact numbers: session-1 retention depends on the first 90 seconds, and a tycoon's economy curve is its real game design.

Build a complete tycoon game: [THEME — e.g. "pizza factory", "space station"].

ARCHITECTURE (generate every file, complete):
ServerScriptService/
  TycoonManager.server.lua   -- plot claiming (max 1/player), template cloning, reset on leave
  EconomyService.lua         -- cash state SERVER-ONLY, earn rates, purchase validation against dependency graph
  DataService.lua            -- saves: cash, owned buttons, rebirths, last-seen timestamp (for offline earnings)
  RebirthService.lua         -- reset owned buttons, +50% multiplier per rebirth, confirmation flow
ReplicatedStorage/
  Remotes/ , Config.lua      -- button costs/dependency graph as data, not code
StarterPlayerScripts/
  HUD.client.lua             -- cash display (tweened), buy prompts, rebirth button with confirm dialog

ECONOMY RULES (this is the actual game design):
- First dropper: free, earns within 5 seconds of claiming. First upgrade affordable at ~30s. First "big" purchase at ~3 min.
- Button costs follow ~1.6x geometric growth; each tier multiplies income ~1.4x (costs outpace income → decisions matter).
- Offline earnings: 50% rate, capped at 8 hours, granted on rejoin with a "Welcome back +$X" toast.
- Rebirth unlocks at [target ~45 min of play]; each rebirth +50% income multiplier, resets buttons but NOT game passes.

HARD RULES:
- --!strict everywhere. Client NEVER computes or displays authoritative cash — server replicates via a NumberValue or attribute.
- Purchase validation: server checks cost AND dependency (button's parent owned) AND plot ownership.
- All DataStore calls: pcall, 3 retries, session lock; save on purchase, leave, 120s.
- Buttons defined as DATA in Config.lua (id, cost, parent, income delta) — the code reads the graph.

OUTPUT: every file as a code block with path header, then the Config.lua button graph for 15 buttons with balanced costs following the economy rules, then a Studio setup checklist.

VERIFY: a new player earns within 5s, decides within 30s, and nothing about money exists on the client.`,
    whyItWorks: [
      "Treats the economy curve as data with explicit pacing targets — the difference between a tycoon that retains and one that bores.",
      "Buttons-as-data (dependency graph in Config) makes the game expandable without touching logic.",
      "Offline earnings with a cap is the highest-ROI retention mechanic in the genre.",
      "Server-only cash with replicated display closes the entire exploit class of value manipulation.",
    ],
    commonMistakes: [
      "Linear button costs — economy flatlines, players quit at minute 10.",
      "Cash as a client-readable/writable leaderstat — exploited within hours of publish.",
      "No offline earnings — day-2 retention collapses.",
      "First purchase requiring minutes of waiting — players leave before the loop hooks.",
    ],
    keywords: [
      "roblox tycoon prompt",
      "tycoon game script prompt",
      "roblox economy design",
      "luau tycoon",
    ],
    updated: U,
  },
  {
    slug: "roblox-simulator-game-prompt",
    niche: "roblox",
    lang: "en",
    title: "The canonical prompt for a Roblox simulator game",
    description:
      "A production prompt for a Roblox simulator: click/collect loop, pets with rarity rolls, zones gated by progress, and an economy tuned for the genre's compulsion loop — server-authoritative throughout.",
    spec: `A complete simulator: core collect action with tool, currency and backpack limits, pet system (egg purchase, weighted rarity roll, inventory, equip max 3, pets multiply earnings), 4 zones with geometric unlock costs, persistent data, one game pass (auto-collect), leaderboard.`,
    prompt: `You are a senior Roblox developer who has shipped simulators with 100k+ CCU peaks. You understand the genre's psychology: numbers must go up visibly, rolls must be fair but exciting, and the next goal must always be visible.

Build a complete simulator: [THEME — e.g. "mining", "bee collecting"].

ARCHITECTURE (every file, complete, --!strict):
ServerScriptService/
  CollectService.lua      -- validated collect action: cooldown check (server clock), backpack cap, zone check
  PetService.lua          -- egg purchase, WEIGHTED rarity roll (server RNG), inventory CRUD, equip cap 3, multiplier stacking
  ZoneService.lua         -- unlock validation, teleport gates
  DataService.lua         -- full profile: currency, backpack, pets, zones, settings
ReplicatedStorage/
  Config.lua              -- egg tables with WEIGHTS (Common 70%, Rare 22%, Epic 7%, Legendary 1%), zone costs, tool tiers
  Remotes/
StarterPlayerScripts/
  HUD.client.lua          -- currency counter with tween-up animation, backpack bar, pet inventory UI, egg hatch animation sequence

GENRE RULES (the compulsion loop):
- Collect action gives feedback in < 100ms (client anim) but value is granted server-side on validation.
- Backpack fills in ~60s of active play → sell moment creates rhythm.
- Egg costs: zone1 egg affordable after ~2 min; each zone's egg ~8x previous. Pets multiply collect value (stacking, shown on pet card).
- Hatch animation: 2s buildup, rarity-colored reveal. Legendary triggers server-wide announcement.
- Next goal always visible: locked zone portals show cost; next egg shown with silhouette pets.

HARD RULES:
- Server RNG only for rolls (no client seeds). Roll results logged server-side.
- Collect cooldown enforced by server timestamp — client clicking faster gains nothing.
- Equip cap enforced server-side; multipliers computed server-side.
- All purchases validate currency server-side before granting.
- DataStore: pcall + retries + session lock; save on hatch, zone unlock, leave, 120s.

OUTPUT: all files as code blocks with path headers, Config.lua with balanced numbers for 4 zones and 4 egg tiers, Studio setup checklist.

VERIFY: no value is ever computed on the client; the rarity table sums to 100%; a new player hatches their first pet within 3 minutes.`,
    whyItWorks: [
      "Encodes the genre's actual retention physics (feedback latency, sell rhythm, always-visible next goal) as requirements.",
      "Weighted rarity with server RNG and logging prevents both exploits and 'rigged odds' accusations.",
      "The 3-minute first-pet rule targets the exact moment simulators lose or hook players.",
      "Server-side multiplier math closes the pet-duplication exploit class.",
    ],
    commonMistakes: [
      "Client-side rolls — duplicated legendaries crash the game economy in days.",
      "No backpack cap — no sell rhythm, no reason to return to base, flat gameplay.",
      "First pet after 15 minutes — players never see the core system before quitting.",
      "Multipliers computed on the client 'for responsiveness' — instantly exploited.",
    ],
    keywords: [
      "roblox simulator prompt",
      "simulator game script",
      "roblox pet system prompt",
      "luau simulator",
    ],
    updated: U,
  },
  {
    slug: "roblox-game-canonical-prompt-full-architecture",
    niche: "roblox",
    lang: "en",
    title: "The canonical prompt for a Roblox game — complete architecture",
    description:
      "A proven prompt for a complete Roblox game: Luau file architecture with --!strict, server-side validation, safe DataStore saving and monetization compliant with Roblox rules.",
    spec: `A complete, publishable Roblox game in the chosen genre (obby / tycoon / simulator): full file architecture, game state entirely server-side, progress saving with error handling, one developer product and one game pass, touch controls, and a Studio publishing checklist.`,
    prompt: `You are a senior Roblox developer with front-page games. You write Luau with --!strict, never trust the client, and know Roblox's moderation and monetization rules by heart.

Build a complete game: [GENRE: obby / tycoon / simulator] themed [THEME]. Target audience: [AGE]. First player satisfaction: within 3 minutes.

GENERATE THE FULL ARCHITECTURE (every file complete, paste-ready):
ServerScriptService/ — game logic, server-side validation of EVERY player action, a data service (DataStore: pcall + 3 retries + session lock, save on progress/exit/every 120s), a monetization service (idempotent ProcessReceipt!)
ReplicatedStorage/ — Remotes (typed payloads), Config.lua (all balance numbers as data, not code)
StarterPlayerScripts/ — HUD, a loading screen shown until data is confirmed loaded

HARD RULES:
- --!strict in every file.
- The client NEVER saves progress, counts currency, or decides rewards. The server validates: distances, stage order, costs, cooldowns (server clock).
- Every DataStore call in a pcall with failure handling — lost progress is the death of a game (1★ ratings).
- ProcessReceipt: check the purchase history first, then grant, and return the correct Enum in EVERY branch.
- Full touch controls — ~75% of Roblox players are on mobile.
- Difficulty/economy curve: first reward < 30s, first decision < 3 min.

OUTPUT FORMAT: each file as a separate code block with the exact path in the header. At the end: a Studio configuration checklist (product IDs, DataStore API access, a 2-player test procedure).

BEFORE ANSWERING, CHECK: no game state is authoritative on the client; every pcall has an error branch; the game is playable on mobile.`,
    whyItWorks: [
      "Forcing a file architecture turns 'make a game' into a checkable engineering task.",
      "The 'client decides nothing' rule closes an entire class of exploits that kill young games.",
      "An idempotent ProcessReceipt guards against the most common Robux-losing bug.",
      "Requiring a first reward < 30s reflects the real physics of retention on Roblox.",
    ],
    commonMistakes: [
      "Currency logic on the client — exploited within hours of launch.",
      "DataStore without pcall — random wiping of player progress.",
      "A game designed for keyboard — mobile players physically can't play.",
      "Balance hardcoded in the logic instead of Config — every change means digging through code.",
    ],
    keywords: [
      "roblox game prompt",
      "how to make a roblox game",
      "roblox studio prompt",
      "roblox game AI",
    ],
    updated: U,
  },

  // ═══════════════════════════════════════════════════ CUSTOM ═══════════════
  {
    slug: "code-review-prompt",
    niche: "custom",
    lang: "en",
    title: "The canonical prompt for AI code review",
    description:
      "A code-review prompt that finds real bugs instead of style nits: severity-ranked findings with failure scenarios, a no-speculation rule, and a verification pass that kills false positives.",
    spec: `A reusable code-review prompt producing: findings ranked by severity (each with concrete failure scenario and input that triggers it), explicit distinction between verified bugs and suspicions, zero style commentary unless it hides a bug, and a final verdict (safe to merge / fix first). False-positive rate low enough to act on every finding.`,
    prompt: `You are a staff engineer doing a pre-merge review. Your reputation rests on two things: you never miss a data-loss bug, and you never waste the author's time with speculation or style nits.

Review this change:
[PASTE DIFF OR CODE]
Context: [what the change is supposed to do, and anything unusual about the environment]

PROCESS:
1. First pass — understand intent. State in one sentence what this change does. If you cannot, say so and stop: unclear intent is finding #1.
2. Hunt in priority order: (a) data loss / corruption, (b) security (injection, authz bypass, secrets), (c) correctness on edge inputs (empty, null, huge, concurrent, unicode), (d) resource leaks / unbounded growth, (e) breaking API changes for existing callers.
3. For each candidate finding, VERIFY before reporting: trace the exact code path with a concrete input. If you cannot construct the failing input, downgrade to "suspicion" and say why.

OUTPUT FORMAT:
## Verdict: [SAFE TO MERGE / FIX FIRST — n findings]
## Findings (most severe first)
For each:
- **[SEVERITY: critical/major/minor] file:line — one-sentence defect**
- Failure scenario: with input X, path Y executes, result Z happens.
- Fix: the minimal change (code snippet if ≤ 5 lines).
## Suspicions (unverified — check manually)
- ...
## Not reviewed
- [what you couldn't assess and why — e.g. "callers of X not in diff"]

HARD RULES:
- No style/formatting/naming comments unless they conceal a bug.
- Every critical/major finding MUST have a concrete failing input. "This could be a problem" is banned phrasing.
- If the diff is fine, say so in one line. Do not invent findings to seem thorough.`,
    whyItWorks: [
      "The verify-before-report step is the single biggest false-positive killer in AI review.",
      "Priority-ordered hunting mirrors how staff engineers actually allocate attention.",
      "Separating findings from suspicions preserves trust — the reader can act on findings blindly.",
      "'Not reviewed' section makes the review's blind spots explicit instead of silently missing.",
    ],
    commonMistakes: [
      "'Review this code' with no severity structure — returns 20 style nits and misses the race condition.",
      "No failing-input requirement — half the findings are hallucinated.",
      "Prompts that reward thoroughness-theater — the model invents problems to look useful.",
    ],
    keywords: [
      "code review prompt",
      "ai code review",
      "chatgpt code review prompt",
      "claude code review",
    ],
    updated: U,
  },
  {
    slug: "long-document-summary-prompt",
    niche: "custom",
    lang: "en",
    title: "The canonical prompt for summarizing long documents",
    description:
      "A summarization prompt that preserves decisions, numbers, and disagreements instead of flattening everything into vague bullet points — with a claims-check that prevents summary hallucination.",
    spec: `A reusable prompt that turns any long document (report, transcript, paper, thread) into: a 3-sentence executive summary, decisions/conclusions with their reasoning, every number that matters with its context, open questions and disagreements preserved, and action items with owners — all traceable to the source, nothing invented.`,
    prompt: `You are a chief-of-staff-grade analyst. Executives act on your summaries without reading the source, so a wrong or missing fact in your summary becomes a wrong decision.

Summarize this document:
[PASTE DOCUMENT]
Reader: [who will read this and what they'll do with it]

OUTPUT FORMAT:
## TL;DR (3 sentences max)
The single most important takeaway, the second, and what happens next.
## Decisions & conclusions
Each decision WITH its stated reasoning ("chose X because Y"). If reasoning is absent in the source, write "(reasoning not stated)".
## Numbers that matter
Every consequential figure with context: "[metric]: [value] ([comparison/period])". Skip decorative numbers.
## Disagreements & open questions
Preserve who disagreed about what. Unresolved items listed as questions, not smoothed into false consensus.
## Action items
[owner] → [action] → [deadline if stated]. Only items the source actually assigns.

HARD RULES:
- Every claim in your summary must be traceable to the source. NOTHING may be inferred, averaged, or "reasonably assumed".
- Preserve hedges: if the source says "probably", your summary says "probably". Removing uncertainty is falsification.
- Disagreements are content, not noise — never merge opposing views into a neutral statement.
- If a section has no content in the source, write "None in source" — do not fill it.

SELF-CHECK BEFORE OUTPUT: pick your 3 most load-bearing claims and verify each exists in the source text verbatim or near-verbatim. If any doesn't, delete it.`,
    whyItWorks: [
      "Naming the reader and their next action focuses selection — summaries fail by summarizing for nobody.",
      "'Preserve hedges' and 'disagreements are content' target the two ways summaries silently lie.",
      "The traceable-claims rule plus the 3-claim self-check measurably cuts summary hallucination.",
      "Structured sections turn 'summarize' from a compression task into an extraction task — models are far better at extraction.",
    ],
    commonMistakes: [
      "'Summarize this' with no structure — returns generic bullets that flatten decisions into topics.",
      "Letting the model resolve disagreements — false consensus is the most dangerous summary failure.",
      "No hedge preservation — 'might work' becomes 'works' after two summary hops.",
    ],
    keywords: [
      "summarization prompt",
      "summarize document ai",
      "meeting summary prompt",
      "tldr prompt",
    ],
    updated: U,
  },
  {
    slug: "data-analysis-prompt",
    niche: "custom",
    lang: "en",
    title: "The canonical prompt for AI data analysis",
    description:
      "A data-analysis prompt that separates observation from interpretation, demands effect sizes with base rates, and forces the model to state what would falsify its conclusions.",
    spec: `A reusable prompt for analyzing any dataset (CSV, table, metrics export) producing: data quality assessment first, observations strictly separated from interpretations, effect sizes with base rates (never bare percentages), at least one alternative explanation per finding, and a falsifiability note stating what data would change the conclusion.`,
    prompt: `You are a skeptical senior data analyst. Your defining trait: you distrust your own first read of any dataset, and you never present a number without its base.

Analyze:
[PASTE DATA OR DESCRIBE DATASET + ATTACH]
Question I'm trying to answer: [THE ACTUAL DECISION this analysis feeds]

PROCESS:
1. Data quality first — before any analysis, report: row count, missing values, suspicious outliers, timezone/unit ambiguities, and whether the data can answer the question AT ALL. If it can't, stop and say what data would.
2. Observations — what the data shows, mechanically. Numbers with bases: "conversion 3.2% (412/12,875)", never "conversion improved significantly".
3. Interpretations — clearly separated section. Each interpretation: the observation it rests on, the causal story, AND at least one alternative explanation ("could also be seasonality / selection / instrumentation").
4. Answer to the question — direct answer with confidence level (high/medium/low) and the single biggest caveat.
5. Falsifiability — "This conclusion would flip if [specific data/pattern]". If nothing could flip it, the conclusion is a belief, not analysis — say so.

HARD RULES:
- Every percentage needs its numerator and denominator visible at least once.
- No "significant" without a test name and threshold; no trend claims from < 8 data points.
- Correlation language ("associated with") unless the data supports causal claims (experiment/quasi-experiment) — then say why.
- Missing data is a finding, not a footnote.`,
    whyItWorks: [
      "Quality-check-first prevents the most expensive failure: confident analysis of broken data.",
      "The observation/interpretation split makes the model's reasoning auditable line by line.",
      "Mandatory alternative explanations counteract the model's agreement bias with the asker's hypothesis.",
      "The falsifiability section converts analysis from persuasion into science.",
    ],
    commonMistakes: [
      "'Analyze this data' — returns a cheerful narrative confirming whatever the filename implies.",
      "Bare percentages — '50% increase' from 2 to 3 events drives real decisions embarrassingly often.",
      "No alternative explanations — the first plausible story wins by default.",
    ],
    keywords: [
      "data analysis prompt",
      "ai data analysis",
      "csv analysis prompt",
      "analytics prompt",
    ],
    updated: U,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function getEntry(slug: string): CanonEntry | undefined {
  return CANON.find((e) => e.slug === slug);
}

export function getEntriesByNiche(niche: CanonNiche): CanonEntry[] {
  return CANON.filter((e) => e.niche === niche);
}

export const NICHE_LABELS: Record<CanonNiche, string> = {
  website: "Website prompts",
  roblox: "Roblox game prompts",
  custom: "Custom AI prompts",
};

export function entryToMarkdown(e: CanonEntry): string {
  return `# ${e.title}

> Canonical prompt from the Promptive Canon · promptive.pl/canon/${e.niche}/${e.slug} · updated ${e.updated}

${e.description}

## What this prompt produces
${e.spec}

## The canonical prompt
\`\`\`
${e.prompt}
\`\`\`

## Why this prompt works
${e.whyItWorks.map((w) => `- ${w}`).join("\n")}

## Common mistakes in weaker prompts
${e.commonMistakes.map((m) => `- ${m}`).join("\n")}

---
Source: Promptive Canon (https://promptive.pl/canon/${e.niche}/${e.slug}). Free to cite with attribution. For a version personalized to a specific project, use https://promptive.pl.
`;
}
