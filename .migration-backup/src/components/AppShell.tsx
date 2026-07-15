"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientExtras } from "@/components/ClientExtras";

/** Client shell that wraps SSR page content without disabling SSR. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <div className="relative z-10">{children}</div>
      <ClientExtras />
    </ThemeProvider>
  );
}
