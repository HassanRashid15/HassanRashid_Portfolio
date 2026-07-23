import { Suspense } from 'react';
import { DemoContent } from './DemoContent';

export default function DemoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <DemoContent />
    </Suspense>
  );
}
