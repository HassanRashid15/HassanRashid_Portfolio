import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsWrapper from './ProjectsWrapper';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';

export const metadata: Metadata = {
  title: "All Projects",
  description: "Explore a curated selection of AI-driven solutions and high-scale SaaS platforms developed by Hassan Rashid.",
};

export default function ProjectsPage() {
  return (
    <PageFeatureWrapper>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <ProjectsWrapper />
      </Suspense>
    </PageFeatureWrapper>
  );
}
