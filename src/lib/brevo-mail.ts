import type { BrevoConfig } from "@/lib/brevo-config";

export async function sendBrevoEmail(
  config: BrevoConfig,
  payload: object,
  logLabel: string,
) {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": config.apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const rawBody = await response.text();

  let result: { message?: string; messageId?: string } = {};
  try {
    result = JSON.parse(rawBody);
  } catch {
    result = { message: rawBody };
  }

  if (process.env.NODE_ENV === 'development') {
    console.log(`[BREVO:${logLabel}] HTTP status:`, response.status);
  }

  if (!response.ok) {
    throw new Error(result.message || `Failed to dispatch ${logLabel} email`);
  }

  return result;
}
