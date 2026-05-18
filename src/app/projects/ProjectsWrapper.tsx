"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const ProjectsContent = dynamic(
  () => import('./ProjectsContent'),
  { ssr: false, loading: () => <div className="min-h-screen bg-black" /> }
);

export default function ProjectsWrapper() {
  return <ProjectsContent />;
}
