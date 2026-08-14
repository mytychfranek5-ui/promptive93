import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/components/ui/SeoContent";

const SITE_URL = "https://promptive.pl";
const TITLE = "Cursor Prompts — AI IDE Prompt Generator | Promptive AI";
const DESCRIPTION =
  "Generate prompts for Cursor IDE (Composer, Agent, Chat). Multi-agent workflow: architecture, components, hooks, tests. Free tier, no credit card.";

const FAQS = [
  {
    q: "How do I use Promptive prompts in Cursor?",
    a: "Copy the generated Markdown prompt and paste it into Cursor Composer (Cmd+I / Ctrl+I) or Chat (Cmd+L / Ctrl+L). Cursor Agent (Cmd+Shift+I) will act autonomously across multiple files.",
  },
  {
    q: "Which Cursor mode do you recommend?",
    a: "For a new project scaffold: Cursor Composer + a long Promptive prompt. For incremental changes: Chat + a shorter prompt. For multi-file edits: Agent Mode.",
  },
  {
    q: "Does it work with Claude 3.5 Sonnet in Cursor?",
    a: "Yes — Cursor lets you pick the model (Claude 3.5 Sonnet, GPT-4o, o1, Gemini 2.5 Pro). Promptive generates model-agnostic prompts, but you can pick the target model in the form.",
  },
  {
    q: "How is this different from writing a Cursor prompt manually?",
    a: "Cursor Composer works best when it receives a detailed prompt with tech stack, folder structure, design tokens, accessibility, tests. Writing that by hand takes 20–40 minutes. Promptive does it in 30 seconds.",
  },
  {
    q: "Does Promptive generate .cursorrules?",
    a: "Yes. The master prompt includes a .cursorrules section ready to drop into your repo — with TypeScript conventions, Tailwind config, testing patterns, commit style.",
  },
  {
    q: "How much does it cost?",
    a: "Free: 3/month. Pro: $9/mo (20 prompts). Max: $19/mo (100 prompts).",
  },
];

const FAQ_JSONLD = buildFaqJsonLd(FAQS);
const BREADCRUMB_JSONLD = buildBreadcrumbJsonLd([
  { name: "Home", url: `${SITE_URL}/` },
  { name: "Cursor Prompts", url: `${SITE_URL}/prompts/cursor` },
]);

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Cursor Prompts — how to generate prompts for Cursor IDE",
  description: DESCRIPTION,
  url: `${SITE_URL}/prompts/cursor`,
  datePublished: "2026-08-06",
  dateModified: "2026-08-06",
  inLanguage: "en-US",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  proficiencyLevel: "Intermediate",
  about: [
    { "@type": "Thing", name: "Cursor IDE" },
    { "@type": "Thing", name: "Cursor Composer" },
    { "@type": "Thing", name: "AI code editor" },
    { "@type": "Thing", name: "prompt engineering" },
  ],
};

export const Route = createFileRoute("/prompts/cursor")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "cursor prompts, cursor ide prompts, cursor composer prompts, cursor agent prompts, how to prompt cursor, cursor rules generator, promptive cursor, ai code editor prompts, cursor vs windsurf prompts",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/prompts/cursor` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/prompts/cursor` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSONLD) },
    ],
  }),
  component: CursorPromptsPage,
});

function CursorPromptsPage() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Cursor Prompts</span>
        </nav>

        <h1 className="text-[38px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Cursor IDE prompts, generated in 30 seconds.
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Promptive writes prompts for Cursor Composer, Chat and Agent Mode. The master prompt
          includes the tech stack, folder tree, components, hooks, tests and a ready{" "}
          <code className="text-[13px] bg-white px-1 py-0.5 rounded">.cursorrules</code> file. Pick
          your target model (Claude 3.5 Sonnet, GPT-4o, Gemini) — prompt structure adapts.
        </p>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">Cursor modes</h2>
          <ul className="list-disc pl-6 space-y-1 text-[15px] text-[#3f5f8e]">
            <li>
              <strong>Composer</strong> (Cmd/Ctrl+I) — best for scaffolds and multi-file work
            </li>
            <li>
              <strong>Chat</strong> (Cmd/Ctrl+L) — single questions, small edits
            </li>
            <li>
              <strong>Agent Mode</strong> (Cmd/Ctrl+Shift+I) — autonomous multi-step actions
            </li>
            <li>
              <strong>.cursorrules</strong> — repo-level guidance applied to every request
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-[22px] font-bold mb-3">How it works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-[15px] text-[#3f5f8e]">
            <li>
              Open{" "}
              <Link href="/new" className="underline">
                /new
              </Link>
            </li>
            <li>Pick "Cursor" as the target</li>
            <li>Describe the project: stack, style, features</li>
            <li>Receive a Markdown prompt + a ready .cursorrules</li>
            <li>Open Cursor Composer, paste, generate</li>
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
              <Link href="/prompts/claude-code" className="underline">
                Claude Code Prompts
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
              <Link href="/prompts/chatgpt" className="underline">
                ChatGPT Prompts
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
