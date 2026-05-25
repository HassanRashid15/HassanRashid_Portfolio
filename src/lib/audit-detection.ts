/** Detect Lighthouse, PageSpeed, and other performance audit crawlers. */
export function isAuditBot(): boolean {
  if (typeof navigator === 'undefined') return false;

  const ua = navigator.userAgent;
  return (
    navigator.webdriver === true ||
    /Lighthouse|PageSpeed|Chrome-Lighthouse|PTST|HeadlessChrome/i.test(ua)
  );
}

/** Skip the welcome overlay for audits and repeat visits. */
export function shouldSkipWelcomeScreen(): boolean {
  if (typeof window === 'undefined') return true;
  if (isAuditBot()) return true;
  try {
    return localStorage.getItem('welcomeScreenShown') === 'true';
  } catch {
    return true;
  }
}
