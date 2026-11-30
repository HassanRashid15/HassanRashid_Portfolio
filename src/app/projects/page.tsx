import { Suspense } from "react";
import { PageFeatureWrapper } from "@/components/PageFeatureWrapper";
import ProjectsContent from "./ProjectsContent";

export default function ProjectsPage() {
  return (
    <PageFeatureWrapper>
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <ProjectsContent />
      </Suspense>
    </PageFeatureWrapper>
  );
}
