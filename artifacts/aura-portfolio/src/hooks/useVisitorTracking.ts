import { useEffect } from 'react';

/**
 * Fires once per browser session.
 * Pings the API server to log the visitor's IP and detect returning visitors.
 */
export function useVisitorTracking() {
  useEffect(() => {
    if (sessionStorage.getItem('_vt')) return; // already tracked this session

    const track = async () => {
      try {
        await fetch('/api/track-visitor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ referrer: document.referrer }),
        });
        sessionStorage.setItem('_vt', '1');
      } catch {
        // Silently fail — never break the page for tracking
      }
    };

    // Defer so it doesn't compete with critical page resources
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => track());
    } else {
      setTimeout(track, 1500);
    }
  }, []);
}
