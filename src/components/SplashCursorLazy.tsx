"use client";

import dynamic from "next/dynamic";

const SplashCursorWrapper = dynamic(
  () => import("@/components/SplashCursorWrapper").then((mod) => mod.default),
  { ssr: false },
);

export function SplashCursorLazy() {
  return <SplashCursorWrapper />;
}
