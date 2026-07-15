import { Router } from "express";
import { readFileSync, existsSync } from "fs";
import { join } from "path";
import { getBrevoConfig, BrevoConfigError } from "../lib/brevo-config";
import { sendBrevoEmail } from "../lib/brevo-mail";

const router = Router();

// POST /api/send-email — schedule a meeting
router.post("/send-email", async (req, res) => {
  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    const message =
      error instanceof BrevoConfigError
        ? error.message
        : "Brevo email configuration is missing on the server.";
    return res.status(500).json({ error: message });
  }

  const { name, email, message, dateTime } = req.body;
  if (!name || !email || !dateTime) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const meetingDate = new Date(dateTime).toLocaleString();

  try {
    const adminResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `New meeting scheduled – ${name}`,
        htmlContent: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
          <p><strong>When:</strong> ${meetingDate}</p>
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
          <p>Hi ${name},</p>
          <p>Thank you for reaching out. Your meeting has been scheduled successfully.</p>
          <p><strong>Scheduled time:</strong> ${meetingDate}</p>
          <p><strong>Your message:</strong> ${message || ""}</p>
          <p>I will get back to you shortly.</p>
          <p>Regards,<br/>${config.senderName}</p>
        `,
      },
      "USER",
    );

    return res.json({ success: true, result: { admin: adminResult, user: userResult } });
  } catch (err) {
    req.log.error({ err }, "[SEND-EMAIL] Error");
    return res
      .status(500)
      .json({ error: err instanceof Error ? err.message : "Failed to send email" });
  }
});

// POST /api/request-preview — request access to a private project
router.post("/request-preview", async (req, res) => {
  const { projectId, projectTitle, projectDescription, projectImage, name, email, phone, organization, message } =
    req.body;

  if (!projectId || !projectTitle || !name || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    const msg =
      error instanceof BrevoConfigError
        ? error.message
        : "Brevo email configuration is missing on the server.";
    return res.status(500).json({ error: msg });
  }

  const emailSubject = `Project Preview Request: ${projectTitle} by ${name}`;
  const normalizedImage =
    typeof projectImage === "string" && projectImage.length > 0
      ? projectImage.startsWith("http")
        ? projectImage
        : ""
      : "";

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6;">
      <h2 style="color: #12B76A; margin-bottom: 20px; font-weight: bold; border-bottom: 2px solid #12B76A; padding-bottom: 8px;">Private Preview Request</h2>
      <p>A visitor has requested credentials to access a locked project preview.</p>
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb;">
        <p style="margin: 6px 0;"><strong>Project:</strong> ${projectTitle} (ID: ${projectId})</p>
        <p style="margin: 6px 0;"><strong>Description:</strong> ${projectDescription || "Not provided"}</p>
        ${normalizedImage ? `<img src="${normalizedImage}" alt="${projectTitle}" style="max-width: 100%; border-radius: 8px;" />` : ""}
        <p style="margin: 6px 0;"><strong>Name:</strong> ${name}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p style="margin: 6px 0;"><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p style="margin: 6px 0;"><strong>Organization:</strong> ${organization || "Not provided"}</p>
        <p style="margin: 6px 0;"><strong>Message:</strong> ${message || "No message provided."}</p>
      </div>
      <p style="font-size: 11px; color: #9ca3af; text-align: center;">Automated message from ${config.siteName}.</p>
    </div>
  `;

  try {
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
            <p>I have received your request and will get back to you shortly.</p>
            <p style="margin-top: 16px;">Regards,<br/>${config.senderName}</p>
          </div>
        `,
      },
      "REQUESTER",
    );

    return res.json({ success: true, result: { owner: ownerResult, requester: requesterResult } });
  } catch (error) {
    req.log.error({ error }, "[REQUEST-PREVIEW] Error");
    return res
      .status(500)
      .json({ error: error instanceof Error ? error.message : "Internal Server Error" });
  }
});

// GET /api/resume — serve the resume PDF
router.get("/resume", (req, res) => {
  // Look for the PDF in a few possible locations
  const candidates = [
    join(process.cwd(), "public", "Hassan Rashid CV.pdf"),
    join(process.cwd(), "..", "aura-portfolio", "public", "Hassan Rashid CV.pdf"),
    join(process.cwd(), "..", "..", "attached_assets", "Hassan Rashid CV.pdf"),
  ];

  const filePath = candidates.find(existsSync);
  if (!filePath) {
    return res.status(404).json({ error: "Resume file not found" });
  }

  try {
    const fileBuffer = readFileSync(filePath);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="Hassan-Rashid-Resume.pdf"');
    res.setHeader("Cache-Control", "public, max-age=31536000");
    return res.send(fileBuffer);
  } catch (error) {
    req.log.error({ error }, "Error serving resume");
    return res.status(500).json({ error: "Failed to serve resume file" });
  }
});

// POST /api/cache-clear, /api/clear-cache — no-op stubs (Next.js cache revalidation not needed in Vite)
router.post("/cache-clear", (_req, res) => {
  res.json({ success: true, cleared: true, message: "No-op in Vite deployment." });
});

router.post("/clear-cache", (_req, res) => {
  res.json({ success: true, cleared: true, message: "No-op in Vite deployment." });
});

export default router;
