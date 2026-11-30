import { ScrollReveal } from '@/components/effects/ScrollReveal';

interface Project {
  id: string;
  title: string;
  description: string;
  logo?: string | null;
  link: string;
}

interface ProjectHeaderProps {
  project: Project;
  onRequestProjects: string[];
  onRequestClick: () => void;
}

export function ProjectHeader({ project, onRequestProjects, onRequestClick }: ProjectHeaderProps) {
  return (
    <div className="max-w-7xl mx-auto text-center mb-12">
      <div className="flex items-center justify-center gap-4 mb-4">
        {project.logo && (
          <div className="w-12 h-12 overflow-hidden relative">
            <img src={project.logo} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-contain" />
          </div>
        )}
        <h1 className="text-3xl md:text-4xl text-white font-normal flex items-center gap-3 w-full justify-between">
          <div>
            {project.title}<span className="text-primary">.</span>
          </div>
          {onRequestProjects.includes(project.id) ? (
            <button
              type="button"
              onClick={onRequestClick}
              className="text-white/90 text-[17px] font-medium capitalize custom-link"
            >
              on Request
            </button>
          ) : project.link !== '#' && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-white/90 text-[17px] font-medium capitalize custom-link">
              Visit Website
            </a>
          )}
        </h1>
      </div>
      <p className="text-white/90 text-base md:text-lg max-w-5xl text-start leading-relaxed transition-opacity duration-700">
        <ScrollReveal delay={0.5}>{project.description}</ScrollReveal>
      </p>
    </div>
  );
}
