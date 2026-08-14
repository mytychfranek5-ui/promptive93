import crypto from "crypto";

const CODE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function secret(): string {
  return process.env.RESEND_API_KEY || process.env.NEXTAUTH_SECRET || "pf-verify-fallback";
}

export function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/** Creates a stateless HMAC-signed token — no server-side storage needed. */
export function createVerificationToken(email: string, code: string, name: string): string {
  const payload = Buffer.from(
    JSON.stringify({ e: email.toLowerCase(), c: code, n: name, x: Date.now() + CODE_TTL_MS }),
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

/** Verifies the signed token and checks the 6-digit code the user entered. */
export function verifyVerificationToken(
  token: string,
  inputCode: string,
): { ok: boolean; name?: string; error?: string } {
  try {
    const dot = token.lastIndexOf(".");
    if (dot < 1) return { ok: false, error: "Invalid token." };
    const payload = token.slice(0, dot);
    const sig = token.slice(dot + 1);

    const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
    if (sig !== expected) return { ok: false, error: "Invalid token." };

    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (Date.now() > data.x) return { ok: false, error: "Code expired. Please request a new one." };
    if (data.c !== inputCode.trim()) return { ok: false, error: "Invalid code. Please try again." };

    return { ok: true, name: data.n };
  } catch {
    return { ok: false, error: "Invalid token." };
  }
}
