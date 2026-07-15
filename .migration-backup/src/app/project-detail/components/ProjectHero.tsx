"use client";

import { useCallback, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';

interface ProjectHeroProps {
  project: {
    title: string;
    image: string;
  };
}

export function ProjectHero({ project }: ProjectHeroProps) {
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
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700"
            style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
    </div>
  );
}
