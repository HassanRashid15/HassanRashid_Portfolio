export function isAuditBot(): boolean {
  return false;
}

export function shouldSkipWelcomeScreen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("welcomeScreenShown") === "true";
  } catch {
    return false;
  }
}
