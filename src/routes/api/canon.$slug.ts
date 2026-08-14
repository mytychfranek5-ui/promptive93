import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { getEntry, entryToMarkdown } from "@/lib/canon-data";

async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) {
    return Response.json({ error: "Unknown canon entry." }, { status: 404 });
  }

  const wantsMd =
    new URL(request.url).searchParams.get("format") === "md" ||
    request.headers.get("accept")?.includes("text/markdown");

  if (wantsMd) {
    return new Response(entryToMarkdown(entry), {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return Response.json(entry, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export const Route = createFileRoute("/api/canon/$slug")({
  server: {
    handlers: {
      GET: ({ request, params }) =>
        GET(request as NextRequest, { params: Promise.resolve(params) } as never),
    },
  },
});
