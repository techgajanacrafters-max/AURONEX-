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
const DUPLICATE_WINDOW_MS = 60_000;
const recentSubmissions = new Map<string, number>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isDuplicateSubmission(email: string, message: string): boolean {
  const now = Date.now();
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
  const signature = `${email.toLowerCase()}::${message.slice(0, 120)}`;
  const lastSeen = recentSubmissions.get(signature);
  if (lastSeen && now - lastSeen < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(signature, now);
  return false;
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

    if (message.length < 15) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please describe your project requirements (at least 15 characters).",
        },
        { status: 400 }
      );
    }

    if (isDuplicateSubmission(businessEmail, message)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "A matching enquiry was just submitted. Please wait a moment before sending again.",
        },
        { status: 429 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure = process.env.SMTP_SECURE !== "false";
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPassword =
      process.env.SMTP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim();
    const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;
    const smtpTo =
      process.env.SMTP_TO?.trim() ||
      process.env.CONTACT_RECEIVER_EMAIL?.trim();

    if (!smtpHost || !smtpUser || !smtpPassword || !smtpFrom || !smtpTo) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Server SMTP credentials are not yet configured. Please contact us directly at admin@auronexgcc.com or +91 9042650740.",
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
        pass: smtpPassword,
      },
    });

    const subject = `[AURONEX Enquiry] ${solution} - ${companyName}`;
    const textBody = [
      "New Business Enquiry - AURONEX INDIA GCC PRIVATE LIMITED",
      "------------------------------------------------------------",
      `Full Name:       ${fullName}`,
      `Company Name:    ${companyName}`,
      `Business Email:  ${businessEmail}`,
      `Phone Number:    ${phoneNumber}`,
      `Industry:        ${industry}`,
      `Service/Solution:${solution}`,
      `Submitted At:    ${submittedAt} (IST)`,
      "",
      "Project Requirements / Message:",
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
            <tr><td style="padding: 8px 0; font-weight: 600; width: 170px; color: #64748C;">Full Name:</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Company Name:</td><td style="padding: 8px 0;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Business Email:</td><td style="padding: 8px 0;">${escapeHtml(businessEmail)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Phone Number:</td><td style="padding: 8px 0;">${escapeHtml(phoneNumber)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Industry:</td><td style="padding: 8px 0;">${escapeHtml(industry)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: 600; color: #64748C;">Service / Solution:</td><td style="padding: 8px 0;">${escapeHtml(solution)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 14px; background-color: #F8FAFC; border-left: 4px solid #0977D2; border-radius: 4px;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #0977D2;">Project Requirements / Message</p>
            <p style="margin: 0; font-size: 14px; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"AURONEX Website Enquiry" <${smtpFrom}>`,
      to: smtpTo,
      replyTo: businessEmail,
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (!info.accepted || info.accepted.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "SMTP server did not accept the enquiry email. Please contact us directly at admin@auronexgcc.com.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      messageId: info.messageId,
      message:
        "Thank you. Your business enquiry has been sent to AURONEX INDIA GCC PRIVATE LIMITED.",
    });
  } catch (err) {
    console.error("Contact enquiry email delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to deliver your enquiry email right now. Please contact us directly at admin@auronexgcc.com.",
      },
      { status: 502 }
    );
  }
}
