'use client';

import { useState, useEffect } from 'react';

export function CacheClearButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Prevent hydration mismatch & bind active trigger parameters
  useEffect(() => {
    setIsMounted(true);

    if (typeof window !== 'undefined') {
      // 1. Enable via URL query string parameter (e.g. ?dev=1 or ?dev=true)
      const searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get('dev') === '1' || searchParams.get('dev') === 'true') {
        setIsVisible(true);
      }

      // 2. Enable via shortcut toggle Ctrl + Shift + Y
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'y') {
          e.preventDefault();
          setIsVisible((prev) => !prev);
          console.log("Developer Cache Utility toggled. Visible:", !isVisible);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isVisible]);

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
        // Clear client-side service worker cache storage
        if (typeof window !== 'undefined' && 'caches' in window) {
          caches.keys().then((cacheNames: string[]) => {
            return Promise.all(
              cacheNames.map((cacheName) => caches.delete(cacheName))
            );
          });
        }
        
        // Soft reload standard browser window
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

  // Prevent hydration mismatches and only render when active
  if (!isMounted || !isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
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
