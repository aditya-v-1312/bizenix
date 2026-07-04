import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, company, message } = await req.json();

    await resend.emails.send({
      from: "BIZENIX <aditya@bizenix.in>",
      to: ["aditya@bizenix.in"],
      replyTo: email,
      subject: `🚀 New Inquiry from ${name}`,

      html: `
      <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;padding:30px;background:#111;color:#fff;border-radius:12px;">

        <h1 style="margin-bottom:30px;">
          🚀 New Project Inquiry
        </h1>

        <p><strong>Name</strong><br>${name}</p>

        <p><strong>Email</strong><br>${email}</p>

        <p><strong>Company</strong><br>${company || "Not Provided"}</p>

        <hr style="margin:30px 0;border-color:#333"/>

        <h3>Project Details</h3>

        <p style="line-height:1.7;">
          ${message.replace(/\n/g, "<br>")}
        </p>

        <hr style="margin:30px 0;border-color:#333"/>

        <p style="color:#999;">
          Sent via https://bizenix.in
        </p>

      </div>
      `,
    });
    await resend.emails.send({
      from: "BIZENIX <aditya@bizenix.in>",
      to: [email],
      replyTo: "aditya@bizenix.in",

      subject: "We've received your inquiry | BIZENIX",

      html: `
  <div style="
      max-width:650px;
      margin:auto;
      background:#0b0b0b;
      color:#ffffff;
      font-family:Arial,sans-serif;
      border-radius:20px;
      overflow:hidden;
      border:1px solid #262626;
  ">

    <div style="
        padding:50px;
        text-align:center;
        background:linear-gradient(135deg,#7c3aed,#4f46e5);
    ">

      <h1 style="margin:0;font-size:38px;">
        BIZENIX
      </h1>

      <p style="margin-top:10px;opacity:.9;">
        Helping Businesses Grow Digitally
      </p>

    </div>

    <div style="padding:45px;">

      <h2 style="margin-top:0;">
        Hi ${name},
      </h2>

      <p style="font-size:16px;line-height:1.8;color:#d4d4d4;">
        Thank you for contacting <strong>BIZENIX</strong>.
      </p>

      <p style="font-size:16px;line-height:1.8;color:#d4d4d4;">
        We've successfully received your inquiry and appreciate you taking the
        time to tell us about your project.
      </p>

      <div style="
          margin:35px 0;
          padding:25px;
          border-radius:16px;
          background:#161616;
          border:1px solid #2e2e2e;
      ">

        <h3 style="margin-top:0;">
          What happens next?
        </h3>

        <p style="line-height:1.8;color:#d4d4d4;">
        ✅ We'll carefully review your requirements.
        </p>

        <p style="line-height:1.8;color:#d4d4d4;">
        ✅ If needed, we'll schedule a quick discovery call.
        </p>

        <p style="line-height:1.8;color:#d4d4d4;">
        ✅ You'll receive a personalised response within 24 hours.
        </p>

      </div>

      <p style="font-size:16px;line-height:1.8;color:#d4d4d4;">
        If you'd like to add anything else, simply reply to this email.
      </p>

      <p style="margin-top:40px;">
        Looking forward to working with you.
      </p>

      <p>
        <strong>Aditya Chandiramani</strong><br>
        Founder, BIZENIX
      </p>

    </div>

    <div style="
        text-align:center;
        padding:25px;
        background:#111111;
        border-top:1px solid #262626;
    ">

      <a
        href="https://bizenix.in"
        style="
            color:#a78bfa;
            text-decoration:none;
            font-weight:bold;
        "
      >
        www.bizenix.in
      </a>

      <p style="margin-top:12px;color:#777;font-size:13px;">
        This is an automated acknowledgement confirming we've received your message.
      </p>

    </div>

  </div>
  `,
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      },
    );
  }
}
