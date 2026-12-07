'use client';

import React, { useMemo, useRef } from 'react';
import { motion, useInView } from "framer-motion";
import { ScrollRevealBlock } from '@/components/effects/ScrollReveal';
import projectsData from '@/data/projects.json';

interface Project {
  id: string;
  title: string;
  logo?: string;
  live?: string;
}

export const TrustedBy = () => {
  const logoProjects = useMemo(() => {
    return (projectsData as Project[]).filter(project => project.logo);
  }, []);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  if (logoProjects.length === 0) return null;

  return (
    <section id="trusted-by" className="py-16 md:py-24 relative overflow-hidden">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="text-center mb-6">
          <ScrollRevealBlock delay={0.1}>
            <p className="text-sm font-semibold text-primary tracking-wide uppercase mb-2">
              Trusted By
            </p>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Brands I've Worked With
            </h3>
          </ScrollRevealBlock>
        </div>
        <div className="relative w-full overflow-hidden mask-linear-gradient">
          <div className="flex w-full min-w-0 md:w-max md:min-w-full py-6 sm:py-10">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 animate-marquee gap-3 sm:gap-8 pr-3 sm:pr-8"
                aria-hidden={copy === 1 || undefined}
              >
                {logoProjects.map((project) => {
                  const cardClass =
                    "skill-card technical-skill-boxes group relative flex flex-col items-center justify-center gap-2 sm:gap-3 w-28 h-32 sm:w-40 sm:h-44 shrink-0 overflow-hidden bg-[var(--card-dark)]/90 backdrop-blur-sm hover:shadow-[0_10px_30px_rgba(var(--primary-color-rgb),0.2)] transition-all duration-300 p-4 sm:p-5 md:p-6 cursor-pointer rounded-lg sm:rounded-xl";
                  const content = (
                    <>
                      <div className="relative w-10 h-10 sm:w-[50%] sm:h-full flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300 opacity-80 group-hover:opacity-100">
                        <img
                          src={project.logo || ""}
                          alt={project.title}
                          className="w-full h-full object-contain"
                          loading="eager"
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                      <span className="text-xs sm:text-md font-medium text-white/90 group-hover:text-primary transition-colors text-center px-1 line-clamp-1">
                        {project.title}
                      </span>
                    </>
                  );
                  return project.live ? (
                    <a
                      key={`${copy}-${project.id}`}
                      href={project.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      title={project.title}
                      className={cardClass}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={`${copy}-${project.id}`}
                      title={project.title}
                      className={cardClass}
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
