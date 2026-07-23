/** Run callback after the main thread is idle (or after timeout). */
export function runWhenIdle(callback: () => void, timeoutMs = 2500): void {
  if (typeof window === 'undefined') return;

  const run = () => {
    try {
      callback();
    } catch {
      // ignore deferred init failures
    }
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: timeoutMs });
    return;
  }

  setTimeout(run, Math.min(timeoutMs, 1200));
}
