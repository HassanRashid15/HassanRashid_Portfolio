import { NextRequest, NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";

export async function POST(req: NextRequest) {
  try {
    const {
      projectId,
      projectTitle,
      projectDescription,
      projectImage,
      name,
      email,
      phone,
      organization,
      message,
    } = await req.json();

    if (!projectId || !projectTitle || !name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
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

    const emailSubject = `Project Preview Request: ${projectTitle} by ${name}`;
    const normalizedImage =
      typeof projectImage === "string" && projectImage.length > 0
        ? projectImage.startsWith("http")
          ? projectImage
          : `${req.nextUrl.origin}${projectImage}`
        : "";

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6;">
        <h2 style="color: #12B76A; margin-bottom: 20px; font-weight: bold; border-bottom: 2px solid #12B76A; padding-bottom: 8px;">Private Preview Request</h2>
        <p>A visitor has requested credentials to access a locked project preview.</p>
        
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb;">
          <h3 style="margin-top: 0; color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; font-size: 16px;">Project Details</h3>
          <p style="margin: 6px 0;"><strong>Project:</strong> ${projectTitle} (ID: ${projectId})</p>
          <p style="margin: 6px 0;"><strong>Description:</strong> ${projectDescription || "Not provided"}</p>
          ${
            normalizedImage
              ? `<div style="margin: 12px 0;">
                  <p style="margin: 0 0 6px;"><strong>Preview Image:</strong></p>
                  <img src="${normalizedImage}" alt="${projectTitle} preview" style="max-width: 100%; border-radius: 8px; border: 1px solid #e5e7eb;" />
                </div>`
              : ""
          }
          <p style="margin: 6px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p style="margin: 6px 0;"><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p style="margin: 6px 0;"><strong>Organization:</strong> ${organization || "Not provided"}</p>
          <p style="margin: 6px 0;"><strong>Message:</strong> ${message || "No message provided."}</p>
        </div>
        
        <p style="font-size: 11px; color: #9ca3af; text-align: center;">Automated message from ${config.siteName}.</p>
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
        subject: `We received your request for ${projectTitle}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #111827;">
            <h2 style="margin-bottom: 12px;">Hi ${name},</h2>
            <p>Thanks for requesting access to <strong>${projectTitle}</strong>.</p>
            <p>I have received your request and will get back to you shortly with next steps.</p>
            <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px; margin: 16px 0;">
              <p style="margin: 0 0 8px;"><strong>Email:</strong> ${email}</p>
              <p style="margin: 0 0 8px;"><strong>Phone:</strong> ${phone || "Not provided"}</p>
              <p style="margin: 0 0 8px;"><strong>Organization:</strong> ${organization || "Not provided"}</p>
              <p style="margin: 0;"><strong>Message:</strong> ${message || "No message provided."}</p>
            </div>
            <p style="margin-top: 16px;">Regards,<br/>${config.senderName}</p>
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
