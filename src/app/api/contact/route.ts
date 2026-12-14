import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  businessEmail?: string;
  phoneNumber?: string;
  industry?: string;
  solution?: string;
  message?: string;
  website?: string; // Honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check failed." },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim() ?? "";
    const companyName = body.companyName?.trim() ?? "";
    const businessEmail = body.businessEmail?.trim() ?? "";
    const phoneNumber = body.phoneNumber?.trim() ?? "";
    const industry = body.industry?.trim() ?? "";
    const solution = body.solution?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (
      !fullName ||
      !companyName ||
      !businessEmail ||
      !phoneNumber ||
      !industry ||
      !solution ||
      !message
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please complete all required fields before submitting.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(businessEmail)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a valid business email address.",
        },
        { status: 400 }
      );
    }

    if (phoneNumber.replace(/\D/g, "").length < 8) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a valid contact phone number.",
        },
        { status: 400 }
      );
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE !== "false";
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (!receiverEmail || !smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Server SMTP credentials (SMTP_USER / SMTP_PASS) are not yet configured. Please set them in .env.local or contact us directly at auronexindia.gcc@gmail.com / +91 9042650740.",
        },
        { status: 503 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    });

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `[AURONEX Enquiry] ${solution} - ${companyName}`;
    const textBody = [
      "New Business Enquiry - AURONEX INDIA GCC PRIVATE LIMITED",
      "------------------------------------------------------------",
      `Customer Name:   ${fullName}`,
      `Company Name:    ${companyName}`,
      `Email:           ${businessEmail}`,
      `Phone Number:    ${phoneNumber}`,
      `Industry:        ${industry}`,
      `Solution/Topic:  ${solution}`,
      `Submitted At:    ${submittedAt} (IST)`,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Segoe UI, Arial, sans-serif; color: #071429; max-width: 640px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden;">
        <div style="background: linear-gradient(90deg, #071429 0%, #0977D2 100%); color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #0FA5E9;">
          <h2 style="margin: 0; font-size: 18px;">New Business Enquiry &mdash; AURONEX</h2>
          <p style="margin: 4px 0 0; font-size: 12px; opacity: 0.85;">Submitted ${escapeHtml(submittedAt)} (IST)</p>
        </div>
        <div style="padding: 24px; background-color: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; font-weight: 600; width: 160px; color: #64748C;">Customer Name:</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Company Name:</td><td style="padding: 8px 0;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Business Email:</td><td style="padding: 8px 0;">${escapeHtml(businessEmail)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Phone Number:</td><td style="padding: 8px 0;">${escapeHtml(phoneNumber)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Industry:</td><td style="padding: 8px 0;">${escapeHtml(industry)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Solution Category:</td><td style="padding: 8px 0;">${escapeHtml(solution)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px; background-color: #F8FAFC; border-left: 4px solid #0977D2; border-radius: 4px;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #0977D2;">Project Requirements / Message</p>
            <p style="margin: 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"AURONEX Website Enquiry" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: businessEmail,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your business enquiry has been received by AURONEX INDIA GCC PRIVATE LIMITED.",
    });
  } catch (err) {
    console.error("Contact enquiry email delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your enquiry email right now. Please contact us directly at auronexindia.gcc@gmail.com.",
      },
      { status: 502 }
    );
  }
}
