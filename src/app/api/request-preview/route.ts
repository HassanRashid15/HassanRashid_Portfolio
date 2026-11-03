import { NextRequest, NextResponse } from "next/server";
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

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limited = rateLimit(`request-preview:${ip}`, 5, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  try {
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    if (hasFilledHoneypot(body)) {
      return honeypotOkResponse();
    }

    const projectId = sanitizeText(body.projectId, 120);
    const projectTitle = sanitizeText(body.projectTitle, 160);
    const projectDescription = sanitizeText(body.projectDescription, 1000);
    const projectImage = sanitizeText(body.projectImage, 500);
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const organization = sanitizeText(body.organization, 120);
    const message = sanitizeText(body.message, 2000);

    if (!projectId || !projectTitle || !name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    let config;
    try {
      config = getBrevoConfig();
    } catch (error) {
      const msg =
        error instanceof BrevoConfigError
          ? error.message
          : "Brevo email configuration is missing on the server.";
      return NextResponse.json({ error: msg }, { status: 500 });
    }

    const emailSubject = `Project Preview Request: ${projectTitle.slice(0, 80)} by ${name.slice(0, 60)}`;
    const normalizedImage =
      projectImage.length > 0
        ? projectImage.startsWith("http")
          ? projectImage
          : projectImage.startsWith("/")
            ? `${req.nextUrl.origin}${projectImage}`
            : ""
        : "";

    const safe = {
      projectTitle: escapeHtml(projectTitle),
      projectId: escapeHtml(projectId),
      projectDescription: escapeHtml(projectDescription || "Not provided"),
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone || "Not provided"),
      organization: escapeHtml(organization || "Not provided"),
      message: escapeHtml(message || "No message provided."),
      image: escapeHtml(normalizedImage),
      siteName: escapeHtml(config.siteName),
      senderName: escapeHtml(config.senderName),
    };

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6;">
        <h2 style="color: #12B76A; margin-bottom: 20px; font-weight: bold; border-bottom: 2px solid #12B76A; padding-bottom: 8px;">Private Preview Request</h2>
        <p>A visitor has requested credentials to access a locked project preview.</p>
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb;">
          <h3 style="margin-top: 0; color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; font-size: 16px;">Project Details</h3>
          <p style="margin: 6px 0;"><strong>Project:</strong> ${safe.projectTitle} (ID: ${safe.projectId})</p>
          <p style="margin: 6px 0;"><strong>Description:</strong> ${safe.projectDescription}</p>
          ${
            normalizedImage
              ? `<div style="margin: 12px 0;">
                  <p style="margin: 0 0 6px;"><strong>Preview Image:</strong></p>
                  <img src="${safe.image}" alt="project preview" style="max-width: 100%; border-radius: 8px; border: 1px solid #e5e7eb;" />
                </div>`
              : ""
          }
          <p style="margin: 6px 0;"><strong>Name:</strong> ${safe.name}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${safe.email}</p>
          <p style="margin: 6px 0;"><strong>Phone:</strong> ${safe.phone}</p>
          <p style="margin: 6px 0;"><strong>Organization:</strong> ${safe.organization}</p>
          <p style="margin: 6px 0;"><strong>Message:</strong> ${safe.message}</p>
        </div>
        <p style="font-size: 11px; color: #9ca3af; text-align: center;">Automated message from ${safe.siteName}.</p>
      </div>
    `;

    const ownerResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.siteName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: emailSubject,
        htmlContent: emailHtml,
      },
      "OWNER",
    );

    const requesterResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        to: [{ email, name }],
        subject: `We received your request for ${projectTitle.slice(0, 80)}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #111827;">
            <h2 style="margin-bottom: 12px;">Hi ${safe.name},</h2>
            <p>Thanks for requesting access to <strong>${safe.projectTitle}</strong>.</p>
            <p>I have received your request and will get back to you shortly with next steps.</p>
            <p style="margin-top: 16px;">Regards,<br/>${safe.senderName}</p>
          </div>
        `,
      },
      "REQUESTER",
    );

    return NextResponse.json({
      success: true,
      result: { owner: ownerResult, requester: requesterResult },
    });
  } catch (error: unknown) {
    console.error("[API/request-preview] Error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 },
    );
  }
}
