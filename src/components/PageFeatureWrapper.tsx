'use client';

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { BackToTop } from "./BackToTop";

export function PageFeatureWrapper({ children }: { children: ReactNode }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    runWhenIdle(() => setShowBackToTop(true), 1200);
  }, []);

  // Always wrap — never remount children when extras become ready (that caused page flash).
  return (
    <SmoothScrollProvider>
      {children}
      {showBackToTop ? <BackToTop /> : null}
    </SmoothScrollProvider>
  );
}

PageFeatureWrapper.displayName = "PageFeatureWrapper";
