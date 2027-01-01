import { Resend } from "resend";
import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Silently ignore basic automated spam submissions filling the hidden field
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const company = typeof body?.company === "string" ? body.company.trim().slice(0, 120) : "";
    const service = typeof body?.service === "string" ? body.service.trim().slice(0, 120) : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || name.length > 120) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email) || email.length > 180) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        {
          success: false,
          error: "Please share a short summary of your project (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          success: false,
          error: `Email service is temporarily unavailable. Please email ${SITE.email} directly.`,
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || SITE.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "BIZENIX <aditya@bizenix.in>";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = company ? escapeHtml(company) : "Not provided";
    const safeService = service ? escapeHtml(service) : "General Enquiry";
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

    // Internal notification to BIZENIX
    const adminResult = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email,
      subject: `New Inquiry: ${name} (${service || "General"})`,
      html: `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;padding:32px;background:#09090B;color:#FAFAFA;border-radius:12px;border:1px solid #27272A;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#A78BFA;">BIZENIX Project Enquiry</p>
        <h1 style="margin:0 0 28px;font-size:24px;font-weight:600;">New enquiry from ${safeName}</h1>

        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
          <tr><td style="padding:8px 0;color:#A1A1AA;width:130px;">Name</td><td style="padding:8px 0;color:#FAFAFA;">${safeName}</td></tr>
          <tr><td style="padding:8px 0;color:#A1A1AA;">Email</td><td style="padding:8px 0;color:#FAFAFA;">${safeEmail}</td></tr>
          <tr><td style="padding:8px 0;color:#A1A1AA;">Company</td><td style="padding:8px 0;color:#FAFAFA;">${safeCompany}</td></tr>
          <tr><td style="padding:8px 0;color:#A1A1AA;">Service Interest</td><td style="padding:8px 0;color:#FAFAFA;">${safeService}</td></tr>
        </table>

        <hr style="margin:24px 0;border:none;border-top:1px solid #27272A;"/>

        <h2 style="margin:0 0 12px;font-size:14px;text-transform:uppercase;letter-spacing:0.12em;color:#A1A1AA;">Project Details</h2>
        <p style="margin:0;font-size:15px;line-height:1.7;color:#E4E4E7;">${safeMessage}</p>

        <hr style="margin:28px 0 16px;border:none;border-top:1px solid #27272A;"/>
        <p style="margin:0;font-size:12px;color:#71717A;">Sent via ${SITE.url}/contact</p>
      </div>
      `,
    });

    if (adminResult.error) {
      console.error("Resend admin notification error:", adminResult.error);
      return NextResponse.json(
        {
          success: false,
          error: `Unable to send your message right now. Please email ${SITE.email} directly.`,
        },
        { status: 500 }
      );
    }

    // Acknowledgement email to the sender (non-fatal if it fails after internal send succeeded)
    const ackResult = await resend.emails.send({
      from: fromEmail,
      to: [email],
      replyTo: recipientEmail,
      subject: "We received your enquiry | BIZENIX",
      html: `
      <div style="max-width:640px;margin:auto;background:#09090B;color:#FAFAFA;font-family:Arial,sans-serif;border-radius:16px;overflow:hidden;border:1px solid #27272A;">
        <div style="padding:36px 40px;border-bottom:1px solid #27272A;">
          <p style="margin:0;font-size:20px;font-weight:700;letter-spacing:0.12em;color:#FAFAFA;">BIZENIX</p>
          <p style="margin:6px 0 0;font-size:13px;color:#A1A1AA;">${SITE.tagline}</p>
        </div>

        <div style="padding:36px 40px;">
          <h2 style="margin:0 0 16px;font-size:20px;font-weight:600;">Hi ${safeName},</h2>

          <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#D4D4D8;">
            Thank you for reaching out to <strong>BIZENIX</strong>. We&rsquo;ve received your enquiry regarding <strong>${safeService}</strong>.
          </p>

          <div style="margin:28px 0;padding:20px 24px;border-radius:12px;background:#101014;border:1px solid #27272A;">
            <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A78BFA;">What happens next</p>
            <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#D4D4D8;">1. We review your requirements and goals.</p>
            <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#D4D4D8;">2. If helpful, we suggest a brief discovery conversation.</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#D4D4D8;">3. You receive a clear, tailored response within 24 hours.</p>
          </div>

          <p style="margin:0 0 24px;font-size:14px;line-height:1.7;color:#A1A1AA;">
            If you want to share extra context or links, simply reply to this email.
          </p>

          <p style="margin:0;font-size:14px;line-height:1.6;color:#FAFAFA;">
            <strong>${SITE.founder.name}</strong><br/>
            <span style="color:#A1A1AA;">${SITE.founder.role}, ${SITE.name}</span>
          </p>
        </div>

        <div style="padding:20px 40px;background:#101014;border-top:1px solid #27272A;font-size:12px;color:#71717A;">
          <a href="${SITE.url}" style="color:#A78BFA;text-decoration:none;">bizenix.adityachandiramani.in</a> &middot; ${SITE.descriptor}
        </div>
      </div>
      `,
    });

    if (ackResult.error) {
      console.error("Resend acknowledgement email error:", ackResult.error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: `Something went wrong. Please email ${SITE.email} directly.`,
      },
      { status: 500 }
    );
  }
}
