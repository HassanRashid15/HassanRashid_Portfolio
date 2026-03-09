'use client';

import { useState } from 'react';

export default function CacheManager() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    clearedCaches?: string[];
  } | null>(null);

  const clearCache = async (type: 'all' | 'static' | 'api' | 'images' | 'pages') => {
    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/cache-clear', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type }),
      });

      const data = await response.json();
      setResult(data);

      // If successful, also clear browser cache for the current page
      if (data.success) {
        // Trigger a soft reload to refresh the page
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      }
    } catch (error) {
      setResult({
        success: false,
        message: 'Failed to clear cache. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearBrowserCache = () => {
    // Clear browser cache using service worker if available
    if ('caches' in window) {
      caches.keys().then((cacheNames: string[]) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            return caches.delete(cacheName);
          })
        );
      }).then(() => {
        setResult({
          success: true,
          message: 'Browser cache cleared successfully',
        });
        setTimeout(() => {
          (window as any).location.reload();
        }, 1500);
      });
    } else {
      // Fallback: force reload
      (window as any).location.reload();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full glass-card p-8 rounded-2xl">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">
          Cache Manager
        </h1>
        
        <p className="text-white/70 mb-8 text-center text-sm">
          Clear different types of cache to ensure you're seeing the latest changes.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => clearCache('all')}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Clearing...' : 'Clear All Cache'}
          </button>

          <button
            onClick={() => clearCache('static')}
            disabled={isLoading}
            className="w-full py-3 px-4 glass border border-border hover:bg-primary/10 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Clearing...' : 'Clear Static Assets'}
          </button>

          <button
            onClick={() => clearCache('api')}
            disabled={isLoading}
            className="w-full py-3 px-4 glass border border-border hover:bg-primary/10 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Clearing...' : 'Clear API Cache'}
          </button>

          <button
            onClick={clearBrowserCache}
            disabled={isLoading}
            className="w-full py-3 px-4 glass border border-border hover:bg-primary/10 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Clearing...' : 'Clear Browser Cache'}
          </button>
        </div>

        {result && (
          <div
            className={`mt-6 p-4 rounded-lg text-sm ${
              result.success
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}
          >
            {result.message}
            {result.clearedCaches && (
              <div className="mt-2 text-xs opacity-80">
                Cleared: {result.clearedCaches.join(', ')}
              </div>
            )}
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-border/50">
          <p className="text-xs text-white/50 text-center">
            💡 Tip: Use this when you notice outdated styles or content after making changes.
          </p>
        </div>
      </div>
    </div>
  );
}
