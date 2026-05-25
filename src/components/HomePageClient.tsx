"use client";

import { HomeContent } from '@/components/HomeContent';
import dynamic from 'next/dynamic';

const SplashCursorWrapper = dynamic(
  () => import('@/components/SplashCursorWrapper').then((mod) => mod.default),
  { ssr: false },
);

export default function HomePageClient() {
  return (
    <>
      <HomeContent />
      <SplashCursorWrapper />
    </>
  );
}
