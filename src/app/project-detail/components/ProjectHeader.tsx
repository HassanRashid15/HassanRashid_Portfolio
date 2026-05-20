"use client";

import { ScrollReveal } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';
import Image from 'next/image';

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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-4 mb-4"
      >
        {project.logo && (
          <div className="w-12 h-12 overflow-hidden relative">
            <Image src={project.logo} alt="" fill className="object-contain" sizes="48px" />
          </div>
        )}
        <h1 className="text-3xl md:text-4xl text-white font-bold flex items-center gap-3 w-full justify-between">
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
      </motion.div>
      <ScrollReveal delay={0.5}> <p className="text-white text-mg md:text-lg max-w-5xl text-start leading-relaxed">
        {project.description}
      </p> </ScrollReveal>
    </div>
  );
}
