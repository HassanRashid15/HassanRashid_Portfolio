import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const DemoContent = dynamic(
  () => import('./DemoContent').then(mod => ({ default: mod.DemoContent })),
  {
    loading: () => (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }
);

export default function DemoPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    }>
      <DemoContent />
    </Suspense>
  );
}