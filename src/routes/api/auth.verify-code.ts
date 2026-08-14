import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { Resend } from "resend";
import { verifyVerificationToken } from "@/lib/verification-store";
import { welcomeEmailHtml } from "@/lib/email/templates";

function cleanKey(raw: string | undefined): string {
  // Keep only printable ASCII — strips BOM (U+FEFF) and any other invisible chars
  return (raw ?? "").replace(/[^ -~]/g, "").trim();
}

async function POST(req: NextRequest) {
  try {
    const { token, code } = await req.json();

    if (!token || !code) {
      return NextResponse.json({ error: "Token and code are required" }, { status: 400 });
    }

    const result = verifyVerificationToken(token, code);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    // Extract email from token payload (already verified above)
    const payloadJson = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString());

    // Send welcome email (fire-and-forget)
    const resend = new Resend(cleanKey(process.env.RESEND_API_KEY));
    const FROM = `${process.env.RESEND_FROM_NAME || "Promptive AI"} <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`;
    resend.emails
      .send({
        from: FROM,
        to: payloadJson.e,
        subject: `Welcome to Promptive AI, ${result.name}! 🚀`,
        html: welcomeEmailHtml(result.name || "there"),
      })
      .catch(console.error);

    return NextResponse.json({ ok: true, name: result.name });
  } catch (err) {
    console.error("Verify-code error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/auth/verify-code")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
