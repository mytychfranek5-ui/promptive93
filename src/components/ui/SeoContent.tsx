"use client";

// SEO / AEO content block. Rendered at the bottom of tool pages so both
// Googlebot and AI crawlers (ChatGPT browsing, Perplexity, Claude, Gemini,
// Bing Copilot) get substantial, indexable text content. Uses semantic tags
// (article, section, h2/h3), a real FAQ (mirrored into JSON-LD by the route),
// and NO client-only rendering — it must be visible in the server-rendered
// HTML.

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoContentProps {
  /** H2 heading for the whole block. */
  heading: string;
  /** 2–4 short intro paragraphs describing the tool for search engines and AI. */
  intro: string[];
  /** Optional feature list — becomes a UL. */
  features?: string[];
  /** Optional step-by-step "How it works" — becomes an OL and is mirrored into HowTo JSON-LD by the route. */
  howTo?: { name: string; steps: { name: string; text: string }[] };
  /** FAQ pairs — becomes DL and is mirrored into FAQPage JSON-LD by the route. */
  faqs: SeoFaq[];
  /** Optional related-links block. */
  relatedLinks?: { href: string; label: string; hint?: string }[];
}

export function SeoContent({
  heading,
  intro,
  features,
  howTo,
  faqs,
  relatedLinks,
}: SeoContentProps) {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-14 text-white/75">
      <section aria-labelledby="seo-heading" className="mb-10">
        <h2
          id="seo-heading"
          className="text-[24px] sm:text-[28px] font-black tracking-[-0.03em] text-white mb-4"
        >
          {heading}
        </h2>
        <div className="space-y-4 text-[14.5px] leading-relaxed">
          {intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {features && features.length > 0 && (
        <section aria-labelledby="seo-features" className="mb-10">
          <h3
            id="seo-features"
            className="text-[15px] font-bold uppercase tracking-[0.09em] text-white/45 mb-3"
          >
            What you get
          </h3>
          <ul className="list-disc list-outside pl-5 space-y-1.5 text-[14px] leading-relaxed">
            {features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      {howTo && (
        <section aria-labelledby="seo-howto" className="mb-10">
          <h3
            id="seo-howto"
            className="text-[15px] font-bold uppercase tracking-[0.09em] text-white/45 mb-3"
          >
            How it works
          </h3>
          <ol className="list-decimal list-outside pl-5 space-y-3 text-[14px] leading-relaxed">
            {howTo.steps.map((s, i) => (
              <li key={i}>
                <strong className="text-white/95">{s.name}.</strong> {s.text}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-labelledby="seo-faq" className="mb-10">
        <h3
          id="seo-faq"
          className="text-[15px] font-bold uppercase tracking-[0.09em] text-white/45 mb-4"
        >
          Frequently asked questions
        </h3>
        <dl className="space-y-5">
          {faqs.map((f, i) => (
            <div key={i}>
              <dt className="text-[14.5px] font-semibold text-white/95 mb-1.5">{f.q}</dt>
              <dd className="text-[14px] leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {relatedLinks && relatedLinks.length > 0 && (
        <section aria-labelledby="seo-related">
          <h3
            id="seo-related"
            className="text-[15px] font-bold uppercase tracking-[0.09em] text-white/45 mb-3"
          >
            Related tools
          </h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {relatedLinks.map((l, i) => (
              <li key={i}>
                <a
                  href={l.href}
                  className="block rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] px-4 py-3 transition-colors"
                >
                  <span className="block text-[13.5px] font-semibold text-white/90">{l.label}</span>
                  {l.hint && (
                    <span className="block text-[12px] text-white/50 mt-0.5">{l.hint}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

/** Build FAQPage JSON-LD from an SeoFaq[] — plug into route `scripts`. */
export function buildFaqJsonLd(faqs: SeoFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Build HowTo JSON-LD from a howTo object — plug into route `scripts`. */
export function buildHowToJsonLd(howTo: NonNullable<SeoContentProps["howTo"]>) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howTo.name,
    step: howTo.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

/** Build BreadcrumbList JSON-LD. */
export function buildBreadcrumbJsonLd(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}
