import React, { Suspense } from 'react';
import ProjectsWrapper from './ProjectsWrapper';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';


export default function ProjectsPage() {
  return (
    <PageFeatureWrapper>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <ProjectsWrapper />
      </Suspense>
    </PageFeatureWrapper>
  );
}
