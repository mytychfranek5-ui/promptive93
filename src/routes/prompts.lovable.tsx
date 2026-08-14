import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "Lovable Prompts — AI Website Prompt Generator for Lovable.dev | Promptive AI";
const DESCRIPTION =
  "Generate design-driven prompts for Lovable (lovable.dev). Exact colours, type stack, spacing, hover states, motion — everything Lovable needs to ship a beautiful production site.";

const FAQS = [
  {
    q: "What are Lovable prompts?",
    a: "Lovable (lovable.dev) is an AI website builder that turns a natural-language brief into a working React/Next.js site. Better prompts = better sites. Promptive writes prompts optimised for Lovable's visual, design-driven output style.",
  },
  {
    q: "How is a Promptive Lovable prompt different?",
    a: "Instead of 'make a landing page for a coffee shop', Promptive gives Lovable a full brief: exact colour palette, type stack, spacing scale, hover states, motion timings, named reference sites, and a QA checklist. Same input effort — much better output.",
  },
  {
    q: "Do I need a Lovable subscription?",
    a: "Yes. Promptive writes the prompt; Lovable builds the site.",
  },
  {
    q: "Which design styles does it support?",
    a: "Six style families: claymorphism, brutalism, glassmorphism, minimalism, skeuomorphism, spatial UI. Plus 20+ style presets like Apple, luxury, startup, cyberpunk, editorial, agency, restaurant.",
  },
  {
    q: "Can I use these prompts with v0 or Bolt?",
    a: "Yes. Prompts are Markdown and work with any AI website builder — Lovable, v0.dev, Bolt.new, Uithub — the tone is 'design-first, let the builder pick the code'.",
  },
  {
    q: "Is it free?",
    a: "Yes — free plan gets you 3 Lovable prompts a month. Pro is unlimited.",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Lovable Prompts", url: `${SITE_URL}/prompts/lovable` },
]);

export const Route = createFileRoute("/prompts/lovable")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/lovable` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/lovable` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: LovablePromptsPage,
});

function LovablePromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Lovable Prompts</span>
        </nav>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Lovable prompts that produce real design.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Lovable ships a working site from a natural-language brief — but the brief is what makes
          or breaks the output. Promptive writes design-driven prompts with the exact colours, type
          stack, spacing, hover states and motion timings Lovable needs, plus named reference sites
          to study (apple.com, linear.app, stripe.com, framer.com, vercel.com). Result:
          production-grade design, first try.
        </p>

        <div className="flex gap-3 mb-12">
          <Link
            href="/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7cb6ff] to-[#2563eb] text-white font-semibold shadow-lg hover:brightness-110 transition"
          >
            Generate a Lovable prompt →
          </Link>
          <a
            href="https://lovable.dev/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-xl border border-[#9cc4f5] bg-white/80 text-[#12294d] font-semibold hover:bg-white transition"
          >
            Open Lovable ↗
          </a>
        </div>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">
            What the prompt gives Lovable
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed">
            <li>Design-first tone — Lovable picks the code approach itself.</li>
            <li>Exact colour palette (hex), type stack, spacing scale.</li>
            <li>Named reference sites to study for visual language.</li>
            <li>Hero style, section list, hover interactions, motion timings.</li>
            <li>QA checklist Lovable self-reviews before finishing.</li>
            <li>Choice of 6 design style families and 20+ presets.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-[22px] font-bold tracking-[-0.02em] mb-4">How to use it</h2>
          <ol className="list-decimal pl-5 space-y-3 text-[15px] leading-relaxed">
            <li>
              <strong>Describe your idea</strong> — one sentence, site type, audience.
            </li>
            <li>
              <strong>Pick a design style</strong> — claymorphism, brutalism, glassmorphism,
              minimalism, skeuomorphism, spatial UI.
            </li>
            <li>
              <strong>Pick a preset</strong> — Apple, luxury, startup, cyberpunk, editorial, agency,
              restaurant, and more.
            </li>
            <li>
              <strong>Target Lovable</strong> — the tone becomes visual and design-driven.
            </li>
            <li>
              <strong>Generate and copy</strong> — paste into a new Lovable project and hit Build.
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
                href="/prompts/google-ai-studio"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Google AI Studio prompts</span>
                <span className="block text-[13px] text-[#5b7ea8]">Single index.html previews</span>
              </Link>
            </li>
            <li>
              <Link
                href="/new"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">New Web Project</span>
                <span className="block text-[13px] text-[#5b7ea8]">Start now</span>
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="block rounded-xl border border-[#c6dcf7] bg-white/70 hover:bg-white px-4 py-3 transition"
              >
                <span className="block font-semibold">Pricing</span>
                <span className="block text-[13px] text-[#5b7ea8]">Free tier available</span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
