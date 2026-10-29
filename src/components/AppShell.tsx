'use client';

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientExtras } from "@/components/ClientExtras";
import { ResumeModalProvider } from "@/components/ResumeModalContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

/** Client shell that wraps SSR page content without disabling SSR. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Ensure non-home routes never stay stuck under welcome-loading cover
    if (pathname !== '/') {
      document.documentElement.classList.remove('welcome-loading');
    }
  }, [pathname]);

  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <ResumeModalProvider>
          <div className="relative z-10 min-h-screen bg-black">{children}</div>
          <ClientExtras />
        </ResumeModalProvider>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
