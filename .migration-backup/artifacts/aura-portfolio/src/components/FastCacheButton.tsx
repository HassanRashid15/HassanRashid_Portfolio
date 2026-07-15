'use client';

import { useState } from 'react';
import { useFastCacheClear } from '@/hooks/useFastCacheClear';

export const FastCacheButton = ({ 
  instant = false, 
  onCleared 
}: { 
  instant?: boolean; 
  onCleared?: (success: boolean) => void;
}) => {
  const [status, setStatus] = useState<'idle' | 'clearing' | 'success' | 'error'>('idle');
  const { clearCache, clearCacheInstant, isClearing } = useFastCacheClear();

  const handleClear = async () => {
    if (isClearing()) return;

    setStatus('clearing');
    
    try {
      const success = instant ? clearCacheInstant() : await clearCache();
      setStatus(success ? 'success' : 'error');
      onCleared?.(success);
      
      // Reset status after 2 seconds
      setTimeout(() => setStatus('idle'), 2000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  const getButtonText = () => {
    switch (status) {
      case 'clearing': return instant ? 'Clearing...' : 'Clearing...';
      case 'success': return 'Cleared!';
      case 'error': return 'Failed';
      default: return instant ? 'Clear Cache (Instant)' : 'Clear Cache';
    }
  };

  const getButtonClass = () => {
    const base = "px-4 py-2 rounded-md transition-all duration-200 ";
    switch (status) {
      case 'clearing': return base + "bg-yellow-500 text-white";
      case 'success': return base + "bg-green-500 text-white";
      case 'error': return base + "bg-red-500 text-white";
      default: return base + "bg-primary text-primary-foreground hover:bg-primary/90";
    }
  };

  return (
    <button
      onClick={handleClear}
      disabled={status === 'clearing'}
      className={getButtonClass()}
    >
      {getButtonText()}
    </button>
  );
};
