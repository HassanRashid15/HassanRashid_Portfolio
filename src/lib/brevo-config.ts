/**
 * Server-only Brevo configuration.
 * Never use NEXT_PUBLIC_* for API keys or sender credentials.
 */

export type BrevoConfig = {
  apiKey: string;
  senderEmail: string;
  senderName: string;
  adminEmail: string;
  siteName: string;
};

export class BrevoConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BrevoConfigError";
  }
}

export function getBrevoConfig(): BrevoConfig {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();
  const senderName =
    process.env.BREVO_SENDER_NAME?.trim() || "Hassan Rashid Portfolio";
  const adminEmail =
    process.env.BREVO_ADMIN_EMAIL?.trim() || senderEmail || "";
  const siteName =
    process.env.BREVO_SITE_NAME?.trim() || senderName || "Hassan Rashid Portfolio";

  if (!apiKey || apiKey === "your_brevo_api_key") {
    throw new BrevoConfigError("BREVO_API_KEY is not configured on the server.");
  }

  if (!senderEmail) {
    throw new BrevoConfigError("BREVO_SENDER_EMAIL is not configured on the server.");
  }

  if (!adminEmail) {
    throw new BrevoConfigError("BREVO_ADMIN_EMAIL is not configured on the server.");
  }

  return {
    apiKey,
    senderEmail,
    senderName,
    adminEmail,
    siteName,
  };
}
