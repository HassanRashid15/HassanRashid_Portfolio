import type { BrevoConfig } from "@/lib/brevo-config";

export async function sendBrevoEmail(
  config: BrevoConfig,
  payload: object,
  logLabel: string,
) {
  const providerUrl = process.env.NODE_ENV !== "production"
    ? process.env.BREVO_TEST_API_URL?.trim() || "https://api.brevo.com/v3/smtp/email"
    : "https://api.brevo.com/v3/smtp/email";
  const response = await fetch(providerUrl, {
    method: "POST",
    headers: {
      "api-key": config.apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    // Log provider detail server-side only — never surface to API clients.
    // Only the provider status is logged; response bodies can contain diagnostics.
    if (process.env.QUIET_TEST_EMAIL_LOGS !== "1") {
      console.error(`[BREVO:${logLabel}] HTTP ${response.status}`);
    }
    throw new Error(`Failed to dispatch ${logLabel} email`);
  }

  const rawBody = await response.text();
  let result: { message?: string; messageId?: string } = {};
  try {
    result = JSON.parse(rawBody);
  } catch {
    result = { message: rawBody };
  }

  if (process.env.NODE_ENV !== "production" && process.env.QUIET_TEST_EMAIL_LOGS !== "1") {
    console.log(`[BREVO:${logLabel}] HTTP status:`, response.status);
  }

  return result;
}
