import { Router, type IRouter, type Request, type Response } from "express";
import axios from "axios";
import { readFile } from "fs/promises";
import { join } from "path";

const router: IRouter = Router();

// REPL_HOME is always /home/runner/workspace in the Replit environment
const WORKSPACE_ROOT = process.env["REPL_HOME"] ?? "/home/runner/workspace";

// Resume download — serves the PDF from the portfolio's public folder
router.get("/resume", async (_req: Request, res: Response) => {
  try {
    const pdfPath = join(WORKSPACE_ROOT, "artifacts", "aura-portfolio", "public", "Hassan Rashid CV.pdf");
    const fileBuffer = await readFile(pdfPath);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="Hassan-Rashid-Resume.pdf"');
    res.setHeader("Cache-Control", "no-cache");
    res.send(fileBuffer);
  } catch (error) {
    console.error("Error serving resume:", error);
    res.status(404).json({ error: "Resume not found" });
  }
});

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Request live preview — sends a notification email via Brevo
router.post("/request-preview", async (req: Request, res: Response) => {
  try {
    const { name, email, phone, projectId, projectTitle, message } = req.body;
    console.log("[request-preview]", { name, email, projectId, projectTitle });

    const BREVO_API_KEY = process.env.BREVO_API_KEY;
    const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL;
    const BREVO_SENDER_NAME = process.env.BREVO_SENDER_NAME;

    if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL || !BREVO_SENDER_NAME) {
      console.warn("[request-preview] Brevo not configured — logging request only");
      // Still return success so UX doesn't break when not configured
      res.json({ ok: true, message: "Request received (email not configured)" });
      return;
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = phone ? escapeHtml(phone) : "";
    const safeProjectId = escapeHtml(projectId);
    const safeProjectTitle = escapeHtml(projectTitle);
    const safeMessage = message ? escapeHtml(message) : "";

    const emailData = {
      sender: { email: BREVO_SENDER_EMAIL, name: BREVO_SENDER_NAME },
      to: [{ email: BREVO_SENDER_EMAIL, name: BREVO_SENDER_NAME }],
      subject: `New Live Preview Request: ${safeProjectTitle}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #12B76A; padding-bottom: 10px;">New Live Preview Request</h2>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #12B76A; margin-top: 0;">Project Details</h3>
            <p><strong>Project:</strong> ${safeProjectTitle} (${safeProjectId})</p>
          </div>
          <div style="background-color: #e9ecef; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #28a745; margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}
          </div>
          ${safeMessage ? `
            <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #856404; margin-top: 0;">Additional Message</h3>
              <p>${safeMessage}</p>
            </div>
          ` : ""}
        </div>
      `,
    };

    await axios.post("https://api.brevo.com/v3/smtp/email", emailData, {
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
    });

    res.json({ ok: true, message: "Request sent successfully" });
  } catch (error) {
    console.error("[request-preview] error", error);
    res.status(500).json({ ok: false, error: "Failed to send request" });
  }
});

// Cache clear endpoints — no-op in Vite/Express (no Next.js ISR cache)
router.post("/cache-clear", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Cache cleared successfully",
    timestamp: new Date().toISOString(),
  });
});

router.get("/cache-clear", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Cache clear API is available. Use POST request to clear cache.",
  });
});

router.post("/clear-cache", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Cache clearing initiated",
    timestamp: new Date().toISOString(),
  });
});

router.get("/clear-cache", (_req: Request, res: Response) => {
  res.json({
    status: "active",
    timestamp: new Date().toISOString(),
    message: "Cache clearing endpoint is ready",
  });
});

export default router;
