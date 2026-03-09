'use client';

import { useState } from 'react';
import { useCacheClear } from '@/hooks/useCacheClear';

export const CacheManager = () => {
  const [isClearing, setIsClearing] = useState(false);
  const { clearCache } = useCacheClear();

  const handleClearCache = async () => {
    setIsClearing(true);
    const success = await clearCache();
    setIsClearing(false);
    
    if (success) {
      console.log('Cache cleared successfully');
      // Optionally show a toast notification
    } else {
      console.error('Failed to clear cache');
    }
  };

  return (
    <button
      onClick={handleClearCache}
      disabled={isClearing}
      className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
    >
      {isClearing ? 'Clearing...' : 'Clear Cache'}
    </button>
  );
};
