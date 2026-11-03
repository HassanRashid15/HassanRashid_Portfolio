import { NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";
import {
  escapeHtml,
  getClientIp,
  hasFilledHoneypot,
  honeypotOkResponse,
  isValidEmail,
  rateLimit,
  rateLimitResponse,
  sanitizeText,
} from "@/lib/api-security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limited = rateLimit(`send-email:${ip}`, 5, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    const message =
      error instanceof BrevoConfigError
        ? error.message
        : "Brevo email configuration is missing on the server.";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields
  if (hasFilledHoneypot(body)) {
    return honeypotOkResponse();
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 254).toLowerCase();
  const message = sanitizeText(body.message, 2000);
  const dateTime = sanitizeText(body.dateTime, 64);

  if (!name || !email || !message || !dateTime) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const parsedDate = new Date(dateTime);
  if (Number.isNaN(parsedDate.getTime())) {
    return NextResponse.json({ error: "Invalid meeting date" }, { status: 400 });
  }

  const meetingDate = parsedDate.toLocaleString();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const safeWhen = escapeHtml(meetingDate);

  try {
    const adminResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `New meeting scheduled – ${name.slice(0, 80)}`,
        htmlContent: `
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong> ${safeMessage}</p>
          <p><strong>When:</strong> ${safeWhen}</p>
        `,
      },
      "ADMIN",
    );

    const userResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        to: [{ email, name }],
        subject: `Your meeting is scheduled - ${config.siteName}`,
        htmlContent: `
          <p>Hi ${safeName},</p>
          <p>Thank you for reaching out. Your meeting has been scheduled successfully.</p>
          <p><strong>Scheduled time:</strong> ${safeWhen}</p>
          <p><strong>Your message:</strong> ${safeMessage}</p>
          <p>I will get back to you shortly.</p>
          <p>Regards,<br/>${escapeHtml(config.senderName)}</p>
        `,
      },
      "USER",
    );

    return NextResponse.json({
      success: true,
      result: { admin: adminResult, user: userResult },
    });
  } catch (err) {
    console.error("[SEND-EMAIL] Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to send email" },
      { status: 500 },
    );
  }
}
