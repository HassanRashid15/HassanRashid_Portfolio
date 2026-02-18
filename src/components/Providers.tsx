"use client";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/ThemeProvider";
import dynamic from "next/dynamic";
import { useState } from "react";

// Lazy load Chatbot component
const Chatbot = dynamic(() => import("@/components/Chatbot").then(mod => ({ default: mod.default })), {
  loading: () => null,
  ssr: false
});

export function Providers({ children, showChatbot = true }: { children: React.ReactNode; showChatbot?: boolean }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider>
                <TooltipProvider>
                    {children}
                    <Toaster />
                    <Sonner />
                    {showChatbot && <Chatbot />}
                </TooltipProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
}
