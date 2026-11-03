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
  const limited = rateLimit(`chatbot-email:${ip}`, 5, 60_000);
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

  if (hasFilledHoneypot(body)) {
    return honeypotOkResponse();
  }

  const clientEmail = sanitizeText(body.clientEmail, 254).toLowerCase();
  const subject = sanitizeText(body.subject, 160) || "Portfolio Inquiry";
  const message = sanitizeText(body.message, 2000);

  if (!clientEmail || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!isValidEmail(clientEmail)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const safeEmail = escapeHtml(clientEmail);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  try {
    await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email: clientEmail },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `[Chatbot] ${subject}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>New Portfolio Inquiry</h2>
            <p><strong>From:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Date:</strong> ${escapeHtml(new Date().toLocaleString())}</p>
            <div style="white-space: pre-wrap; margin-top: 16px;">${safeMessage}</div>
          </div>
        `,
      },
      "CHATBOT",
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[CHATBOT-EMAIL] Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to send email" },
      { status: 500 },
    );
  }
}
