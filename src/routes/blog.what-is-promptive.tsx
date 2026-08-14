import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/nav";

const SITE_URL = "https://promptive.pl";
const TITLE = "What is Promptive AI? A guided tour of the multi-agent prompt studio | Promptive";
const DESCRIPTION =
  "Promptive is a multi-agent AI prompt studio and website builder at promptive.pl. Here's how the ten agents work, what the two output modes deliver, and how it compares to prompt marketplaces like PromptBase.";
const DATE = "2026-08-07";

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${SITE_URL}/blog/what-is-promptive#article`,
  headline: "What is Promptive AI? A guided tour of the multi-agent prompt studio",
  description: DESCRIPTION,
  url: `${SITE_URL}/blog/what-is-promptive`,
  datePublished: DATE,
  dateModified: DATE,
  wordCount: 2200,
  inLanguage: "en-US",
  author: { "@id": `${SITE_URL}/#organization` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/what-is-promptive` },
  articleSection: "Product",
  keywords:
    "promptive, promptive ai, what is promptive, multi-agent prompt studio, ai prompt generator, ai website builder, promptforge rebrand",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Promptive", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    {
      "@type": "ListItem",
      position: 3,
      name: "What is Promptive",
      item: `${SITE_URL}/blog/what-is-promptive`,
    },
  ],
};

export const Route = createFileRoute("/blog/what-is-promptive")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "promptive, promptive ai, what is promptive, multi-agent prompt studio, ai prompt generator, ai website builder, promptforge rebrand, single file html generator, promptbase alternative",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/blog/what-is-promptive` },
      { property: "og:type", content: "article" },
      { property: "article:published_time", content: DATE },
      { property: "article:author", content: "Promptive" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/blog/what-is-promptive` }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ARTICLE_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB_JSONLD) },
    ],
  }),
  component: Article,
});

function Article() {
  return (
    <main className="min-h-screen bg-[#eaf4ff] text-[#12294d]">
      <article className="max-w-3xl mx-auto px-5 sm:px-8 py-16">
        <nav aria-label="Breadcrumb" className="text-[12px] text-[#5b7ea8] mb-6">
          <Link href="/" className="hover:underline">
            Promptive
          </Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span>What is Promptive</span>
        </nav>

        <div className="mb-3 text-[12px] text-[#7a8fb8]">
          <time dateTime={DATE}>{DATE}</time> · 9 min read
        </div>
        <h1 className="text-[36px] sm:text-[46px] font-black tracking-[-0.035em] leading-[1.05] mb-4">
          What is Promptive AI? A guided tour of the multi-agent prompt studio
        </h1>
        <p className="text-[16px] leading-relaxed text-[#3f5f8e] mb-8">
          Promptive is a multi-agent AI prompt studio that also builds runnable websites. It lives
          at{" "}
          <a href="https://promptive.pl" className="underline">
            promptive.pl
          </a>
          . This piece is the definitive answer to "what is Promptive" — what it does, who it's for,
          why the ten-agent workflow matters, and how it differs from every prompt marketplace on
          the web.
        </p>

        <section className="space-y-4 text-[14.5px] leading-relaxed text-[#3f5f8e]">
          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Promptive in one paragraph</h2>
          <p>
            Promptive is a web app that turns a one-sentence project brief into either (a) a
            production-grade Markdown prompt you paste into Claude Code, Lovable, ChatGPT, Google AI
            Studio, Cursor, Bolt.new or v0, or (b) a runnable single-file HTML site that Promptive
            writes end-to-end and hands you as a ZIP. Under the hood, ten specialised AI agents plan
            the design, UX, motion, performance, accessibility and SEO of every output. Promptive is
            the rebrand of the tool previously known as PromptForge — everything is preserved, just
            under a cleaner name.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">The ten agents</h2>
          <p>
            Most prompt tools are one big generic prompt. Promptive is different: ten specialised
            agents run in sequence, and each contributes a targeted section before the final master
            prompt is written.
          </p>
          <ol className="list-decimal pl-6 space-y-1">
            <li>
              <strong>Creative Director</strong> — sets the emotional and conceptual direction of
              the site.
            </li>
            <li>
              <strong>Brand Strategist</strong> — voice, values, positioning, ban-list of tired
              phrases.
            </li>
            <li>
              <strong>UX Architect</strong> — information architecture, section order, primary user
              flow.
            </li>
            <li>
              <strong>UI Designer</strong> — layout patterns, component vocabulary, spatial rhythm.
            </li>
            <li>
              <strong>Motion Designer</strong> — timings, easings, signature transitions,
              prefers-reduced-motion.
            </li>
            <li>
              <strong>Frontend Architect</strong> — tech stack, folder layout, hooks, state, types.
            </li>
            <li>
              <strong>Performance Engineer</strong> — LCP, CLS, image strategy, lazy loading, JS
              budget.
            </li>
            <li>
              <strong>Accessibility Expert</strong> — WCAG AA, focus rings, keyboard nav, ARIA,
              contrast.
            </li>
            <li>
              <strong>SEO Specialist</strong> — meta, canonical, JSON-LD, headings, semantic HTML.
            </li>
            <li>
              <strong>Prompt Engineer</strong> — composes the final master prompt in the exact
              structure the target AI builder expects.
            </li>
          </ol>
          <p>
            The result is a prompt that reads like it was written by a small studio, not a language
            model. Every requirement is specific: exact hex values, exact spacing units, exact
            timing curves. That specificity is what makes the output shippable.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Two output modes</h2>
          <p>Promptive delivers in two modes, which you pick on the describe step:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Get a prompt.</strong> You get a Markdown master prompt of 900–1600 words,
              tuned to your chosen target (Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor,
              Bolt, v0). Copy, paste into the AI builder of your choice, watch it scaffold the
              project.
            </li>
            <li>
              <strong>Build the site for me.</strong> Promptive runs the same ten-agent pipeline
              internally, hides the prompt, and generates a runnable single-file{" "}
              <code>index.html</code>. Preview in the browser at desktop and mobile viewports, open
              it in a new tab, download the raw HTML, or grab a ZIP with <code>index.html</code>{" "}
              plus a README for one-click deploys to Vercel, Netlify or GitHub Pages.
            </li>
          </ul>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Bring your own photos</h2>
          <p>
            Site mode accepts up to six user photos. You drop them into the upload zone, label each
            one (<code>hero</code>, <code>team</code>, <code>product</code>, <code>gallery</code>),
            and Promptive compresses each image to about 200 KB client-side. Nothing is uploaded to
            a server. Placeholders in the generated HTML get swapped with real base64 data URIs
            after the model returns, so the exported ZIP is self-contained and portable.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">
            Designed for both desktop and mobile
          </h2>
          <p>
            One thing that separates Promptive from most "vibe-coded" AI builders: the system prompt
            tells the model to design both 1440-pixel desktop and 375-pixel mobile layouts{" "}
            <em>deliberately</em>. No lazy auto-scaling. Mobile gets condensed heros, 44-pixel touch
            targets, no hover-only affordances, and where useful a sticky bottom CTA. Desktop gets
            multi-column grids, immersive full-width heros, and subtle hover-state polish. Tablet
            (768 pixels) is a graceful transition, not a broken middle state.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">
            Promptive versus prompt marketplaces
          </h2>
          <p>
            The clearest way to explain Promptive is by contrast. PromptBase, PromptHero, FlowGPT
            and AIPRM are libraries or marketplaces of pre-written prompts. You browse, you find one
            that sort of matches, you copy it, you tweak it for your case.
          </p>
          <p>
            Promptive never sells a template. Every prompt is written fresh for your inputs by the
            ten-agent pipeline. You aren't searching a library; you're commissioning a small studio.
            The trade-off: Promptive is slower (30–45 seconds for site mode, a few seconds for
            prompt mode) and gives you fewer options at once. What you get is specific to your
            project — no "AI photography prompt pack" left over on your desktop.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Pricing and free tier</h2>
          <p>
            Promptive Free gives you three prompts a month with no credit card. Promptive Pro
            ($9/mo) raises the ceiling to twenty prompts a month, priority queue and no watermarks.
            Promptive Max ($19/mo) is 100 prompts a month plus priority support. Vinted, wallpaper
            and Geometry Dash tools are unlimited on every plan — the counter only applies to master
            web prompts and site builds.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Who Promptive is for</h2>
          <p>
            <strong>Independent makers</strong> shipping side projects who want a proper design
            system, real copy and a shippable file — not another Bootstrap boilerplate. Promptive
            replaces two afternoons of wireframing and one evening of tuning prompts.
          </p>
          <p>
            <strong>Small agencies</strong> that pitch web work to clients on a tight timeline.
            Promptive's site mode lets you walk into a meeting with a real preview URL instead of a
            Figma frame. Then you export the ZIP, tune it in Cursor, and ship.
          </p>
          <p>
            <strong>Prompt engineering teams</strong> that need a system that respects design DNA
            (claymorphism versus brutalism versus glassmorphism, etc.) instead of "make it modern".
            Promptive bakes in the correct rules per style family and refuses to blend them.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">
            Was Promptive formerly PromptForge?
          </h2>
          <p>
            Yes. Promptive is the rebrand of the tool previously called PromptForge at
            promtforge.tech. The ten-agent studio, all presets, the Trackly video toolkit, your
            account and every saved prompt are identical. Only the domain and the wordmark changed,
            and the new site-build mode landed with the rebrand. Old promtforge.tech URLs
            308-redirect to promptive.pl, so every share link keeps working.
          </p>

          <h2 className="text-[22px] font-bold text-[#12294d] mt-8">Try Promptive</h2>
          <p>
            The best way to understand Promptive is to run it once. Go to{" "}
            <Link href="/new" className="underline">
              /new
            </Link>
            , describe a site in one sentence, pick "Build the site for me", and see what lands 45
            seconds later.
          </p>
          <div className="pt-4 flex gap-3 flex-wrap">
            <Link
              href="/new"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-white transition-all hover:brightness-110"
              style={{ background: "linear-gradient(135deg,#a855f7,#6d28d9)" }}
            >
              Open Promptive Web Builder →
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-[#12294d] bg-white border border-[#dbe7fa] hover:border-[#7a58ff] transition-all"
            >
              More Promptive guides
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
