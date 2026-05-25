"use client";

import dynamic from "next/dynamic";
import { lazy, Suspense, useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";
import { shouldSkipWelcomeScreen } from "@/lib/audit-detection";

const UIToaster = lazy(() => import("@/components/ui/toaster").then((mod) => ({ default: mod.Toaster })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then((mod) => ({ default: mod.Toaster })));
const Chatbot = lazy(() => import("@/components/Chatbot"));
const CacheClearButton = dynamic(
  () => import("./CacheClearButton").then((mod) => mod.CacheClearButton),
  { ssr: false },
);

function DeferredChatbot() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    runWhenIdle(() => setReady(true), 3500);
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <Chatbot />
    </Suspense>
  );
}

/** Non-blocking UI: toasts, chatbot, dev tools. Must not wrap page content (preserves SSR). */
export function ClientExtras() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js", { scope: "/aura/" }).catch(() => {
      // optional PWA helper — ignore registration failures
    });
  }, []);

  useEffect(() => {
    if (shouldSkipWelcomeScreen()) return;
    const onDismiss = () => {
      // reserved for future welcome-gated extras
    };
    window.addEventListener("welcome-dismissed", onDismiss);
    return () => window.removeEventListener("welcome-dismissed", onDismiss);
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <UIToaster />
      </Suspense>
      <Suspense fallback={null}>
        <SonnerToaster />
      </Suspense>
      <DeferredChatbot />
      {process.env.NODE_ENV === "development" ? <CacheClearButton /> : null}
    </>
  );
}
