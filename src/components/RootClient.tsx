"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useEffect } from 'react';

const Providers = dynamic(
  () => import("./Providers").then((mod) => mod.Providers),
  { ssr: false }
);

const CacheClearButton = dynamic(
  () => import("./CacheClearButton").then((mod) => mod.CacheClearButton),
  { ssr: false }
);

export function RootClient({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('serviceWorker' in navigator)) return;

    // Register service worker with a narrowed scope to avoid cross-project control
    navigator.serviceWorker.register('/sw.js', { scope: '/aura/' }).then((reg) => {
      if (process.env.NODE_ENV === 'development') {
        console.log('Service worker registered with scope:', reg.scope);
      }
    }).catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  }, []);
  return (
    <Providers includeThemeProvider={true}>
      <div className="relative z-10">
        {children}
        {process.env.NODE_ENV === "development" ? <CacheClearButton /> : null}
      </div>
    </Providers>
  );
}

RootClient.displayName = "RootClient";
