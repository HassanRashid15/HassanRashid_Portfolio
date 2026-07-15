import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';

// Dynamically load the heavy client detail component to keep page bundle size minimal
const ProjectDetailClient = dynamic(() => import('./ProjectDetailClient'), {
  loading: () => (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
    </div>
  )
});

type PageParams = { id: string };
type PageSearchParams = { [key: string]: string | string[] | undefined };

// Generate static params for known projects
export async function generateStaticParams() {
  const projects = ['docmed', 'jokester', 'ai-dashboard', 'secure-access-hub'];
  
  return projects.map((id) => ({
    id,
  }));
}

// Generate metadata for each project
export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const resolvedParams = await params;
  try {
    const project = await import(`@/data/projects/${resolvedParams.id}.json`);
    const projectData = project.default;
    
    return {
      title: `${projectData.title} - Portfolio`,
      description: projectData.description,
      openGraph: {
        title: projectData.title,
        description: projectData.description,
        images: [projectData.image],
      },
    };
  } catch {
    return {
      title: 'Project Not Found - Portfolio',
    };
  }
}

export default async function ProjectPage({ params, searchParams }: { params: Promise<PageParams>; searchParams: Promise<PageSearchParams> }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  try {
    // Try to load individual project file
    const projectModule = await import(`@/data/projects/${resolvedParams.id}.json`);
    const project = projectModule.default;
    
    // Load other projects for "more projects" section
    let moreProjects: unknown[] = [];
    try {
      const allProjectsModule = await import('@/data/projects.json');
      const allProjects = allProjectsModule.default;
      moreProjects = allProjects
        .filter((p: { id: string }) => p.id !== resolvedParams.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    } catch {
      // Fallback: load from main project data
      const projectDataModule = await import('@/lib/project-data');
      const allProjectData = projectDataModule.default;
      const otherIds = Object.keys(allProjectData).filter(id => id !== resolvedParams.id);
      const selectedIds = otherIds.sort(() => Math.random() - 0.5).slice(0, 3);
      moreProjects = selectedIds.map(id => ({ ...allProjectData[id], id }));
    }
    
    return (
      <ProjectDetailClient 
        project={project} 
        moreProjects={moreProjects as any}
        searchParams={resolvedSearchParams}
      />
    );
  } catch {
    notFound();
  }
}
