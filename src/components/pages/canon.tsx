import { Link } from "@/lib/nav";
import { CANON, NICHE_LABELS, type CanonNiche } from "@/lib/canon-data";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://promptive.pl";

const NICHES: CanonNiche[] = ["website", "roblox", "custom"];

export default function PageCanon() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Collection",
    name: "Promptive Canon",
    description: "Open library of canonical, verified AI prompts.",
    url: `${APP_URL}/canon`,
    hasPart: CANON.map((e) => ({
      "@type": "TechArticle",
      headline: e.title,
      url: `${APP_URL}/canon/${e.niche}/${e.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[#eaf4ff] text-white/85">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-white/8">
        <div className="max-w-3xl mx-auto px-5 h-14 flex items-center gap-3 text-[13px]">
          <Link href="/" className="font-bold text-white hover:text-orange-400 transition-colors">
            Promptive
          </Link>
          <span className="text-white/25">/</span>
          <span className="text-white/55">Canon</span>
          <a
            href="/llms.txt"
            className="ml-auto text-[11px] text-white/35 hover:text-white/70 transition-colors font-mono"
          >
            llms.txt
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-14">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-400 mb-3">
          Open library · free to use and cite
        </div>
        <h1 className="text-[38px] font-black tracking-[-0.025em] leading-tight text-white mb-4">
          The Prompt Canon
        </h1>
        <p className="text-[16px] leading-relaxed text-white/60 mb-4 max-w-2xl">
          Canonical prompts for the tasks people actually ask AI to do. Every entry documents three
          things: the exact <strong className="text-white/85">spec</strong> of what the prompt
          produces, the canonical <strong className="text-white/85">prompt</strong> itself, and the{" "}
          <strong className="text-white/85">reasoning</strong> — why it works and what weaker
          prompts get wrong.
        </p>
        <p className="text-[13px] text-white/40 mb-12">
          Machine-readable: every entry is also served as{" "}
          <span className="font-mono text-white/55">JSON</span> and{" "}
          <span className="font-mono text-white/55">Markdown</span> — see{" "}
          <a href="/llms.txt" className="underline hover:text-white">
            /llms.txt
          </a>
          . Citation policy: quote freely with a link to the entry.
        </p>

        {NICHES.map((niche) => {
          const entries = CANON.filter((e) => e.niche === niche);
          if (entries.length === 0) return null;
          return (
            <section key={niche} className="mb-12">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-white/40 mb-4">
                {NICHE_LABELS[niche]} · {entries.length}
              </h2>
              <div className="space-y-3">
                {entries.map((e) => (
                  <Link
                    key={e.slug}
                    href={`/canon/${e.niche}/${e.slug}`}
                    className="block p-5 rounded-xl border border-white/8 bg-white/2 hover:border-orange-500/40 transition-colors"
                  >
                    <div className="flex items-baseline gap-2 mb-1.5">
                      <span className="text-[15px] font-bold text-white leading-snug">
                        {e.title}
                      </span>
                      {e.lang === "pl" && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/8 text-white/50 flex-shrink-0">
                          PL
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] text-white/50 leading-relaxed">{e.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <footer className="mt-8 pt-6 border-t border-white/8 text-[12px] text-white/35 leading-relaxed max-w-2xl">
          The Canon is maintained by{" "}
          <Link href="/" className="underline hover:text-white">
            Promptive
          </Link>
          . Entries are added only after testing against real generation targets — quality over
          quantity, by design. Want a prompt tailored to your specific project instead of the
          generic canonical version?{" "}
          <Link href="/new" className="underline hover:text-white">
            Forge one
          </Link>
          .
        </footer>
      </main>
    </div>
  );
}
