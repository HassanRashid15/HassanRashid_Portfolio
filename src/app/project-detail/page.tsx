import { Suspense } from 'react';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';

// Dynamically load the heavy client-side content view, deferring it from route entry chunk
import ProjectDetailContent from './ProjectDetailContent';

export default function ProjectDetailPage() {
  return (
    <PageFeatureWrapper>
      <Suspense fallback={
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
      }>
        <ProjectDetailContent />
      </Suspense>
    </PageFeatureWrapper>
  );
}
