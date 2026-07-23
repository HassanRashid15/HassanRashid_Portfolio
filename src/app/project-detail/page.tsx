import { Suspense } from 'react';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';
import ProjectDetailContent from './ProjectDetailContent';

export default function ProjectDetailPage() {
  return (
    <PageFeatureWrapper>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <ProjectDetailContent />
      </Suspense>
    </PageFeatureWrapper>
  );
}
