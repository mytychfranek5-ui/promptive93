import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { Resend } from "resend";
import { generateCode, createVerificationToken } from "@/lib/verification-store";
import { verificationEmailHtml } from "@/lib/email/templates";

function cleanKey(raw: string | undefined): string {
  // Keep only printable ASCII — strips BOM (U+FEFF) and any other invisible chars
  return (raw ?? "").replace(/[^ -~]/g, "").trim();
}

async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();

    if (!email || !name) {
      return NextResponse.json({ error: "Email and name are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const code = generateCode();
    const token = createVerificationToken(email, code, name);

    const resend = new Resend(cleanKey(process.env.RESEND_API_KEY));
    const fromName = cleanKey(process.env.RESEND_FROM_NAME) || "Promptive AI";
    const fromEmail = cleanKey(process.env.RESEND_FROM_EMAIL) || "onboarding@resend.dev";
    const FROM = `${fromName} <${fromEmail}>`;

    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      subject: `${code} — your Promptive AI verification code`,
      html: verificationEmailHtml(name, code),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: `Resend error: ${error.message || JSON.stringify(error)}` },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, token });
  } catch (err) {
    console.error("Send-code error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/auth/send-code")({
  server: {
    handlers: {
      POST: ({ request, params }) => POST(request as NextRequest),
    },
  },
});
