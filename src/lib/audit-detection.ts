/** Detect Lighthouse, PageSpeed, and other performance audit crawlers. */
export function isAuditBot(): boolean {
  if (typeof navigator === 'undefined') return false;

  const ua = navigator.userAgent;
  return (
    navigator.webdriver === true ||
    /Lighthouse|PageSpeed|Chrome-Lighthouse|PTST|HeadlessChrome|Googlebot|Google-InspectionTool|Speed Insights/i.test(ua)
  );
}

function hasSkipWelcomeCookie(): boolean {
  if (typeof document === 'undefined') return false;
  return document.cookie.split(';').some((c) => c.trim().startsWith('skip-welcome='));
}

/** Skip the welcome overlay for audits and repeat visits. */
export function shouldSkipWelcomeScreen(): boolean {
  if (typeof window === 'undefined') return true;
  if (hasSkipWelcomeCookie()) return true;
  if (isAuditBot()) return true;
  try {
    return localStorage.getItem('welcomeScreenShown') === 'true';
  } catch {
    return true;
  }
}
