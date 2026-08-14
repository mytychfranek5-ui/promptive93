import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Toaster } from "react-hot-toast";
import { AuthModal } from "@/components/ui/AuthModal";
import { PlanGateModal } from "@/components/ui/PlanGateModal";
import { reportLovableError } from "../lib/lovable-error-reporting";

const SITE_URL = "https://promptive.pl";
const DEFAULT_OG_IMAGE = `${SITE_URL}/clay-hero.png`;
const BRAND = "Promptive";
const BRAND_LONG = "Promptive AI";
const TAGLINE =
  "Multi-agent AI prompt studio. Generate production-grade prompts for Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor and Cursor Studio — one workspace, ten agents, one subscription.";

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_LONG,
  alternateName: ["Promptive", "Promptive.pl", "Promptive Prompt Studio"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/favicon.png`,
    width: 512,
    height: 512,
  },
  image: DEFAULT_OG_IMAGE,
  description:
    "Promptive AI is a multi-agent prompt studio for makers, marketers and developers. Generates production-grade prompts for Claude Code, Lovable, ChatGPT, Google AI Studio, Cursor, Bolt, v0, Cursor Studio and other AI tools.",
  slogan: "Write prompts like a pro.",
  foundingDate: "2026",
  knowsAbout: [
    "AI prompt engineering",
    "Claude Code prompt design",
    "Lovable prompts",
    "ChatGPT prompt generator",
    "GPT-4o prompt engineering",
    "Google AI Studio prompts",
    "Gemini 2.5 Pro prompts",
    "Cursor IDE prompts",
    "Cursor game blueprints",
    "Vinted listing optimization",
    "AI copywriting",
    "generative artificial intelligence",
    "prompt library management",
    "multi-agent orchestration",
  ],
  knowsLanguage: ["en", "pl", "de", "fr", "es", "it", "nl"],
  sameAs: [
    "https://twitter.com/promptforgeai",
    "https://github.com/mytychfranek5-ui/promptforge-desktop",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@promptive.pl",
    contactType: "customer support",
    availableLanguage: ["Polish", "English"],
  },
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND_LONG,
  alternateName: "Promptive",
  url: SITE_URL,
  inLanguage: ["en-US", "pl-PL", "de-DE", "fr-FR", "es-ES", "it-IT", "nl-NL"],
  description: TAGLINE,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/canon?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#ec4899" },
      { name: "color-scheme", content: "light dark" },
      { name: "application-name", content: BRAND_LONG },
      { name: "apple-mobile-web-app-title", content: BRAND },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "format-detection", content: "telephone=no" },
      { name: "referrer", content: "strict-origin-when-cross-origin" },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "author", content: BRAND_LONG },
      { name: "publisher", content: BRAND_LONG },
      { name: "generator", content: "Promptive" },
      { name: "geo.region", content: "PL" },
      { name: "geo.placename", content: "Poland" },

      { property: "og:site_name", content: BRAND_LONG },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "pl_PL" },
      { property: "og:locale:alternate", content: "de_DE" },
      { property: "og:locale:alternate", content: "fr_FR" },
      { property: "og:locale:alternate", content: "es_ES" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Promptive AI — multi-agent prompt studio" },

      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@promptforgeai" },
      { name: "twitter:creator", content: "@promptforgeai" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:domain", content: "promptive.pl" },

      // Placeholders — fill in the actual verification tokens per property
      { name: "msvalidate.01", content: "" },
      { name: "yandex-verification", content: "" },
      { name: "p:domain_verify", content: "" },
      { name: "facebook-domain-verification", content: "" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "256x256" },
      { rel: "shortcut icon", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "preconnect", href: "https://fonts.googleapis.com", crossOrigin: "" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Promptive AI Updates",
        href: "/rss.xml",
      },
      { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en-US", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en-GB", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "pl-PL", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "de-DE", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "fr-FR", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "es-ES", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
      { rel: "me", href: "mailto:hello@promptive.pl" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORGANIZATION_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(WEBSITE_JSONLD),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <AuthModal />
      <PlanGateModal />
      <Toaster position="bottom-right" toastOptions={{ duration: 3000 }} />
    </QueryClientProvider>
  );
}
