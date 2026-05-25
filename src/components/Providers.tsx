"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense, useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";

const TooltipProvider = lazy(() => import("@/components/ui/tooltip").then(mod => ({ default: mod.TooltipProvider })));
const UIToaster = lazy(() => import("@/components/ui/toaster").then(mod => ({ default: mod.Toaster })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then(mod => ({ default: mod.Toaster })));
const Chatbot = lazy(() => import("@/components/Chatbot"));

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
        <Suspense fallback={null}>
            <TooltipProvider>
                {children}
                <Suspense fallback={null}>
                    <UIToaster />
                </Suspense>
                <Suspense fallback={null}>
                    <SonnerToaster />
                </Suspense>
                {showChatbot ? <DeferredChatbot /> : null}
            </TooltipProvider>
        </Suspense>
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