import { createFileRoute } from "@tanstack/react-router";
import { NextResponse, type NextRequest } from "@/lib/next-server";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

function cleanKey(raw: string | undefined): string {
  return (raw ?? "").replace(/[^ -~]/g, "").trim();
}

interface SalesInquiryPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country?: string;
  companyName?: string;
  jobRole?: string;
  budget?: string;
  timeline?: string;
  companySize?: string;
  solutionType?: string[];
  proposalDetails?: string;
  preferredChannel?: string;
}

async function POST(req: NextRequest) {
  try {
    const payload: SalesInquiryPayload = await req.json();

    if (!payload.firstName || !payload.lastName || !payload.email) {
      return NextResponse.json(
        { error: "First name, last name, and email are required." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // 1. Try persisting to Supabase table `sales_inquiries`
    try {
      const { error: dbError } = await supabase.from("sales_inquiries").insert([
        {
          first_name: payload.firstName,
          last_name: payload.lastName,
          email: payload.email,
          phone: payload.phone || null,
          country: payload.country || null,
          company_name: payload.companyName || null,
          job_role: payload.jobRole || null,
          budget: payload.budget || null,
          timeline: payload.timeline || null,
          company_size: payload.companySize || null,
          solution_type: payload.solutionType?.length ? payload.solutionType.join(", ") : null,
          proposal_details: payload.proposalDetails || null,
          preferred_channel: payload.preferredChannel || "Email",
          created_at: new Date().toISOString(),
        },
      ]);

      if (dbError) {
        console.warn("[Contact Sales] Supabase insert notice:", dbError.message);
      } else {
        console.log("[Contact Sales] Successfully inserted proposal into Supabase.");
      }
    } catch (supabaseErr) {
      console.warn("[Contact Sales] Supabase connection notice:", supabaseErr);
    }

    // 2. Send unified email to fmwebss@gmail.com
    const targetEmail = "fmwebss@gmail.com";
    const resendApiKey = cleanKey(process.env.RESEND_API_KEY);

    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey);
        const fromName = cleanKey(process.env.RESEND_FROM_NAME) || "Promptive Sales";
        const fromEmail = cleanKey(process.env.RESEND_FROM_EMAIL) || "onboarding@resend.dev";
        const FROM = `${fromName} <${fromEmail}>`;

        const html = `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 24px; background-color: #09090b; color: #f4f4f5; border-radius: 12px; border: 1px solid #27272a;">
            <div style="border-bottom: 1px solid #27272a; padding-bottom: 16px; margin-bottom: 24px;">
              <span style="background: #fbbf24; color: #09090b; font-weight: 800; font-size: 11px; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; letter-spacing: 1px;">New Enterprise Sales Proposal</span>
              <h2 style="color: #ffffff; margin: 12px 0 4px 0; font-size: 22px;">Proposal from ${payload.firstName} ${payload.lastName}</h2>
              <p style="color: #a1a1aa; margin: 0; font-size: 14px;">Submitted via Promptive AI Contact Sales Portal</p>
            </div>

            <!-- STEP 1: CONTACT & COMPANY DETAILS -->
            <div style="background: #18181b; padding: 18px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #27272a;">
              <h3 style="color: #fbbf24; font-size: 13px; margin-top: 0; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;">👤 Step 1: Contact & Company Profile</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #e4e4e7;">
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa; width: 140px;">Full Name:</td>
                  <td style="padding: 6px 0; font-weight: 600;">${payload.firstName} ${payload.lastName}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Business Email:</td>
                  <td style="padding: 6px 0; font-weight: 600;"><a href="mailto:${payload.email}" style="color: #60a5fa; text-decoration: none;">${payload.email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Phone Number:</td>
                  <td style="padding: 6px 0;">${payload.phone || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Country / Region:</td>
                  <td style="padding: 6px 0;">${payload.country || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Company Name:</td>
                  <td style="padding: 6px 0; font-weight: 600; color: #ffffff;">${payload.companyName || "Not provided"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Job Role / Title:</td>
                  <td style="padding: 6px 0;">${payload.jobRole || "Not provided"}</td>
                </tr>
              </table>
            </div>

            <!-- STEP 2: PROPOSAL & PROJECT SCOPE -->
            <div style="background: #18181b; padding: 18px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #27272a;">
              <h3 style="color: #fbbf24; font-size: 13px; margin-top: 0; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px;">💼 Step 2: Sales Proposal & Requirements</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #e4e4e7;">
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa; width: 140px;">Estimated Budget:</td>
                  <td style="padding: 6px 0; font-weight: 700; color: #34d399;">${payload.budget || "Not specified"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Target Timeline:</td>
                  <td style="padding: 6px 0;">${payload.timeline || "Not specified"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Company Size:</td>
                  <td style="padding: 6px 0;">${payload.companySize || "Not specified"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Solutions Needed:</td>
                  <td style="padding: 6px 0;">${payload.solutionType?.length ? payload.solutionType.join(", ") : "General Enterprise Inquiry"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #a1a1aa;">Preferred Contact:</td>
                  <td style="padding: 6px 0;">${payload.preferredChannel || "Email"}</td>
                </tr>
              </table>

              <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #27272a;">
                <p style="color: #a1a1aa; font-size: 12px; margin-bottom: 6px; text-transform: uppercase;">Proposal Scope & Message:</p>
                <div style="background: #09090b; padding: 14px; border-radius: 6px; font-size: 13px; line-height: 1.6; color: #f4f4f5; white-space: pre-wrap; border: 1px solid #27272a;">
                  ${payload.proposalDetails || "No additional proposal text provided."}
                </div>
              </div>
            </div>

            <div style="text-align: center; color: #71717a; font-size: 12px; border-top: 1px solid #27272a; padding-top: 16px; margin-top: 24px;">
              Promptive AI Enterprise Sales Portal — <a href="https://promptive.pl" style="color: #fbbf24; text-decoration: none;">promptive.pl</a>
            </div>
          </div>
        `;

        await resend.emails.send({
          from: FROM,
          to: targetEmail,
          subject: `[Promptive Sales] Proposal from ${payload.companyName || payload.firstName} (${payload.budget || "Enterprise"})`,
          html,
        });

        console.log(`[Contact Sales] Successfully dispatched Resend email to ${targetEmail}`);
      } catch (resendErr) {
        console.error("[Contact Sales] Resend error:", resendErr);
      }
    } else {
      console.log(
        `[Contact Sales] RESEND_API_KEY not set. Logged inquiry for ${payload.email} to ${targetEmail}`,
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Proposal submitted successfully! Our sales team will reach out shortly.",
    });
  } catch (err) {
    console.error("[Contact Sales] Error handling proposal submission:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const Route = createFileRoute("/api/contact-sales")({
  server: {
    handlers: {
      POST: ({ request }) => POST(request as NextRequest),
    },
  },
});
