"use client";
import React from 'react';
import dynamic from 'next/dynamic';

const ProjectDetailContent = dynamic(
  () => import('./ProjectDetailContent'),
  { ssr: false, loading: () => <div className="min-h-screen bg-black" /> }
);

export default function ProjectDetailWrapper() {
  return <ProjectDetailContent />;
}
