"use client";

import dynamic from 'next/dynamic';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';

const HomeContent = dynamic(
  () => import("@/components/HomeContent").then((mod) => mod.HomeContent),
  {
    ssr: false,
    loading: () => <div className="min-h-screen bg-black" />,
  }
);

const SplashCursorWrapper = dynamic(
  () => import("@/components/SplashCursorWrapper").then((mod) => mod.default),
  { ssr: false }
);

export default function HomePageClient() {
  return (
    <PageFeatureWrapper>
      <SplashCursorWrapper />
      <HomeContent />
    </PageFeatureWrapper>
  );
}
