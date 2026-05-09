import { useCallback, useRef } from 'react';

export const useFastCacheClear = () => {
  const isClearingRef = useRef(false);

  const clearCache = useCallback(async () => {
    // Prevent multiple concurrent cache clears
    if (isClearingRef.current) {
      console.log('Cache clearing already in progress');
      return false;
    }

    isClearingRef.current = true;
    const startTime = Date.now();

    try {
      // Fast backend cache clear (non-blocking)
      const response = await fetch('/api/clear-cache', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) throw new Error('Cache clear failed');

      const result = await response.json();
      const duration = Date.now() - startTime;

      console.log(`Cache clear request sent in ${duration}ms:`, result);

      // Optional: Clear browser cache in background
      if ('caches' in window) {
        caches.keys().then(cacheNames => {
          Promise.all(cacheNames.map(name => caches.delete(name)))
            .then(() => console.log('Browser cache cleared'))
            .catch(err => console.warn('Browser cache clear failed:', err));
        });
      }

      return true;
    } catch (error) {
      console.error('Fast cache clear failed:', error);
      return false;
    } finally {
      isClearingRef.current = false;
    }
  }, []);

  // Ultra-fast version - just fire and forget
  const clearCacheInstant = useCallback(() => {
    fetch('/api/clear-cache', { method: 'POST' })
      .catch(err => console.warn('Instant cache clear failed:', err));
    
    return true;
  }, []);

  return { 
    clearCache,      // Wait for response (usually < 100ms)
    clearCacheInstant, // Fire and forget (< 10ms)
    isClearing: () => isClearingRef.current
  };
};
