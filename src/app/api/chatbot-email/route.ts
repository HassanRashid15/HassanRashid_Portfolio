import { NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";
import { chatbotAdminEmail } from "@/lib/email-templates";
import {
  assertSameOrigin,
  escapeHtml,
  getClientIp,
  hasFilledHoneypot,
  honeypotOkResponse,
  isValidEmail,
  rateLimit,
  rateLimitResponse,
  safeErrorResponse,
  sanitizeText,
} from "@/lib/api-security";

export async function POST(request: Request) {
  const originBlock = assertSameOrigin(request);
  if (originBlock) return originBlock;

  const ip = getClientIp(request);
  const limited = await rateLimit(`chatbot-email:${ip}`, 5, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    return safeErrorResponse(
      503,
      "Email service is temporarily unavailable.",
      "CHATBOT-EMAIL:config",
      error instanceof BrevoConfigError ? error.message : error,
    );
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
  const safeSite = escapeHtml(config.siteName);
  const safeWhen = escapeHtml(new Date().toLocaleString());

  try {
    await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email: clientEmail },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `[Chatbot] ${subject}`,
        htmlContent: chatbotAdminEmail({
          siteName: safeSite,
          email: safeEmail,
          subject: safeSubject,
          message: safeMessage,
          when: safeWhen,
        }),
      },
      "CHATBOT",
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return safeErrorResponse(
      500,
      "Unable to send your message. Please try again later.",
      "CHATBOT-EMAIL",
      err,
    );
  }
}
