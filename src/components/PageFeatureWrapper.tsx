'use client';

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { BackToTop } from "./BackToTop";

export function PageFeatureWrapper({ children }: { children: ReactNode }) {
  const [scrollReady, setScrollReady] = useState(false);

  useEffect(() => {
    runWhenIdle(() => setScrollReady(true), 1200);
  }, []);

  if (!scrollReady) {
    return <>{children}</>;
  }

  return (
    <SmoothScrollProvider>
      {children}
      <BackToTop />
    </SmoothScrollProvider>
  );
}

PageFeatureWrapper.displayName = "PageFeatureWrapper";
