'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { runWhenIdle } from '@/lib/defer-idle';

const SplashCursor = dynamic(
  () => import("@/components/SplashCursor"),
  {
    ssr: false,
    loading: () => null,
  }
);

export default function SplashCursorWrapper() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canLoad = () =>
      typeof window !== 'undefined' &&
      localStorage.getItem('welcomeScreenShown') === 'true';

    if (canLoad()) {
      runWhenIdle(() => setReady(true), 4000);
      return;
    }

    const interval = setInterval(() => {
      if (canLoad()) {
        clearInterval(interval);
        runWhenIdle(() => setReady(true), 4000);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  if (!ready) return null;

  return (
    <SplashCursor DENSITY_DISSIPATION={8} SPLAT_FORCE={4500} SPLAT_RADIUS={0.15} />
  );
}
