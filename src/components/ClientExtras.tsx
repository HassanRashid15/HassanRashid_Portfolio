'use client';

import { lazy, Suspense, useEffect, useState } from 'react';
import { runWhenIdle } from '@/lib/defer-idle';

const SonnerToaster = lazy(() =>
  import('@/components/ui/sonner').then((mod) => ({ default: mod.Toaster })),
);
const Chatbot = lazy(() => import('@/components/Chatbot'));

function DeferredChatbot() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    runWhenIdle(() => setReady(true), 800);
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <Chatbot />
    </Suspense>
  );
}

/** Non-blocking global UI. Must not wrap page content (preserves SSR). */
export function ClientExtras() {
  return (
    <>
      <Suspense fallback={null}>
        <SonnerToaster />
      </Suspense>
      <DeferredChatbot />
    </>
  );
}
