export function verificationEmailHtml(name: string, code: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#eaf4ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:40px auto;padding:0 20px">
    <tr><td>
      <!-- Header -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#ec4899,#6366f1,#6366f1);border-radius:16px 16px 0 0;padding:2px">
        <tr><td style="background:#eef5ff;border-radius:14px 14px 0 0;padding:32px;text-align:center">
          <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:8px">
            <div style="width:36px;height:36px;background:linear-gradient(135deg,#ec4899,#6366f1);border-radius:10px;display:inline-flex;align-items:center;justify-content:center">
              <span style="color:white;font-size:18px;font-weight:800">PF</span>
            </div>
            <span style="color:white;font-size:18px;font-weight:700">Promptive AI</span>
          </div>
        </td></tr>
      </table>

      <!-- Body -->
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#eef5ff;padding:32px;border-radius:0 0 16px 16px">
        <tr><td>
          <p style="color:rgba(255,255,255,0.5);font-size:13px;margin:0 0 4px">Hey ${name},</p>
          <h1 style="color:white;font-size:22px;font-weight:700;margin:0 0 12px;letter-spacing:-0.02em">Your verification code</h1>
          <p style="color:rgba(255,255,255,0.5);font-size:14px;line-height:1.6;margin:0 0 28px">
            Enter this code to complete your Promptive AI account setup:
          </p>

          <!-- Code -->
          <div style="background:rgba(236,72,153,0.08);border:1px solid rgba(236,72,153,0.2);border-radius:12px;padding:24px;text-align:center;margin-bottom:28px">
            <div style="font-size:40px;font-weight:800;letter-spacing:12px;color:white;font-variant-numeric:tabular-nums">${code}</div>
            <div style="color:rgba(255,255,255,0.3);font-size:12px;margin-top:8px">Expires in 10 minutes</div>
          </div>

          <p style="color:rgba(255,255,255,0.35);font-size:12px;line-height:1.6;margin:0 0 24px">
            If you didn't request this code, you can safely ignore this email.
          </p>

          <hr style="border:none;border-top:1px solid rgba(255,255,255,0.06);margin:24px 0">
          <p style="color:rgba(255,255,255,0.2);font-size:11px;text-align:center;margin:0">
            Promptive AI — Generate World-Class Website Prompts
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export function welcomeEmailHtml(name: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#eaf4ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:40px auto;padding:0 20px">
    <tr><td>
      <table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#ec4899,#6366f1,#6366f1);border-radius:16px 16px 0 0;padding:2px">
        <tr><td style="background:#eef5ff;border-radius:14px 14px 0 0;padding:32px;text-align:center">
          <div style="color:white;font-size:18px;font-weight:700">Promptive AI</div>
        </td></tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="background:#eef5ff;padding:32px;border-radius:0 0 16px 16px">
        <tr><td>
          <h1 style="color:white;font-size:22px;font-weight:700;margin:0 0 12px;letter-spacing:-0.02em">Welcome, ${name}</h1>
          <p style="color:rgba(255,255,255,0.5);font-size:14px;line-height:1.7;margin:0 0 20px">
            Your account is ready. You now have access to <strong style="color:white">3 free AI-generated website prompts</strong> per month — created by 10 specialized AI agents working together.
          </p>

          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:12px;padding:20px;margin-bottom:24px">
            <div style="color:rgba(255,255,255,0.7);font-size:13px;font-weight:600;margin-bottom:12px">What you can do with Promptive:</div>
            <div style="color:rgba(255,255,255,0.45);font-size:13px;line-height:1.8">
              • Describe any website in one sentence<br>
              • Choose from 21 curated style presets<br>
              • Get a 5,000–15,000 word expert Claude Code prompt<br>
              • Download & use instantly in Claude Code
            </div>
          </div>

          <div style="text-align:center;margin:28px 0">
            <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/new"
              style="display:inline-block;background:linear-gradient(135deg,#ec4899,#6366f1);color:white;text-decoration:none;font-weight:600;font-size:14px;padding:12px 28px;border-radius:10px">
              Generate Your First Prompt →
            </a>
          </div>

          <div style="background:rgba(236,72,153,0.06);border:1px solid rgba(236,72,153,0.15);border-radius:10px;padding:16px;margin-bottom:24px">
            <div style="color:rgba(236,72,153,0.9);font-size:12px;font-weight:600;margin-bottom:6px">UPGRADE TO PRO</div>
            <div style="color:rgba(255,255,255,0.4);font-size:12px;line-height:1.6">
              Get 20 prompts/month, all 21 style presets, advanced graphics mode, and priority generation for just <strong style="color:white">39.99 PLN/month</strong>.
            </div>
          </div>

          <hr style="border:none;border-top:1px solid rgba(255,255,255,0.06);margin:24px 0">
          <p style="color:rgba(255,255,255,0.2);font-size:11px;text-align:center;margin:0">
            Promptive AI — Generate World-Class Website Prompts<br>
            <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/pricing" style="color:rgba(236,72,153,0.6);text-decoration:none">View pricing</a> ·
            <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}" style="color:rgba(236,72,153,0.6);text-decoration:none">Open app</a>
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}
