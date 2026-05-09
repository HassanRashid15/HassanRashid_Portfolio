"use client";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense, useState } from "react";

const Chatbot = lazy(() => import("@/components/Chatbot"));

export function Providers({ children, showChatbot = true, includeThemeProvider = true }: { children: React.ReactNode; showChatbot?: boolean; includeThemeProvider?: boolean }) {
    const [queryClient] = useState(() => new QueryClient());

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
            <QueryClientProvider client={queryClient}>
                <ThemeProvider>
                    {content}
                </ThemeProvider>
            </QueryClientProvider>
        );
    }

    return (
        <QueryClientProvider client={queryClient}>
            {content}
        </QueryClientProvider>
    );
}
