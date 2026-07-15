'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { runWhenIdle } from '@/lib/defer-idle';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';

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
    const start = () => runWhenIdle(() => setReady(true), 4000);

    if (shouldSkipWelcomeScreen()) {
      start();
      return;
    }

    const onDismiss = () => start();
    window.addEventListener('welcome-dismissed', onDismiss);
    return () => window.removeEventListener('welcome-dismissed', onDismiss);
  }, []);

  if (!ready) return null;

  return (
    <SplashCursor DENSITY_DISSIPATION={8} SPLAT_FORCE={4500} SPLAT_RADIUS={0.15} />
  );
}
