"use client";

import dynamic from 'next/dynamic';

const HomeContent = dynamic(() => import("@/components/HomeContent").then(mod => mod.HomeContent), { 
  ssr: false,
  loading: () => <div className="min-h-screen bg-black" />
});

export default function Home() {
  return <HomeContent />;
}
