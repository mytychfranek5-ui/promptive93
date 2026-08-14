import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "ChatGPT Prompts — GPT-4o & GPT-5 Prompt Generator | Promptive AI";
const DESCRIPTION =
  "Generate production-grade prompts for ChatGPT (GPT-4o, GPT-5, o1, o3). Multi-agent generation for web dev, copywriting, analysis, code and business. Free tier, no credit card.";

const FAQS = [
  {
    q: "How does Promptive generate ChatGPT prompts?",
    a: "Promptive runs 10 specialised AI agents (Creative Director, Brand Strategist, UX Architect, UI Designer, Motion Designer, Frontend Architect, Performance Engineer, Accessibility Expert, SEO Specialist, Prompt Engineer) that sequentially contribute sections to a master prompt. The result is a 500–1500 word structured, contextual prompt ready to paste into ChatGPT.",
  },
  {
    q: "Which ChatGPT models work with these prompts?",
    a: "All of them: GPT-4o, GPT-5, o1, o3, GPT-4 Turbo, GPT-3.5. Prompts are model-agnostic but automatically optimised for the context length and formatting the GPT family prefers.",
  },
  {
    q: "Do I need a paid ChatGPT subscription?",
    a: "No — you can paste generated prompts into free ChatGPT. For the longest prompts (>1500 words) we recommend ChatGPT Plus with GPT-5 or o3 to fit the full context.",
  },
  {
    q: "How does Promptive compare to AIPRM or PromptBase for ChatGPT?",
    a: "AIPRM is a Chrome extension with template libraries. PromptBase is a marketplace of paid templates. Promptive is a studio that GENERATES a fresh prompt for your specific task using 10 AI agents — you never buy a template, you get a custom-tailored output.",
  },
  {
    q: "Do prompts work in other languages?",
    a: "Yes. The Promptive UI supports English, Polish, German, French, Spanish, Italian, Dutch, and prompts are generated in whichever language you specify in the form.",
  },
  {
    q: "How much does it cost?",
    a: "Free plan: 3 prompts/month, no credit card. Pro ($9/mo): 20 prompts. Max ($19/mo): 100 prompts.",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "ChatGPT Prompts", url: `${SITE_URL}/prompts/chatgpt` },
]);

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "ChatGPT Prompts — how to generate professional prompts for GPT-4o and GPT-5",
  description: DESCRIPTION,
  url: `${SITE_URL}/prompts/chatgpt`,
  datePublished: "2026-08-06",
  dateModified: "2026-08-06",
  inLanguage: "en-US",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  proficiencyLevel: "Beginner",
  about: [
    { "@type": "Thing", name: "ChatGPT" },
    { "@type": "Thing", name: "GPT-4o" },
    { "@type": "Thing", name: "GPT-5" },
    { "@type": "Thing", name: "prompt engineering" },
  ],
};

export const Route = createFileRoute("/prompts/chatgpt")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "chatgpt prompt generator, chatgpt prompts, gpt-4o prompts, gpt-5 prompts, chatgpt prompt engineering, how to write chatgpt prompts, ai prompt generator chatgpt, promptive chatgpt, openai prompts",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/chatgpt` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/chatgpt` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSONLD) },
    ],
  }),
  component: ChatGPTPromptsPage,
});

function ChatGPTPromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>ChatGPT Prompts</span>
        </nav>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          ChatGPT prompts, generated in seconds.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Promptive writes production-grade prompts for ChatGPT (GPT-4o, GPT-5, o1, o3). Ten
          specialised agents plan structure, context and formatting, then Gemini 2.5 Pro composes
          the final 500–1500 word Markdown prompt ready to paste.
        </p>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">What it's good for</h2>
          <ul className="list-disc pl-6 space-y-1 text-[15px] text-[#3f5f8e]">
            <li>Full websites / landing pages (single-file HTML/CSS/JS)</li>
            <li>Copywriting: sales copy, product descriptions, email sequences</li>
            <li>Data analysis: prompts for Advanced Data Analysis in ChatGPT Plus</li>
            <li>Code: Python scripts, TypeScript, React components</li>
            <li>Business prompts: SWOT, business plans, pitch decks</li>
            <li>Creative: storytelling, worldbuilding, character bios</li>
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
            <li>Pick "ChatGPT" as the target model</li>
            <li>Describe your idea in the form</li>
            <li>Promptive generates a 500–1500 word structured prompt</li>
            <li>Copy the Markdown, paste into ChatGPT, get a complete output</li>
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
          <h2 className="text-[22px] font-bold mb-3">Related tools</h2>
          <ul className="space-y-2 text-[15px]">
            <li>
              →{" "}
              <Link href="/prompts/claude-code" className="underline">
                Claude Code Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/prompts/gemini" className="underline">
                Gemini Prompts
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/prompts/cursor" className="underline">
                Cursor Prompts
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
              <Link href="/prompts/google-ai-studio" className="underline">
                Google AI Studio Prompts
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
