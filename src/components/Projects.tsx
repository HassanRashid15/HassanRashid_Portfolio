'use client';

import '@/styles/calypso-button.css';
import { motion, Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useMemo, memo, useLayoutEffect, useCallback } from "react";
import { ArrowRight, FileText, Github, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "./CaseStudyModal";
import projectsData from "@/data/projects.json";
import { getProjectForModal } from "@/lib/project-data";
import { ScrollFloatText } from "@/components/ScrollFloatText";
import { ScrollReveal, ScrollRevealBlock } from "@/components/ScrollReveal";
import ShinyText from "./ShinyText";
import { MultiLineShiny } from "./MultiLineShiny";
import "./SkillsMarquee.css";

// TypeScript interfaces for better type safety
interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  live: string;
  github: string;
  caseStudy: {
    overview: {
      challenge: string;
      solution: string;
      impact: string;
      client: string;
      industry: string;
      duration: string;
      teamSize: string;
    };
    challenge: string[];
    solution: string[];
    process: string[];
    results: string[];
    technical: string[];
  };
  logo?: string;
  resultScreenshots?: string[];
}

// Function to get random featured projects
const getFeaturedProjects = (projects: Project[], count: number): Project[] => {
  const shuffled = [...projects].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Logo Marquee Component
const LogoMarquee = memo(function LogoMarquee({ projects }: { projects: Project[] }) {
  const LogoItem = memo(function LogoItem({ project }: { project: Project }) {
    return (
      <div className="flex items-center justify-center w-32 h-20 border border-border/30 rounded-xl hover:shadow-lg backdrop-filter backdrop-blur-sm bg-white/[0.03] group cursor-pointer transition-all duration-300 hover:scale-105 hover:border-primary/30">
        <img
          src={project.logo || ''}
          alt={`${project.title} logo`}
          className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
          loading="lazy"
        />
      </div>
    );
  });

  LogoItem.displayName = 'LogoItem';

  const MemoizedMarqueeGroup = memo(function MarqueeGroup({ items }: { items: Project[] }) {
    return (
      <div className="flex shrink-0 animate-marquee gap-4 pr-4">
        {items.map((project) => (
          <LogoItem key={project.id} project={project} />
        ))}
      </div>
    );
  });

  MemoizedMarqueeGroup.displayName = 'MarqueeGroup';

  const marqueeContent = useMemo(() => (
    <>
      <MemoizedMarqueeGroup items={projects} />
      <MemoizedMarqueeGroup items={projects} />
    </>
  ), [projects]);

  return (
    <div className="relative w-full overflow-hidden mask-linear-gradient mb-16">
      <div className="flex w-full min-w-0 md:w-max md:min-w-full py-6">
        {marqueeContent}
      </div>
    </div>
  );
});

LogoMarquee.displayName = 'LogoMarquee';


export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [refreshKey, setRefreshKey] = useState(0);

  // Memoized data to prevent unnecessary recalculations
  const allProjects = useMemo(() => projectsData as Project[], []);
  const featuredProjects = useMemo(() => getFeaturedProjects(allProjects, 4), [allProjects]);
  const logoProjects = useMemo(() => {
    const allLogos = allProjects.filter(project => project.logo);
    return allLogos.slice(0, 4); // Limit to 4 logos
  }, [allProjects]);
  const statsBar = useMemo(() => [
    { value: `${(projectsData as Project[]).length}+`, label: "Total Projects", delay: 0.1 },
    { value: "100%", label: "Client Satisfaction", delay: 0.2 },
    { value: "4", label: "Featured", delay: 0.3 },
    { value: "50+", label: "Technologies Used", delay: 0.4 }
  ], []);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <section id="projects" className="py-20 md:py-24 relative overflow-hidden max-w-7xl mx-auto">
      {/* Enhanced background with sophisticated gradients */}
      <div>
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          // className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-accent/15 via-blue-500/10 to-primary/15 rounded-full blur-3xl"
          className=""
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/5 via-transparent to-transparent rounded-full blur-[120px]"
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
            className="absolute w-2 h-2 bg-primary/30 rounded-full blur-sm"
            style={{
              left: `${15 + i * 12}%`,
              top: `${20 + i * 10}%`,
            }}
          />
        ))}
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ transform: "translate3d(0,0,0)" }}
        >
          {/* Logo Marquee Section */}
          {logoProjects.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-12"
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
              <LogoMarquee projects={logoProjects} />
            </motion.div>
          )}

          <div className="text-center mb-16 md:mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2,
                type: "spring",
                stiffness: 80,
                damping: 12
              }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white flex flex-wrap items-start justify-start gap-x-2"
            >
              <ScrollFloatText
                segments={[
                  { text: "Featured" },
                  { text: "Projects", className: "text-primary glow-text" },
                ]}
              />
            </motion.h2>
           <ScrollRevealBlock delay={0.2}>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                  type: "spring",
                  stiffness: 60,
                  damping: 15
                }}
                className="text-white/90 text-xl max-w-3xl mt-2 text-start"
              >
                A curated selection of AI-driven solutions and high-scale SaaS platforms showcasing my expertise in modern automation and intelligent frontend architecture.
              </motion.p>
            </ScrollRevealBlock>
            {/* Enhanced decorative line with gradient animation */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.4,
                type: "spring",
                stiffness: 50,
                damping: 20
              }}
              className="mt-8 mx-auto h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full relative overflow-hidden"
            >
              <motion.div
                animate={{ x: [-100, 100] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Full Width Project Cards */}
      <div className="container mx-auto px-0">
        <div className="space-y-16 md:space-y-24 lg:space-y-32">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={`${project.id}-${refreshKey}`}
              project={project}
              index={index}
              isReversed={index % 2 !== 0}
              isLast={index === featuredProjects.length - 1}
              cachedData={allProjects}
            />
          ))}
        </div>
      </div>

      {/* Refresh Button */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 my-8 text-center flex justify-center hidden"
      >
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={handleRefresh}
            className="group inline-flex items-center gap-3 text-md font-semibold text-white hover:text-primary transition-colors bg-[var(--card-dark)]/90 backdrop-blur-sm border border-primary/20 rounded-2xl p-5 shadow-lg hover:shadow-xl hover:shadow-primary/20"
          >
            <RefreshCw className="w-5 h-5 transition-transform group-hover:rotate-180 duration-500" />
            <span>Shuffle Projects</span>
          </Button>
        </motion.div>
      </motion.div> */}

      {/* View All Projects Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 my-16 md:my-16 text-center flex justify-center"
      >
        <motion.a
          href="/projects"
          className="group inline-flex items-center gap-3 text-md font-semibold text-white hover:text-primary transition-colors bg-[var(--card-dark)]/90 backdrop-blur-sm border border-primary/20 rounded-2xl p-5 shadow-lg hover:shadow-xl hover:shadow-primary/20"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Explore All {allProjects.length} Projects</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </motion.a>
      </motion.div>

      {/* Enhanced Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 50,
          damping: 20
        }}
        className="container mx-auto px-4 mt-24 md:mt-32"
      >
        <motion.div
          className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group"
          whileHover={{
            scale: 1.02,
            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)"
          }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {/* Animated background gradient */}
          <motion.div
            animate={{
              background: [
                "linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.05), transparent)",
                "linear-gradient(45deg, transparent, rgba(168, 85, 247, 0.05), transparent)",
                "linear-gradient(45deg, transparent, rgba(59, 130, 246, 0.05), transparent)"
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
            {statsBar.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{
                  delay: stat.delay,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100,
                  damping: 10
                }}

                className="text-center"
              >
                <motion.p
                  className="text-3xl md:text-4xl font-bold text-primary mb-2"
                  whileHover={{
                    textShadow: "0 0 20px rgba(59, 130, 246, 0.5)"
                  }}
                >
                  {stat.value}
                </motion.p>
                <ScrollRevealBlock delay={stat.delay + 0.1}>
                  <p className="text-sm md:text-base text-muted-foreground">{stat.label}</p>
                </ScrollRevealBlock>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  isReversed: boolean;
  isLast: boolean;
  cachedData: Project[];
}

const ProjectCard = memo(function ProjectCard({ project, index, isReversed, isLast, cachedData }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [modalOpen, setModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const modalProject = getProjectForModal(project.id) ?? (project as Project & { logo?: string | null; resultScreenshots?: string[] });

  // Hover parallax state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const imageWrapRef = useRef<HTMLDivElement>(null);

  const handleImageMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = imageWrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 → 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  }, []);

  const handleImageMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full relative group"
        style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
      >
        {/* Enhanced background hover effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-accent/5 to-primary/8 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl blur-sm" />
        <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/20 rounded-3xl transition-all duration-500" />

        <div
          className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} min-h-[500px] lg:min-h-[600px] relative p-2 md:p-6`}
        >
          {/* Image Section - Enhanced */}
          <div className="w-full lg:w-1/2 relative flex justify-center items-center md:min-h-[350px]">
            <motion.div
              initial={{ scale: 1.05, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="w-full relative"
              style={{ perspective: 800 }}
            >
              {/* Image Container with parallax tilt */}
              <motion.div
                ref={imageWrapRef}
                onMouseMove={handleImageMouseMove}
                onMouseLeave={handleImageMouseLeave}
                animate={{
                  rotateY: tilt.x * 10,
                  rotateX: -tilt.y * 8,
                  scale: tilt.x !== 0 || tilt.y !== 0 ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{ transformStyle: "preserve-3d", willChange: "transform" }}
                className="relative w-full h-auto aspect-video overflow-hidden rounded-2xl md:rounded-3xl shadow-lg shadow-primary/8 group-hover:shadow-primary/15 transition-shadow duration-700"
              >
                {/* Loading placeholder with shimmer */}
                {/* {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-muted/10 to-muted/30 animate-pulse">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  </div>
                )} */}

                {/* Main Image */}
                <img src={project.image}
                  alt={`${project.title} - ${project.subtitle}`}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  className={`transition-all duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-0'} group-hover:scale-102 group-hover:brightness-102 will-change-transform`}
                  onLoad={() => setImageLoaded(true)}
                  loading="lazy"
                />

                {/* Enhanced Image Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-700" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-accent/8 opacity-0 group-hover:opacity-20 transition-opacity duration-700" />

                {/* Tech Stack Badges on Image - Enhanced */}
                {/* <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: -10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                      className="px-3 py-1.5 text-xs font-semibold bg-background/95 backdrop-blur-md text-foreground rounded-full border border-primary/30 shadow-md"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div> */}

                {/* Project number badge */}
                {/* <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center shadow-md"
                >
                  <span className="text-primary-foreground font-bold text-lg">{String(index + 1).padStart(2, "0")}</span>
                </motion.div> */}
              </motion.div>
            </motion.div>

            {/* Enhanced Decorative Corner Accents */}
          </div>

          {/* Content Section - Enhanced */}
          <div
            className={`lg:w-1/2 flex items-center ${isReversed ? "lg:pr-8 xl:pr-12 lg:pl-4" : "lg:pl-8 xl:pl-12 lg:pr-4"} py-8 lg:py-0`}
          >
            <div className="p-2 md:p-8 lg:p-10 lg:px-2 md:px-2 w-full">
              <motion.div
                initial={{ opacity: 0, x: isReversed ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-6"
              >
                {/* Category Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="inline-flex items-center gap-2 w-full"
                >
                  <ShinyText
                    text="Featured Project"
                    speed={2}
                    delay={0}
                    color="#ffffff"
                    shineColor="#10b981"
                    spread={100}
                    direction="right"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                    className="px-4 py-1.5 text-xs font-normal uppercase tracking-wider bg-gradient-to-r from-primary/20 to-accent/20 text-white rounded-full border border-primary/30"
                  />
                </motion.div>

                {/* Title - Enhanced */}
                <div className="flex items-center gap-4">
                  {project.logo && !logoError && (
                    <div className="w-12 h-12 rounded-xl overflow-hidden transition-colors flex items-center justify-center shrink-0">
                      <img
                        src={project.logo}
                        alt=""
                        className="w-full h-full object-contain"
                        onError={() => setLogoError(true)}
                      />
                    </div>
                  )}
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white transition-all duration-500 w-full">
                    <MultiLineShiny
                      text={project.title + "."}
                      color="#ffffff"
                      shineColor="#10b981"
                      speed={2}
                    />
                  </h3>
                </div>

                {/* Subtitle with icon */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
                  <p className="text-lg md:text-xl text-white font-semibold">
                    <ScrollFloatText text={project.subtitle} />
                  </p>
                </div>

                {/* Description Card - Enhanced Glass Effect */}
                <div className="relative group/card">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                  <div className="relative glass rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-all duration-300 backdrop-blur-xl">
                    <ScrollRevealBlock delay={0.1}>
                      <p className="text-white/90 leading-relaxed md:leading-loose text-sm md:text-base">
                        {project.description}
                      </p>
                    </ScrollRevealBlock>
                  </div>
                </div>

                {/* Tags - Enhanced with gradient hover */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.2, delay: 0.5 + i * 0.05 }}
                      whileHover={{ scale: 1.03, y: -1 }}
                      className="px-4 py-2 text-xs font-semibold bg-transparent text-foreground rounded-xl border border-border/50 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-pointer shadow-sm"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons — View Detail + Case Study (matches /projects) */}
                <div className="flex flex-row sm:flex-row items-start sm:items-center gap-4 pt-3">
                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Button
                      className="relative overflow-hidden bg-primary hover:bg-transparent text-primary-foreground px-5 sm:px-8 py-3 h-auto rounded-2xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group/btn button--calypso"
                      asChild
                    >
                      <a href={`/project-detail?id=${project.id}`} className="flex items-center gap-2">
                        <span className="relative z-10 text-sm hidden sm:inline">View Detail</span>
                        {/* <span className="relative z-10 text-sm sm:hidden">Detail</span> */}
                        <ArrowRight className="relative z-10 w-5 h-5 sm:ml-2 transition-transform group-hover/btn:translate-x-1 arrow-icon" />
                      </a>
                    </Button>
                  </motion.div>

                  <div className="flex gap-3">
                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <Button
                        variant="outline"
                        className="glass px-4 sm:px-6 py-3 h-auto rounded-2xl hover:border-primary/50 transition-all duration-300 font-semibold cursor-pointer"
                        onClick={() => setModalOpen(true)}
                      >
                        <FileText className="w-5 h-5 sm:mr-2" />
                        <span className="hidden sm:inline">Case Study</span>
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Case Study Modal */}
      <CaseStudyModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        id={modalProject.id}
        title={modalProject.title}
        subtitle={modalProject.subtitle}
        caseStudy={modalProject.caseStudy}
        logo={modalProject.logo ?? undefined}
        resultScreenshots={modalProject.resultScreenshots}
      />
    </>
  );
});

ProjectCard.displayName = 'ProjectCard';