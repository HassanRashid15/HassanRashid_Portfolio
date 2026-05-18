"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProjectHeroProps {
  project: {
    title: string;
    image: string;
  };
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mb-32 flex justify-center"
    >
      <div className="relative w-full max-w-7xl group">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video flex items-center justify-center">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
          />
        </div>
      </div>
    </motion.div>
  );
}
