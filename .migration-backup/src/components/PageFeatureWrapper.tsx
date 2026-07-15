"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { runWhenIdle } from "@/lib/defer-idle";

const SmoothScrollProvider = dynamic(
  () =>
    import("./SmoothScrollProvider").then((mod) => mod.SmoothScrollProvider),
  { ssr: false },
);

const BackToTop = dynamic(
  () => import("./BackToTop").then((mod) => mod.BackToTop),
  { ssr: false },
);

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
