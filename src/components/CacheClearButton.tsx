'use client';

import { useState, useEffect } from 'react';

export function CacheClearButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const clearCache = async () => {
    if (!isMounted) return;
    
    setIsLoading(true);
    setShowResult(false);

    try {
      const response = await fetch('/api/cache-clear', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type: 'all' }),
      });

      const data = await response.json();
      
      if (data.success) {
        setShowResult(true);
        // Clear browser cache
        if (typeof window !== 'undefined' && 'caches' in window) {
          caches.keys().then((cacheNames: string[]) => {
            return Promise.all(
              cacheNames.map((cacheName) => caches.delete(cacheName))
            );
          });
        }
        
        // Reload after a short delay
        setTimeout(() => {
          if (typeof window !== 'undefined') {
            (window as any).location.reload();
          }
        }, 1500);
      }
    } catch (error) {
      console.error('Cache clear failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Don't render until mounted to prevent hydration mismatch
  if (!isMounted) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden">
      <button
        onClick={clearCache}
        disabled={isLoading}
        className="group relative glass border border-primary/30 hover:border-primary/60 bg-background/80 backdrop-blur-sm hover:bg-primary/10 px-4 py-2.5 rounded-full text-sm font-medium text-white/80 hover:text-white transition-all duration-300 disabled:opacity-50 shadow-lg hover:shadow-primary/20"
      >
        <span className="flex items-center gap-2">
          {isLoading ? (
            <>
              <div className="w-3 h-3 border border-primary/30 border-t-primary rounded-full animate-spin" />
              Clearing...
            </>
          ) : (
            <>
              <div className="w-4 h-4 rounded-full bg-primary/20 animate-pulse" />
              Clear Cache
            </>
          )}
        </span>
        
        {showResult && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs rounded-lg whitespace-nowrap">
            Cache cleared! Reloading...
          </div>
        )}
      </button>
    </div>
  );
}
