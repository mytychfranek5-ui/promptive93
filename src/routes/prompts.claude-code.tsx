import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "Claude Code Prompts — AI Website Prompt Generator | Promptive AI";
const DESCRIPTION =
  "Generate production-grade prompts for Claude Code CLI. Full project scaffolds — TypeScript types, Tailwind config, component tree, hooks — from a one-line idea.";

const FAQS = [
  {
    q: "What are Claude Code prompts?",
    a: "Claude Code is Anthropic's CLI that generates full codebases from prompts. A good Claude Code prompt names the framework, files, dependencies, types, and design tokens explicitly. Promptive writes prompts of that quality automatically.",
  },
  {
    q: "How is a Promptive Claude Code prompt different from writing one myself?",
    a: "Promptive runs 10 specialised agents (brand strategist, UX architect, UI designer, motion designer, frontend architect, SEO specialist, prompt engineer, and more), then Gemini 2.5 Pro writes the final 900–1600 word Markdown prompt with exact colours, type sizes, spacing, hover states and motion timings. Doing this by hand takes 30+ minutes per project.",
  },
  {
    q: "Which frameworks does the Claude Code prompt target?",
    a: "You pick: Next.js (App Router), React + Vite, Astro, plain HTML/CSS/JS. Prompts are optimised for Claude Code CLI's file-based output.",
  },
  {
    q: "Is it free?",
    a: "Yes — the free plan generates 3 full Claude Code prompts per month. Pro is unlimited.",
  },
  {
    q: "Do I need a Claude subscription?",
    a: "Yes, you need access to Claude Code separately. Promptive writes the prompt; Claude Code writes the code.",
  },
  {
    q: "Can I use these prompts with Cursor or Windsurf too?",
    a: "Yes. The prompts are Markdown and work with any AI coding tool — Cursor, Windsurf, Aider, GitHub Copilot Chat, Continue.dev.",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Claude Code Prompts", url: `${SITE_URL}/prompts/claude-code` },
]);

export const Route = createFileRoute("/prompts/claude-code")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/claude-code` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/claude-code` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: ClaudeCodePromptsPage,
});

function ClaudeCodePromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Claude Code Prompts</span>
        </nav>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Claude Code prompts, generated in seconds.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Promptive writes production-grade prompts for Claude Code CLI. Ten specialised agents plan
          the design and the frontend architecture, then Gemini 2.5 Pro writes the final 900–1600
          word Markdown prompt with exact colour hex codes, type sizes, spacing numbers, hover
          states and motion timings. Paste it into{" "}
          <code className="bg-white/80 px-1.5 py-0.5 rounded">claude</code> and get a real,
          buildable codebase.
        </p>

        <div className="flex gap-3 mb-12">
          <Link
            href="/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7cb6ff] to-[#2563eb] text-white font-semibold shadow-lg hover:brightness-110 transition"
          >
            Generate a Claude Code prompt →
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center px-5 py-2.5 rounded-xl border border-[#9cc4f5] bg-white/80 text-[#12294d] font-semibold hover:bg-white transition"
          >
            See pricing
          </Link>
        </div>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">What you get</h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed">
            <li>A single Markdown master prompt (900–1600 words), Claude-Code-ready.</li>
            <li>File structure, component names, hooks, and TypeScript types spelled out.</li>
            <li>Exact colour palette (hex), type stack, spacing scale, and motion timings.</li>
            <li>
              Named real reference sites the builder should study (apple.com, linear.app,
              stripe.com, etc.).
            </li>
            <li>A hard QA checklist Claude Code must self-review before returning code.</li>
            <li>Choice of 6 design style families and 20+ style presets.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">How to use it</h2>
          <ol className="list-decimal pl-5 space-y-3 text-[15px] leading-relaxed">
            <li>
              <strong>Describe your idea</strong> — one sentence, the site type, and your audience.
            </li>
            <li>
              <strong>Pick a design style</strong> — claymorphism, brutalism, glassmorphism,
              minimalism, skeuomorphism, or spatial UI.
            </li>
            <li>
              <strong>Pick a preset</strong> — Apple, luxury, startup, cyberpunk, editorial, agency,
              restaurant, and more.
            </li>
            <li>
              <strong>Target Claude Code</strong> — the prompt style adjusts for CLI/file-based
              output.
            </li>
            <li>
              <strong>Generate and copy</strong> — paste into{" "}
              <code className="bg-white/80 px-1.5 py-0.5 rounded">claude</code> and let it write the
              code.
            </li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">FAQ</h2>
          <dl className="space-y-5">
            {FAQS.map((f, i) => (
              <div key={i}>
                <dt className="font-semibold text-[15px] mb-1.5">{f.q}</dt>
                <dd className="text-[14.5px] leading-relaxed text-[#3f5f8e]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">Related</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            <li>
              <Link
                href="/prompts/lovable"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Lovable prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Design-driven prompts for Lovable
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/prompts/google-ai-studio"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Google AI Studio prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Single index.html prompts for Gemini
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/roblox"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Roblox prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Studio blueprints for games
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/canon"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Promptive Canon</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Open library of canonical prompts
                </span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
