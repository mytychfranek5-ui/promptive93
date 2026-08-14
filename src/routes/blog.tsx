import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";

const SITE_URL = "https://promptive.pl";
const TITLE = "Promptive Blog — AI Prompt Engineering, Website Builders, Prompt Studios";
const DESCRIPTION =
  "Long-form guides from Promptive on multi-agent prompt engineering, comparing AI website builders (Claude Code, Lovable, ChatGPT, Cursor), and shipping production-grade prompts and sites.";

const POSTS = [
  {
    slug: "what-is-promptive",
    title: "What is Promptive AI? A guided tour of the multi-agent prompt studio",
    excerpt:
      "Promptive is a multi-agent AI prompt studio that also builds runnable single-file websites. Here's exactly what that means, how the ten agents work, and how it compares to prompt marketplaces.",
    date: "2026-08-07",
    readTime: "9 min",
  },
  {
    slug: "best-ai-website-builder-2026",
    title: "The best AI website builders in 2026 — a working developer's ranking",
    excerpt:
      "Claude Code vs. Lovable vs. Google AI Studio vs. Bolt.new vs. v0 vs. Promptive. Which one actually ships production-grade sites, which one is best for prototypes, and where each falls apart.",
    date: "2026-08-07",
    readTime: "13 min",
  },
  {
    slug: "promptbase-alternative",
    title: "PromptBase alternatives 2026 — why Promptive replaces the marketplace model",
    excerpt:
      "PromptBase, FlowGPT and PromptHero sell static prompt templates. Promptive generates a new custom prompt for every task using a ten-agent workflow. Full comparison, pricing, and when each still makes sense.",
    date: "2026-08-07",
    readTime: "11 min",
  },
];

const BLOG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  name: "Promptive Blog",
  url: `${SITE_URL}/blog`,
  description: DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: p.date,
    dateModified: p.date,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    description: p.excerpt,
  })),
};

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "promptive blog, ai prompt engineering blog, prompt engineering guides, ai website builder comparison, promptbase alternative, claude code prompts, lovable prompts, cursor prompts, ai builders 2026",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/blog` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BLOG_JSONLD) }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Promptive
          </Link>
          <span className="mx-2">/</span>
          <span>Blog</span>
        </nav>

        <h1 className="text-[42px] sm:text-[54px] font-black tracking-[-0.035em] leading-[1.02] mb-4">
          Promptive Blog
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-10 max-w-2xl">
          Long-form pieces from the team behind Promptive AI. Multi-agent prompt engineering, AI
          website builder comparisons, and everything we learn shipping production-grade prompts and
          single-file sites.
        </p>

        <ul className="space-y-8">
          {POSTS.map((p) => (
            <li key={p.slug} className="pb-8 border-b border-[#dbe7fa] last:border-0">
              <div className="flex items-center gap-3 text-[12px] text-[#7a8fb8] mb-2">
                <time dateTime={p.date}>{p.date}</time>
                <span>·</span>
                <span>{p.readTime} read</span>
              </div>
              <h2 className="text-[24px] font-bold tracking-[-0.02em] leading-tight mb-2">
                <Link href={`/blog/${p.slug}`} className="hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[#3f5f8e]">{p.excerpt}</p>
              <div className="mt-3">
                <Link
                  href={`/blog/${p.slug}`}
                  className="text-[13px] font-semibold text-[#7a58ff] hover:underline"
                >
                  Read the guide →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
