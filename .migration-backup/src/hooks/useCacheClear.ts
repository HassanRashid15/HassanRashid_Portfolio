import { useCallback } from 'react';

export const useCacheClear = () => {
  const clearCache = useCallback(async () => {
    try {
      // Clear backend cache
      await fetch('/api/clear-cache', { method: 'POST' });
      
      // Clear specific browser caches without UI refresh
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames.map(cacheName => caches.delete(cacheName))
        );
      }

      // Clear service worker cache if exists
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'CLEAR_CACHE'
        });
      }

      return true;
    } catch (error) {
      console.error('Failed to clear cache:', error);
      return false;
    }
  }, []);

  return { clearCache };
};
