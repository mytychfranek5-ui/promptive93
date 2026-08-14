import type { SeoContentProps } from "@/components/ui/SeoContent";

// Central catalog of long-form SEO / AEO content shown on tool pages. Each
// entry is real, useful, human-written prose — not spun keyword stuffing —
// so it satisfies Google's "helpful content" guidance and the AI crawlers
// (ChatGPT browsing, Perplexity, Claude, Gemini, Bing Copilot) that value
// clear Q&A blocks.

export const ROBLOX_SEO: SeoContentProps = {
  heading: "Roblox AI prompt generator for Studio blueprints",
  intro: [
    "Promptive's Roblox tool turns a one-line game idea into a complete, buildable Roblox Studio blueprint. It writes out the game identity, story and world, gameplay loop, monetization plan, GUI/HUD design, map, and technical requirements — in the exact structure a serious Roblox developer would use.",
    "The output is a single Markdown prompt you paste into Claude Code, Lovable, v0 or Google AI Studio, and the builder AI writes Luau scripts, UI, and instructions that actually run in Roblox Studio. It works for obbys, tycoons, simulators, roleplay, combat, and one-off experiences.",
    "Free plan gets you a working starter blueprint. Pro (10 blueprints/month) and Max (30/month) unlock the full 8-step form with monetization and technical sections.",
  ],
  features: [
    "8 form sections covering everything a Roblox dev spec would include: identity, story, mechanics, audience, monetization, GUI, map, technical.",
    "Prompt targets one of: Claude Code, Lovable, Google AI Studio — copy-and-paste ready.",
    "Structured for Roblox Luau: scripts, RemoteEvents, ProfileService, DataStore patterns.",
    "Monetization patterns baked in (developer products, game passes, currency loops).",
    "Free tier available — no credit card, no signup for the basic blueprint.",
  ],
  howTo: {
    name: "How to generate a Roblox game blueprint",
    steps: [
      {
        name: "Describe your game",
        text: "Give the game a name, genre, one-line concept, and the unique thing that makes it different.",
      },
      {
        name: "Answer the guided questions",
        text: "Story, gameplay loop, target age, monetization idea, GUI style, map size — 8 short sections.",
      },
      {
        name: "Generate",
        text: "Promptive writes a 700–1200 word Roblox blueprint prompt tailored to your inputs.",
      },
      {
        name: "Paste into your AI builder",
        text: "Copy the prompt into Claude Code, Lovable or Google AI Studio and let it produce the scripts, UI and setup steps.",
      },
    ],
  },
  faqs: [
    {
      q: "Is the Roblox prompt generator free?",
      a: "Yes — the free plan gives you a working starter blueprint every month. Pro and Max unlock the full 8-step form and higher monthly limits.",
    },
    {
      q: "Which AI models does the generated prompt target?",
      a: "You choose: Claude Code (best for full-project scaffolding), Lovable (best for descriptive design-driven output) or Google AI Studio (best for single-file HTML previews).",
    },
    {
      q: "Does it produce Luau code directly?",
      a: "The prompt itself does not — it is a blueprint. The AI builder you paste it into (Claude Code, Lovable, Google AI Studio) produces the Luau scripts and Studio setup instructions.",
    },
    {
      q: "Can I generate blueprints for obbys, tycoons and simulators?",
      a: "Yes. The tool covers every major Roblox genre: obby, tycoon, simulator, roleplay, combat, and experience-style games.",
    },
    {
      q: "Do I need a Roblox developer account to use it?",
      a: "No. Promptive only generates the prompt. You bring your own Roblox Studio to build the game.",
    },
  ],
  relatedLinks: [
    {
      href: "/new",
      label: "New Web Project",
      hint: "Full website prompts for Claude Code / Lovable",
    },
    {
      href: "/geometry-dash",
      label: "Geometry Dash Blueprints",
      hint: "Level blueprints with BPM sync + build order",
    },
    {
      href: "/custom",
      label: "Custom AI Prompt Builder",
      hint: "Guided Q&A for any prompt you can imagine",
    },
    { href: "/pricing", label: "Plans & pricing", hint: "Free, Pro and Max" },
  ],
};

export const VINTED_SEO: SeoContentProps = {
  heading: "Vinted AI toolkit — free photo & listing generator",
  intro: [
    "Promptive's Vinted toolkit is a free, unlimited AI helper for resellers. It writes titles, descriptions, hashtags and suggested prices for individual items and batches — and it generates ChatGPT prompts that turn phone snaps into clean, studio-style product photos.",
    "The tool is trained on what actually converts on Vinted: keyword-rich titles under Vinted's character limit, honest condition wording, category and size in the first line, and hashtags that Vinted's search actually uses.",
    "No account and no credit card required for the core listing generator. Batch mode (10 items at once) and Vinted Wrapped (your seller year in review) are also free.",
  ],
  features: [
    "Free and unlimited — no signup for the basic listing generator.",
    "Batch mode: up to 10 items processed in a single pass.",
    "Photo-improvement prompts you paste into ChatGPT with your phone photo.",
    "Vinted Wrapped: yearly seller stats, spirit animal, and national ranking.",
    "Multi-language: works in English, Polish, German, French, Spanish, Italian, Dutch.",
  ],
  howTo: {
    name: "How to generate a Vinted listing",
    steps: [
      {
        name: "Describe the item",
        text: "Paste a short paragraph with brand, size, colour, condition and any flaws.",
      },
      {
        name: "Generate",
        text: "Promptive returns a Vinted-optimised title, description, hashtags, and suggested price range.",
      },
      {
        name: "Improve the photo (optional)",
        text: "Copy the included ChatGPT prompt, upload your phone photo, and paste for a cleaned-up studio shot.",
      },
      {
        name: "Publish on Vinted",
        text: "Paste title, description and hashtags into the Vinted listing form, upload the improved photo, and publish.",
      },
    ],
  },
  faqs: [
    {
      q: "Is the Vinted listing generator free?",
      a: "Yes. Single-item listings are free and unlimited. Batch mode (10 items at once) is also free.",
    },
    {
      q: "Does it write in Polish, German, French and other Vinted languages?",
      a: "Yes. It matches whatever language you write your description in, and adjusts phrasing to what resellers use in that market.",
    },
    {
      q: "Will my listings be flagged for AI-generated text?",
      a: "No. Vinted does not penalise AI-assisted listings, and the tone the generator uses reads like a real seller — no over-formal language, no hallucinated details.",
    },
    {
      q: "Can I upload the photo directly?",
      a: "The photo-improvement flow gives you a prompt to paste into ChatGPT with your photo. Promptive does not host your images.",
    },
    {
      q: "What is Vinted Wrapped?",
      a: "Upload a screenshot of your Vinted profile and get a yearly review — items sold, earnings, seller spirit animal, and your ranking against sellers in your country.",
    },
  ],
  relatedLinks: [
    { href: "/vinted/batch", label: "Batch mode — 10 items at once", hint: "For power sellers" },
    { href: "/vinted/wrapped", label: "Vinted Wrapped", hint: "Your seller year in review" },
    { href: "/custom", label: "Custom AI Prompt Builder", hint: "Any prompt, guided Q&A" },
    { href: "/pricing", label: "Plans & pricing", hint: "Free tier available" },
  ],
};

export const GEOMETRY_DASH_SEO: SeoContentProps = {
  heading: "Geometry Dash AI level blueprint generator",
  intro: [
    "This tool generates a professional, buildable Geometry Dash level design blueprint. It includes a BPM-synced beat map, a color-channel palette, a mode plan (cube / ship / ball / wave / robot / spider / UFO), and a section-by-section build order — anchored to a real rated Demon level for reference.",
    "Every blueprint comes with a playable procedural preview so you can feel the flow before you touch the editor. Two modes: strip a rated level for study, or nerf a level to a chosen difficulty.",
    "Free tier included. Use it for practice, level design study, or as a starting brief for your own Demon.",
  ],
  features: [
    "BPM sync map generated from the song tempo you provide.",
    "Section-by-section build order (0–100%) with mode and difficulty per section.",
    "Color channel palette suggestion matched to level mood.",
    "Anchored to a real rated Demon so the blueprint feels professional.",
    "Playable procedural preview embedded on the results page.",
    "Strip mode (analyse) and Nerf mode (make easier) available.",
  ],
  howTo: {
    name: "How to generate a Geometry Dash blueprint",
    steps: [
      {
        name: "Choose mode",
        text: "Strip mode to study a rated level, or Nerf mode to soften one.",
      },
      {
        name: "Enter song and difficulty",
        text: "Song name, BPM, and target difficulty (Easy → Extreme Demon).",
      },
      { name: "Pick your preferences", text: "Preferred gameplay modes and colour vibe." },
      {
        name: "Generate",
        text: "Promptive writes a 500–900 word blueprint you can follow in the editor.",
      },
    ],
  },
  faqs: [
    {
      q: "Does this build the level for me?",
      a: "No. It generates a blueprint — a plan you follow in the Geometry Dash editor. The BPM map, section order and colour palette are all specified for you.",
    },
    {
      q: "What difficulties are supported?",
      a: "Every rating from Easy through Insane Demon, plus Extreme Demon.",
    },
    {
      q: "Can it recreate a specific rated level?",
      a: "Strip mode gives you a study blueprint of a similar level style. It does not copy any specific published level.",
    },
    {
      q: "Is this free?",
      a: "Yes. The Geometry Dash tool is available on the free plan.",
    },
  ],
  relatedLinks: [
    {
      href: "/roblox",
      label: "Roblox Blueprint Generator",
      hint: "Full game blueprints for Studio",
    },
    { href: "/custom", label: "Custom AI Prompt Builder", hint: "Any prompt you can imagine" },
    { href: "/pricing", label: "Plans & pricing" },
  ],
};

export const WALLPAPER_SEO: SeoContentProps = {
  heading: "Free 4K & 5K aurora and gradient wallpaper studio",
  intro: [
    "Wallpaper Studio is a free, no-signup generator for aurora and gradient wallpapers. Twelve curated palettes, five aspect ratios (desktop 16:9, ultrawide 21:9, phone 9:19.5, tablet 4:3, square), live preview, and 4K/5K PNG export.",
    "It runs entirely in your browser — no upload, no queue, no watermark. Good for lockscreens, desktop backgrounds, Twitch or Zoom backdrops, and Notion cover images.",
  ],
  features: [
    "12 curated palettes (Aurora, Sunset, Deep Ocean, Peach Bloom, Neon Cyber, Zen Beige, Forest, Grape, Nordic Ice, Terminal, Vaporwave, Molten Gold).",
    "5 aspect ratios covering desktop, ultrawide, phone, tablet, and square.",
    "4K and 5K PNG export.",
    "Deterministic seed — save the seed to regenerate the exact same wallpaper.",
    "Free forever, no watermark, no signup.",
  ],
  faqs: [
    {
      q: "Is Wallpaper Studio really free?",
      a: "Yes. No account, no watermark, and no rate limit. Export as many 4K/5K PNGs as you want.",
    },
    {
      q: "Can I use the wallpapers commercially?",
      a: "Yes. Wallpapers you generate are yours to use freely, including for commercial projects.",
    },
    {
      q: "Do you upload my inputs anywhere?",
      a: "No. Generation happens entirely in your browser.",
    },
    {
      q: "What aspect ratios are supported?",
      a: "Desktop 16:9, Ultrawide 21:9, Phone 9:19.5, Tablet 4:3, and Square 1:1.",
    },
  ],
  relatedLinks: [
    { href: "/", label: "Promptive home", hint: "The full multi-agent AI studio" },
    { href: "/pricing", label: "Plans & pricing" },
  ],
};

export const CUSTOM_SEO: SeoContentProps = {
  heading: "Custom AI prompt builder — guided Q&A for any prompt",
  intro: [
    "The Custom Prompt Builder asks you a short series of guided questions and returns a perfectly structured, ready-to-use prompt for Claude, ChatGPT, Gemini, Midjourney, DALL·E, Stable Diffusion or any other AI model.",
    "It handles requests that don't fit the specialised tools: research briefs, marketing copy, analysis frameworks, story outlines, character sheets, image prompts, JSON schemas, evaluation rubrics — anything you can describe.",
  ],
  features: [
    "Guided Q&A picks up on missing details automatically.",
    "Output is a single Markdown block optimised for your chosen AI model.",
    "Works for text, image, and reasoning-heavy prompts.",
    "Free tier available.",
  ],
  howTo: {
    name: "How to build a custom AI prompt",
    steps: [
      {
        name: "Describe what you want",
        text: "One sentence is enough — 'a research brief on Gen Z coffee habits'.",
      },
      {
        name: "Answer the follow-ups",
        text: "Tone, audience, format, length, constraints — asked one at a time.",
      },
      {
        name: "Generate",
        text: "Promptive writes the finished prompt in the format your target AI works best with.",
      },
      {
        name: "Copy and use",
        text: "Paste into Claude, ChatGPT, Gemini, Midjourney, or wherever you need it.",
      },
    ],
  },
  faqs: [
    {
      q: "Is the Custom Prompt Builder free?",
      a: "Yes. Free plan is available; Pro and Max unlock higher monthly limits.",
    },
    {
      q: "Which AI models does it target?",
      a: "Any — Claude, ChatGPT, Gemini, Midjourney, DALL·E, Stable Diffusion, Llama, Mistral. The output is formatted for the model you tell it to target.",
    },
    {
      q: "Can it write image prompts for Midjourney?",
      a: "Yes. It knows Midjourney's parameter syntax (--ar, --style, --v) and DALL·E / SD conventions.",
    },
    {
      q: "How is it different from the New Web builder?",
      a: "The Web builder is optimised for website prompts specifically (design style, framework, target AI). Custom Builder is for everything else.",
    },
  ],
  relatedLinks: [
    { href: "/new", label: "New Web Project", hint: "Specialised for websites" },
    { href: "/roblox", label: "Roblox Blueprint", hint: "Specialised for Roblox games" },
    { href: "/vinted", label: "Vinted Toolkit", hint: "Specialised for resellers" },
  ],
};

export const NEW_WEB_SEO: SeoContentProps = {
  heading: "AI website prompt generator for Claude Code, Lovable & Google AI Studio",
  intro: [
    "New Web is the flagship Promptive tool — a multi-agent engine that turns a one-line idea into a production-grade website prompt for Claude Code, Lovable, v0, Bolt, or Google AI Studio. Ten specialised agents run in sequence (brand strategist, UX architect, UI designer, motion designer, frontend architect, SEO specialist, prompt engineer, and more) to produce a 900–1600 word Markdown master prompt.",
    "You pick a design style family (claymorphism, brutalism, glassmorphism, minimalism, skeuomorphism, or spatial UI), a target AI (Google AI Studio is recommended for fast previews; Claude Code for full projects), and Promptive writes the exact colour hex codes, type sizes, spacing numbers, hover states and motion timings the builder AI needs.",
    "Free plan available — no credit card, no signup for a starter prompt.",
  ],
  features: [
    "6 design style families: claymorphism, brutalism, glassmorphism, minimalism, skeuomorphism, spatial UI.",
    "3 AI targets: Google AI Studio (recommended), Claude Code, Lovable.",
    "20+ style presets: Apple, luxury, startup, cyberpunk, editorial, agency, restaurant, portfolio, and more.",
    "Framework picker: Google AI Studio (single index.html), Next.js, React + Vite, Astro, plain HTML/CSS/JS.",
    "Creativity, luxury, animation, performance, SEO, and accessibility dials.",
    "SEO positioning block optional (Pro / Max plan).",
  ],
  howTo: {
    name: "How to generate a website prompt",
    steps: [
      {
        name: "Describe your site",
        text: "Project name, one-line description, target audience, site type (landing, SaaS, portfolio, e-commerce, etc.).",
      },
      {
        name: "Pick a design style",
        text: "Choose one of 6 style families (claymorphism, brutalism, glassmorphism, minimalism, skeuomorphism, spatial UI).",
      },
      {
        name: "Pick a preset",
        text: "Fine-tune with a preset (Apple, luxury, startup, cyberpunk, agency, restaurant, etc.).",
      },
      {
        name: "Configure",
        text: "Framework, target AI, dark mode, sliders (creativity, luxury, animation).",
      },
      { name: "Generate", text: "Promptive writes a 900–1600 word Markdown master prompt." },
      {
        name: "Paste into your AI builder",
        text: "Copy the prompt into Claude Code, Lovable, or Google AI Studio and generate the site.",
      },
    ],
  },
  faqs: [
    {
      q: "Is Promptive free?",
      a: "Yes. Free plan gets you 3 website prompts a month. Pro (unlimited) and Max (agencies, priority) are paid.",
    },
    {
      q: "Which AI builder should I target?",
      a: "For fast previews: Google AI Studio (single runnable index.html file). For full production projects: Claude Code. For visual design-driven output: Lovable.",
    },
    {
      q: "What is a design style family?",
      a: "A visual language that overrides the style preset — claymorphism (puffy 3D), brutalism (raw, thick borders), glassmorphism (frosted glass), minimalism (whitespace), skeuomorphism (real materials), spatial UI (visionOS-style depth).",
    },
    {
      q: "Do you generate code directly?",
      a: "No. Promptive writes the prompt. The AI builder you paste it into (Claude Code, Lovable, Google AI Studio) writes the code.",
    },
    {
      q: "Which frameworks are supported?",
      a: "Google AI Studio (single index.html), Next.js, React + Vite, Astro, plain HTML/CSS/JS.",
    },
    {
      q: "Does it work for e-commerce and SaaS?",
      a: "Yes. Website types include: landing, SaaS, portfolio, restaurant, hotel, agency, e-commerce, blog, corporate, startup, medical, automotive, fashion, architecture, gaming.",
    },
  ],
  relatedLinks: [
    { href: "/roblox", label: "Roblox Blueprint Generator" },
    { href: "/geometry-dash", label: "Geometry Dash Blueprint Generator" },
    { href: "/custom", label: "Custom AI Prompt Builder" },
    { href: "/pricing", label: "Plans & pricing" },
    { href: "/canon", label: "Promptive Canon", hint: "Open library of canonical prompts" },
  ],
};
