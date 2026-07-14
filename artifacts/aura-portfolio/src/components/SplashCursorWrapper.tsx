'use client';

import SplashCursor from "@/components/SplashCursor";

export default function SplashCursorWrapper() {
  return (
    <SplashCursor DENSITY_DISSIPATION={8} SPLAT_FORCE={4500} SPLAT_RADIUS={0.15} />
  );
}
