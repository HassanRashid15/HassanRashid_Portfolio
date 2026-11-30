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

  if (!response.ok) {
    // Log provider detail server-side only — never surface to API clients.
    console.error(`[BREVO:${logLabel}] HTTP ${response.status}:`, result.message || rawBody);
    throw new Error(`Failed to dispatch ${logLabel} email`);
  }

  if (process.env.NODE_ENV !== "production") {
    console.log(`[BREVO:${logLabel}] HTTP status:`, response.status);
  }

  return result;
}
