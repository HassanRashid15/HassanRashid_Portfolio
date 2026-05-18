"use client";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense } from "react";

const Chatbot = lazy(() => import("@/components/Chatbot"));

export function Providers({ children, showChatbot = true, includeThemeProvider = true }: { children: React.ReactNode; showChatbot?: boolean; includeThemeProvider?: boolean }) {
    const content = (
        <TooltipProvider>
            {children}
            <Toaster />
            <Sonner />
            {showChatbot && (
              <Suspense fallback={null}>
                <Chatbot />
              </Suspense>
            )}
        </TooltipProvider>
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
