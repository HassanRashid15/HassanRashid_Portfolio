'use client';

import dynamic from 'next/dynamic';

const SplashCursor = dynamic(
  () => import("@/components/SplashCursor"),
  { 
    ssr: false,
    loading: () => null
  }
);

export default function SplashCursorWrapper() {
  return (
    <SplashCursor DENSITY_DISSIPATION={8} SPLAT_FORCE={4500} SPLAT_RADIUS={0.15} />
  );
}
