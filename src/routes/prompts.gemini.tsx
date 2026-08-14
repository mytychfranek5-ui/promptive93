import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "Gemini Prompts — Google Gemini 2.5 Pro Prompt Generator | Promptive AI";
const DESCRIPTION =
  "Generate precise prompts for Google Gemini 2.5 Pro, Flash and Ultra. Multi-agent studio for apps, code, analysis, multimodal input. Free tier, no credit card.";

const FAQS = [
  {
    q: "How does Promptive generate Gemini prompts?",
    a: "Promptive uses Gemini 2.5 Pro itself as the final agent — so prompts are tuned to its context structure, Markdown formatting and tokenizer. Ten upstream agents prepare sections (design, UX, arch, SEO, a11y), Gemini combines them.",
  },
  {
    q: "Which Gemini versions?",
    a: "Gemini 2.5 Pro (recommended), Gemini 2.5 Flash (for fast queries), Gemini Ultra, Gemini Nano. Prompts are universal — they also work in Bard and Google AI Studio.",
  },
  {
    q: "Do I need a Google AI Studio account?",
    a: "To generate the prompt — no. To run it in Gemini — you need Google AI Studio (free tier), Vertex AI (paid) or Gemini in Chrome/Workspace.",
  },
  {
    q: "How does Gemini compare to Claude Code and ChatGPT for prompt generation?",
    a: "Gemini 2.5 Pro has the largest context window (2M tokens), so it handles the longest prompts and most complex projects. Excellent for full-app scaffolding in one prompt. Claude Code = best for CLI-based file generation. ChatGPT = most versatile.",
  },
  {
    q: "Multimodal — does Promptive generate image-based prompts?",
    a: "We don't generate images, but prompts include precise instructions on how Gemini should interpret input images (screenshots, mockups, diagrams) and what to extract.",
  },
  {
    q: "How much does it cost?",
    a: "Free plan: 3 prompts/month, no card. Pro: $9/mo. Max: $19/mo.",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Gemini Prompts", url: `${SITE_URL}/prompts/gemini` },
]);

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Gemini Prompts — how to generate prompts for Google Gemini 2.5 Pro",
  description: DESCRIPTION,
  url: `${SITE_URL}/prompts/gemini`,
  datePublished: "2026-08-06",
  dateModified: "2026-08-06",
  inLanguage: "en-US",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  proficiencyLevel: "Beginner",
  about: [
    { "@type": "Thing", name: "Google Gemini" },
    { "@type": "Thing", name: "Gemini 2.5 Pro" },
    { "@type": "Thing", name: "Google AI Studio" },
    { "@type": "Thing", name: "prompt engineering" },
  ],
};

export const Route = createFileRoute("/prompts/gemini")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "gemini prompts, google gemini prompt generator, gemini 2.5 pro prompts, gemini flash prompts, google ai studio prompts, bard prompts, how to write gemini prompts, promptive gemini",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/gemini` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/gemini` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSONLD) },
    ],
  }),
  component: GeminiPromptsPage,
});

function GeminiPromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Gemini Prompts</span>
        </nav>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Prompts for Google Gemini 2.5 Pro.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Promptive uses Gemini 2.5 Pro as its final agent — so generated prompts are tuned for its
          2M-token context and preferred Markdown structure. Result: 500–2000 words of precise
          prompt ready to paste into Google AI Studio, Vertex AI, or Gemini in Workspace.
        </p>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">When to use Gemini</h2>
          <ul className="list-disc pl-6 space-y-1 text-[15px] text-[#3f5f8e]">
            <li>Long context (2M tokens) — entire repos, long PDF documents</li>
            <li>Multimodal input — screenshots, diagrams, video frames</li>
            <li>Single-file HTML apps for Google AI Studio (no build step)</li>
            <li>Streaming responses in web apps via Vertex AI</li>
            <li>Fast iteration with Gemini Flash in Chrome DevTools</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">How it works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-[15px] text-[#3f5f8e]">
            <li>
              Open{" "}
              <Link href="/new" className="underline">
                /new
              </Link>{" "}
              or{" "}
              <Link href="/custom" className="underline">
                /custom
              </Link>
            </li>
            <li>Pick "Google AI Studio" (for Gemini)</li>
            <li>Describe your project</li>
            <li>Receive a Markdown prompt optimised for Gemini</li>
            <li>
              Paste into{" "}
              <a href="https://aistudio.google.com" className="underline">
                Google AI Studio
              </a>{" "}
              and run
            </li>
          </ol>
        </section>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">FAQ</h2>
          <dl className="space-y-4">
            {FAQS.map((f, i) => (
              <div key={i}>
                <dt className="font-semibold text-[15px]">{f.q}</dt>
                <dd className="text-[14px] text-[#3f5f8e] mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">Related</h2>
          <ul className="space-y-2 text-[15px]">
            <li>
              →{" "}
              <Link href="/prompts/google-ai-studio" className="underline">
                Google AI Studio Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/prompts/claude-code" className="underline">
                Claude Code Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/prompts/chatgpt" className="underline">
                ChatGPT Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/prompts/lovable" className="underline">
                Lovable Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/pricing" className="underline">
                Pricing
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
