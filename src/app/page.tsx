'use client';

import { lazy, Suspense } from 'react';
import { HomeContent } from '@/components/HomeContent';

const SplashCursorLazy = lazy(() =>
  import('@/components/effects/SplashCursorLazy').then((m) => ({ default: m.SplashCursorLazy })),
);

export default function Home() {
  return (
    <>
      <HomeContent />
      <Suspense fallback={null}>
        <SplashCursorLazy />
      </Suspense>
    </>
  );
}
