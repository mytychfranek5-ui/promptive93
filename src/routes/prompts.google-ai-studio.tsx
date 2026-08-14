import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "Google AI Studio Prompts — Single index.html Site Generator | Promptive AI";
const DESCRIPTION =
  "Generate prompts optimised for Google AI Studio (Gemini). One runnable index.html file — inline styles, inline scripts, Tailwind Play CDN, no build step, no npm install.";

const FAQS = [
  {
    q: "What are Google AI Studio prompts?",
    a: "Google AI Studio is Google's playground for Gemini models. Its sweet spot is single-file HTML output — an index.html with inline <style> and <script> that runs anywhere, no build step. Promptive writes prompts optimised for exactly that.",
  },
  {
    q: "Why is Google AI Studio the recommended target on Promptive?",
    a: "It's free, no signup for the basic model, and the output runs instantly — double-click index.html and it opens in your browser. Great for prototypes, demos, static portfolios, and one-off landing pages you want to iterate on fast.",
  },
  {
    q: "What frameworks does the prompt use?",
    a: "None. Vanilla HTML + CSS + JavaScript. Tailwind Play CDN is allowed via a <script src>. Alpine.js and htmx are allowed. React and Next.js are NOT used — Google AI Studio prompts avoid anything that needs a build step.",
  },
  {
    q: "Can the site have interactivity?",
    a: "Yes. The prompt includes vanilla JS or Alpine.js patterns for menus, tabs, modals, forms, animations. If you need server logic, Google AI Studio prompts are the wrong target — use Claude Code instead.",
  },
  {
    q: "Is it free?",
    a: "Yes on both sides. Google AI Studio has a free tier for Gemini. Promptive has a free tier that includes Google AI Studio prompts.",
  },
  {
    q: "How do I use the generated prompt?",
    a: "Paste it into Google AI Studio (aistudio.google.com), select a Gemini model (2.5 Pro or Flash), and hit Run. Gemini returns a single index.html file you can save and open.",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Google AI Studio Prompts", url: `${SITE_URL}/prompts/google-ai-studio` },
]);

export const Route = createFileRoute("/prompts/google-ai-studio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/google-ai-studio` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/google-ai-studio` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: GoogleAiStudioPromptsPage,
});

function GoogleAiStudioPromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Google AI Studio Prompts</span>
        </nav>

        <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11.5px] font-bold uppercase tracking-wider mb-4">
          Recommended
        </div>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Google AI Studio prompts, ready to run.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Google AI Studio is the fastest way to see a design idea live in the browser — no build
          step, no framework, no dependency install. Promptive writes prompts that demand a single{" "}
          <code className="bg-white/80 px-1.5 py-0.5 rounded">index.html</code> file with inline
          styles and scripts. Paste, run, download, iterate.
        </p>

        <div className="flex gap-3 mb-12">
          <Link
            href="/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7cb6ff] to-[#2563eb] text-white font-semibold shadow-lg hover:brightness-110 transition"
          >
            Generate a Google AI Studio prompt →
          </Link>
          <a
            href="https://aistudio.google.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-xl border border-[#9cc4f5] bg-white/80 text-[#12294d] font-semibold hover:bg-white transition"
          >
            Open Google AI Studio ↗
          </a>
        </div>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">
            What the prompt gives Gemini
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed">
            <li>Explicit "output ONE runnable index.html file" instruction at the top.</li>
            <li>
              Inline <code className="bg-white/80 px-1 rounded">&lt;style&gt;</code> and{" "}
              <code className="bg-white/80 px-1 rounded">&lt;script&gt;</code> blocks — no external
              files.
            </li>
            <li>
              Tailwind Play CDN via a{" "}
              <code className="bg-white/80 px-1 rounded">&lt;script&gt;</code> tag.
            </li>
            <li>Vanilla JavaScript or Alpine.js for interactivity — no React, no bundlers.</li>
            <li>Exact colours (hex), type stack, spacing, hover states, and motion timings.</li>
            <li>
              One of six design style families (claymorphism, brutalism, glassmorphism, minimalism,
              skeuomorphism, spatial UI).
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">How it works</h2>
          <ol className="list-decimal pl-5 space-y-3 text-[15px] leading-relaxed">
            <li>
              <strong>Describe your site</strong> — one sentence, site type, audience.
            </li>
            <li>
              <strong>Pick a design style</strong> — 6 families to choose from.
            </li>
            <li>
              <strong>Set Framework to Google AI Studio</strong> — recommended by default.
            </li>
            <li>
              <strong>Generate</strong> — Promptive writes a 900–1600 word Markdown prompt tuned for
              Gemini.
            </li>
            <li>
              <strong>Paste into aistudio.google.com</strong>, select Gemini 2.5 Pro or Flash, hit
              Run.
            </li>
            <li>
              <strong>Save the returned index.html</strong> and open it in your browser.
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
                href="/prompts/claude-code"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Claude Code prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Full project scaffolds via CLI
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/prompts/lovable"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Lovable prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">
                  Design-driven visual output
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/new"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">New Web Project</span>
                <span className="block text-[13px] text-[#5b7ea8]">Start generating now</span>
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Pricing</span>
                <span className="block text-[13px] text-[#5b7ea8]">Free, Pro, Max</span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
