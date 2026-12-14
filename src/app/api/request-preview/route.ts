import { NextRequest, NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";
import { previewAdminEmail, previewUserEmail } from "@/lib/email-templates";
import projectDataMap from "@/lib/project-data";
import {
  assertSameOrigin,
  escapeHtml,
  getClientIp,
  getTrustedSiteOrigin,
  hasFilledHoneypot,
  honeypotOkResponse,
  isValidEmail,
  jsonBodyErrorResponse,
  normalizeAllowedAssetUrl,
  rateLimit,
  rateLimitResponse,
  readJsonObject,
  safeErrorResponse,
  sanitizeText,
} from "@/lib/api-security";

export async function POST(req: NextRequest) {
  const originBlock = assertSameOrigin(req);
  if (originBlock) return originBlock;

  const ip = getClientIp(req);
  const limited = await rateLimit(`request-preview:${ip}`, 5, 60_000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec, "reason" in limited);

  const parsedBody = await readJsonObject(req);
  if (!parsedBody.ok) return jsonBodyErrorResponse(parsedBody.reason);
  const { body } = parsedBody;

  if (hasFilledHoneypot(body)) {
    return honeypotOkResponse();
  }

  const projectId = sanitizeText(body.projectId, 120);
  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 254).toLowerCase();
  const phone = sanitizeText(body.phone, 40);
  const organization = sanitizeText(body.organization, 120);
  const message = sanitizeText(body.message, 2000);

  if (!projectId || !name || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const requestableProjectIds = new Set([
    "secure-access-hub",
    "la-maison-restaurant",
    "ai-chat-platform",
  ]);
  const project = projectDataMap[projectId];
  if (!project || !requestableProjectIds.has(projectId)) {
    return NextResponse.json({ error: "Project preview is unavailable" }, { status: 404 });
  }

  const projectTitle = project.title;
  const projectDescription = project.description || "";
  const projectImage = project.image;

  const siteOrigin = getTrustedSiteOrigin(req);
  if (!siteOrigin) {
    return safeErrorResponse(
      503,
      "Email service is temporarily unavailable.",
      "REQUEST-PREVIEW:site-origin",
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    return safeErrorResponse(
      503,
      "Email service is temporarily unavailable.",
      "REQUEST-PREVIEW:config",
      error instanceof BrevoConfigError ? error.message : error,
    );
  }

  const emailSubject = `Project Preview Request: ${projectTitle.slice(0, 80)} by ${name.slice(0, 60)}`;
  const normalizedImage = normalizeAllowedAssetUrl(projectImage, siteOrigin);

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

  const imageHtml = normalizedImage
    ? `<div style="margin-top:8px;">
          <p style="margin:0 0 8px;font-size:13px;color:#6b7280;font-weight:600;">Preview image</p>
          <img src="${safe.image}" alt="project preview" style="max-width:100%;border-radius:8px;border:1px solid #e5e7eb;" />
        </div>`
    : "";

  try {
    await sendBrevoEmail(
      config,
      {
        sender: { name: config.siteName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: emailSubject,
        htmlContent: previewAdminEmail({
          siteName: safe.siteName,
          projectTitle: safe.projectTitle,
          projectId: safe.projectId,
          projectDescription: safe.projectDescription,
          name: safe.name,
          email: safe.email,
          phone: safe.phone,
          organization: safe.organization,
          message: safe.message,
          imageHtml,
        }),
      },
      "OWNER",
    );

    await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        to: [{ email, name }],
        subject: `We received your request for ${projectTitle.slice(0, 80)}`,
        htmlContent: previewUserEmail({
          siteName: safe.siteName,
          senderName: safe.senderName,
          name: safe.name,
          projectTitle: safe.projectTitle,
        }),
      },
      "REQUESTER",
    );

    return NextResponse.json({ success: true });
  } catch {
    if (process.env.QUIET_TEST_EMAIL_LOGS !== "1") {
      console.error("[REQUEST-PREVIEW] Email delivery failed");
    }
    return safeErrorResponse(
      500,
      "Unable to send your request. Please try again later.",
      "REQUEST-PREVIEW",
    );
  }
}
