'use client';

import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense, useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";
import { shouldSkipWelcomeScreen } from "@/lib/audit-detection";

const TooltipProvider = lazy(() =>
  import("@/components/ui/tooltip").then((mod) => ({ default: mod.TooltipProvider })),
);
const UIToaster = lazy(() => import("@/components/ui/toaster").then(mod => ({ default: mod.Toaster })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then(mod => ({ default: mod.Toaster })));
const Chatbot = lazy(() => import("@/components/Chatbot"));

function DeferredTooltipProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (shouldSkipWelcomeScreen()) {
      runWhenIdle(() => setReady(true), 2000);
      return;
    }
    const onDismiss = () => runWhenIdle(() => setReady(true), 500);
    window.addEventListener('welcome-dismissed', onDismiss);
    return () => window.removeEventListener('welcome-dismissed', onDismiss);
  }, []);

  if (!ready) return <>{children}</>;
  return (
    <Suspense fallback={<>{children}</>}>
      <TooltipProvider>{children}</TooltipProvider>
    </Suspense>
  );
}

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

export function Providers({ children, showChatbot = true, includeThemeProvider = true }: { children: React.ReactNode; showChatbot?: boolean; includeThemeProvider?: boolean }) {
    const content = (
        <DeferredTooltipProvider>
            {children}
            <Suspense fallback={null}>
                <UIToaster />
            </Suspense>
            <Suspense fallback={null}>
                <SonnerToaster />
            </Suspense>
            {showChatbot ? <DeferredChatbot /> : null}
        </DeferredTooltipProvider>
    );

    if (includeThemeProvider) {
        return (
            <ThemeProvider>
                {content}
            </ThemeProvider>
        );
    }

    return content;
}