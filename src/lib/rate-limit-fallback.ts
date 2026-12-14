export type RateLimitMemoryResult =
  | { ok: true }
  | { ok: false; retryAfterSec: number };

export type RateLimitUnavailableResult = {
  ok: false;
  retryAfterSec: number;
  reason: "unavailable";
};

/** In production, shared-store failure must reject traffic rather than weaken limits. */
export function resolveRateLimitBackendFailure(
  isProduction: boolean,
  memoryFallback: () => RateLimitMemoryResult,
): RateLimitMemoryResult | RateLimitUnavailableResult {
  if (isProduction) return { ok: false, retryAfterSec: 60, reason: "unavailable" };
  return memoryFallback();
}
