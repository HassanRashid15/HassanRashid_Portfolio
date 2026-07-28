'use client';

import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { Cpu } from 'lucide-react';

interface ProjectHeroProps {
  project: {
    id: string;
    title: string;
    image: string;
    tags?: string[];
    live?: string;
  };
  onRequestProjects: string[];
}

export function ProjectHero({ project, onRequestProjects }: ProjectHeroProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const handleImageMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = imageWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  }, []);

  const handleImageMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div className="mb-32 flex justify-center">
      <div className="relative w-full max-w-7xl group" style={{ perspective: 800 }}>
        <div
          ref={imageWrapRef}
          onMouseMove={handleImageMouseMove}
          onMouseLeave={handleImageMouseLeave}
          style={{
            transform: `perspective(800px) rotateY(${tilt.x * 10}deg) rotateX(${-tilt.y * 8}deg) scale(${tilt.x !== 0 || tilt.y !== 0 ? 1.02 : 1})`,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            transition: 'transform 220ms ease-out',
          }}
          className="relative overflow-hidden rounded-2xl shadow-2xl aspect-video flex items-center justify-center"
        >
          <img src={project.image} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-cover transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
            {project.tags?.includes("Figma") && (
              <div className="flex items-center text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 backdrop-blur-sm">
                <img src="/Assets/figma.svg" alt="Figma" className="w-3 h-3 mr-1" />Design to Code
              </div>
            )}
            {(project.tags?.includes("AI") || project.tags?.includes("Machine Learning")) && (
              <div className="flex items-center text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 backdrop-blur-sm"><Cpu className="w-3 h-3 mr-1" />AI Featured</div>
            )}
            {project.live !== "#" && !onRequestProjects.includes(project.id) && (
              <div className="flex items-center text-xs px-2 py-1 rounded-full text-white/90 font-semibold border border-green-500/20 relative backdrop-blur-sm">
                <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse"></div>
                <div className="relative flex items-center gap-1 px-4 py-0.5"><div className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></div>Live Project</div>
              </div>
            )}
            {onRequestProjects.includes(project.id) && (
              <div className="flex items-center text-xs px-2 py-1 rounded-full text-white/90 font-semibold border border-orange-500/20 relative backdrop-blur-sm">
                <div className="absolute inset-0 bg-orange-500/20 rounded-full animate-pulse"></div>
                <div className="relative flex items-center gap-1 px-4 py-0.5"><div className="w-2 h-2 bg-orange-500 rounded-full mr-1.5 animate-pulse"></div>Request Only</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
