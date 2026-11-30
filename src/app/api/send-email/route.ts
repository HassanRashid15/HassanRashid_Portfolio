import { NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";
import { meetingAdminEmail, meetingUserEmail } from "@/lib/email-templates";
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
  const limited = await rateLimit(`send-email:${ip}`, 5, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    return safeErrorResponse(
      503,
      "Email service is temporarily unavailable.",
      "SEND-EMAIL:config",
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
  const safeSite = escapeHtml(config.siteName);
  const safeSender = escapeHtml(config.senderName);

  try {
    await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `New meeting scheduled – ${name.slice(0, 80)}`,
        htmlContent: meetingAdminEmail({
          siteName: safeSite,
          senderName: safeSender,
          name: safeName,
          email: safeEmail,
          message: safeMessage,
          when: safeWhen,
        }),
      },
      "ADMIN",
    );

    await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        to: [{ email, name }],
        subject: `Your meeting is scheduled - ${config.siteName}`,
        htmlContent: meetingUserEmail({
          siteName: safeSite,
          senderName: safeSender,
          name: safeName,
          message: safeMessage,
          when: safeWhen,
        }),
      },
      "USER",
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return safeErrorResponse(
      500,
      "Unable to send your message. Please try again later.",
      "SEND-EMAIL",
      err,
    );
  }
}
