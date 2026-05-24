"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense } from "react";

const TooltipProvider = lazy(() => import("@/components/ui/tooltip").then(mod => ({ default: mod.TooltipProvider })));
const UIToaster = lazy(() => import("@/components/ui/toaster").then(mod => ({ default: mod.Toaster })));
const SonnerToaster = lazy(() => import("@/components/ui/sonner").then(mod => ({ default: mod.Toaster })));
const Chatbot = lazy(() => import("@/components/Chatbot"));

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
                {showChatbot && (
                  <Suspense fallback={null}>
                    <Chatbot />
                  </Suspense>
                )}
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