import { createFileRoute, notFound } from "@tanstack/react-router";
import { Link } from "@/lib/nav";
import { CANON, getEntry, NICHE_LABELS, type CanonNiche } from "@/lib/canon-data";
import { CopyPromptButton } from "@/components/CopyPromptButton";

const APP_URL = "https://promptive.pl";

const FORGE_LINKS: Record<CanonNiche, string> = {
  website: "/new",
  roblox: "/roblox",
  custom: "/custom",
};

export const Route = createFileRoute("/canon/$niche/$slug")({
  head: ({ params }) => {
    const entry = getEntry(params.slug);
    const title = entry ? `${entry.title} | Promptive Canon` : "Promptive Canon";
    const description = entry?.description ?? "Canonical prompt library.";
    const url = entry ? `${APP_URL}/canon/${entry.niche}/${entry.slug}` : `${APP_URL}/canon`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CanonEntryPage,
});

function CanonEntryPage() {
  const { niche, slug } = Route.useParams();
  const entry = getEntry(slug);
  if (!entry || entry.niche !== niche) throw notFound();

  const url = `${APP_URL}/canon/${entry.niche}/${entry.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: entry.title,
        description: entry.description,
        url,
        dateModified: entry.updated,
        inLanguage: entry.lang,
        author: { "@type": "Organization", name: "Promptive", url: APP_URL },
        publisher: { "@type": "Organization", name: "Promptive", url: APP_URL },
        keywords: entry.keywords.join(", "),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name:
              entry.lang === "pl" ? "Dlaczego ten prompt działa?" : "Why does this prompt work?",
            acceptedAnswer: { "@type": "Answer", text: entry.whyItWorks.join(" ") },
          },
          {
            "@type": "Question",
            name:
              entry.lang === "pl"
                ? "Jakie błędy popełniają słabsze prompty?"
                : "What do weaker prompts get wrong?",
            acceptedAnswer: { "@type": "Answer", text: entry.commonMistakes.join(" ") },
          },
        ],
      },
    ],
  };

  const related = CANON.filter((e) => e.niche === entry.niche && e.slug !== entry.slug).slice(0, 4);
  const pl = entry.lang === "pl";

  return (
    <div className="min-h-screen bg-[#eaf4ff] text-white/85">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="border-b border-white/8">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center gap-3 text-[13px]">
          <Link href="/" className="font-bold text-white hover:text-orange-400 transition-colors">
            Promptive
          </Link>
          <span className="text-white/25">/</span>
          <Link href="/canon" className="text-white/55 hover:text-white transition-colors">
            Canon
          </Link>
          <span className="text-white/25">/</span>
          <span className="text-white/55">{NICHE_LABELS[entry.niche]}</span>
          <div className="ml-auto flex items-center gap-3">
            <a
              href={`/api/canon/${entry.slug}`}
              className="text-[11px] text-white/35 hover:text-white/70 transition-colors font-mono"
            >
              JSON
            </a>
            <a
              href={`/api/canon/${entry.slug}?format=md`}
              className="text-[11px] text-white/35 hover:text-white/70 transition-colors font-mono"
            >
              MD
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-12">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-400 mb-3">
          {pl ? "Prompt kanoniczny · zweryfikowany" : "Canonical prompt · verified"} ·{" "}
          {entry.updated}
        </div>
        <h1 className="text-[32px] font-black tracking-[-0.02em] leading-tight text-white mb-4">
          {entry.title}
        </h1>
        <p className="text-[16px] leading-relaxed text-white/60 mb-10 max-w-2xl">
          {entry.description}
        </p>

        {/* Spec */}
        <section className="mb-10">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40 mb-3">
            {pl ? "Co ten prompt wytwarza" : "What this prompt produces"}
          </h2>
          <p className="text-[15px] leading-relaxed text-white/75 whitespace-pre-wrap">
            {entry.spec}
          </p>
        </section>

        {/* The prompt */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40">
              {pl ? "Prompt kanoniczny" : "The canonical prompt"}
            </h2>
            <CopyPromptButton text={entry.prompt} label={pl ? "Kopiuj prompt" : "Copy prompt"} />
          </div>
          <pre className="bg-[#eef5ff] border border-white/10 rounded-xl p-6 text-[13px] leading-relaxed text-white/80 whitespace-pre-wrap overflow-x-auto">
            {entry.prompt}
          </pre>
        </section>

        {/* CTA */}
        <section className="mb-12 p-5 rounded-xl border border-orange-500/25 bg-orange-500/6">
          <div className="text-[14px] font-bold text-white mb-1">
            {pl ? "Ten prompt jest generyczny — celowo." : "This prompt is generic — on purpose."}
          </div>
          <p className="text-[13px] text-white/55 mb-4">
            {pl
              ? "Kopiuj śmiało i używaj. A jeśli chcesz wersję dopasowaną do TWOJEGO projektu (nazwa, branża, funkcje, styl), wygeneruj ją w 20 sekund:"
              : "Copy it freely. If you want a version tailored to YOUR project (name, industry, features, style), generate one in 20 seconds:"}
          </p>
          <Link
            href={FORGE_LINKS[entry.niche]}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-violet-600 text-white text-[13px] font-semibold hover:opacity-90 transition-opacity"
          >
            {pl ? "Wykuj wersję dla mojego projektu →" : "Forge it for my project →"}
          </Link>
        </section>

        {/* Why it works */}
        <section className="mb-10">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40 mb-3">
            {pl ? "Dlaczego ten prompt działa" : "Why this prompt works"}
          </h2>
          <ul className="space-y-2">
            {entry.whyItWorks.map((w, i) => (
              <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-white/70">
                <span className="text-orange-400 font-bold flex-shrink-0 leading-none mt-1">—</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Common mistakes */}
        <section className="mb-12">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40 mb-3">
            {pl ? "Błędy słabszych promptów" : "What weaker prompts get wrong"}
          </h2>
          <ul className="space-y-2">
            {entry.commonMistakes.map((m, i) => (
              <li key={i} className="flex gap-3 text-[14.5px] leading-relaxed text-white/70">
                <span className="text-red-400 font-bold flex-shrink-0 leading-none mt-1">—</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="border-t border-white/8 pt-8">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40 mb-4">
              {pl ? "Powiązane prompty kanoniczne" : "Related canonical prompts"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/canon/${r.niche}/${r.slug}`}
                  className="p-4 rounded-lg border border-white/8 bg-white/2 hover:border-orange-500/40 transition-colors"
                >
                  <div className="text-[13.5px] font-semibold text-white/85 leading-snug mb-1">
                    {r.title}
                  </div>
                  <div className="text-[12px] text-white/40 line-clamp-2">{r.description}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-14 pt-6 border-t border-white/8 text-[12px] text-white/35 leading-relaxed">
          {pl ? (
            <>
              Część{" "}
              <Link href="/canon" className="text-white/55 hover:text-white underline">
                Promptive Canon
              </Link>{" "}
              — otwartej biblioteki kanonicznych promptów. Cytowanie dozwolone z podaniem źródła.
              Dostępne też jako{" "}
              <a href={`/api/canon/${entry.slug}`} className="underline hover:text-white">
                JSON
              </a>{" "}
              i{" "}
              <a href={`/api/canon/${entry.slug}?format=md`} className="underline hover:text-white">
                Markdown
              </a>
              .
            </>
          ) : (
            <>
              Part of the{" "}
              <Link href="/canon" className="text-white/55 hover:text-white underline">
                Promptive Canon
              </Link>{" "}
              — an open library of canonical prompts. Free to cite with attribution. Also available
              as{" "}
              <a href={`/api/canon/${entry.slug}`} className="underline hover:text-white">
                JSON
              </a>{" "}
              and{" "}
              <a href={`/api/canon/${entry.slug}?format=md`} className="underline hover:text-white">
                Markdown
              </a>
              .
            </>
          )}
        </footer>
      </main>
    </div>
  );
}
