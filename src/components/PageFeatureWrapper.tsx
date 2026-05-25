"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

const BackToTop = dynamic(
  () => import("./BackToTop").then((mod) => mod.BackToTop),
  { ssr: false }
);

export function PageFeatureWrapper({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      {children}
      <BackToTop />
    </SmoothScrollProvider>
  );
}

PageFeatureWrapper.displayName = "PageFeatureWrapper";
