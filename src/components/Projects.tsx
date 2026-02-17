import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, FileText, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "./CaseStudyModal";
import projectsData from "@/data/projects.json";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);

  useEffect(() => {
    // Get random 4 projects from the projects data
    const getRandomProjects = (count: number) => {
      // Create a copy of the projects array to avoid mutating the original
      const shuffled = [...projectsData].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    };

    setFeaturedProjects(getRandomProjects(4));
  }, []);

  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      {/* Enhanced background decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ transform: "translate3d(0,0,0)" }}
        >
          <div className="text-center mb-16 md:mb-24">
            {/* Enhanced Section Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <p className="text-primary font-mono text-sm md:text-base font-semibold">
                02. My Work
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8"
            >
              Featured <span className="text-gradient glow-text">Projects</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
            >
              A curated selection of projects showcasing my expertise in building
              modern web applications from concept to deployment.
            </motion.p>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Full Width Project Cards */}
      <div className="container mx-auto px-0">
        {featuredProjects.length > 0 ? (
          <div className="space-y-16 md:space-y-24 lg:space-y-32">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={`${project.id}-${index}`}
                project={project}
                index={index}
                isReversed={index % 2 !== 0}
                isLast={index === featuredProjects.length - 1}
              />
            ))}
          </div>
        ) : (
          // Loading skeleton
          <div className="space-y-16 md:space-y-24 lg:space-y-32">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="flex flex-col lg:flex-row min-h-[500px] lg:min-h-[550px] animate-pulse"
              >
                <div className="lg:w-1/2 bg-muted/20 h-[300px] md:h-[400px] lg:h-full"></div>
                <div className="lg:w-1/2 p-6 md:p-8 lg:p-12">
                  <div className="h-3 w-28 bg-muted/20 rounded mb-6"></div>
                  <div className="h-7 w-3/4 bg-muted/20 rounded mb-4"></div>
                  <div className="space-y-2 mb-8">
                    <div className="h-3 w-full bg-muted/20 rounded"></div>
                    <div className="h-3 w-5/6 bg-muted/20 rounded"></div>
                    <div className="h-3 w-4/6 bg-muted/20 rounded"></div>
                  </div>
                  <div className="flex gap-2 mb-8">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-7 w-16 bg-muted/20 rounded-full"></div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <div className="h-9 w-32 bg-muted/20 rounded"></div>
                    <div className="h-9 w-32 bg-muted/20 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="container mx-auto px-4 mt-24 md:mt-32"
      >
        <div className="glass-card rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">{projectsData.length}+</p>
              <p className="text-sm md:text-base text-muted-foreground">Total Projects</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">100%</p>
              <p className="text-sm md:text-base text-muted-foreground">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">4</p>
              <p className="text-sm md:text-base text-muted-foreground">Featured</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">50+</p>
              <p className="text-sm md:text-base text-muted-foreground">Technologies Used</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

interface ProjectCardProps {
  project: {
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
  };
  index: number;
  isReversed: boolean;
  isLast: boolean;
}

function ProjectCard({ project, index, isReversed, isLast }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [modalOpen, setModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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
          className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
            } min-h-[500px] lg:min-h-[600px] relative p-4 md:p-6`}
        >
          {/* Image Section - Enhanced */}
          <div className="lg:w-1/2 relative overflow-hidden">
            <motion.div
              initial={{ scale: 1.05, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="w-full h-full min-h-[320px] md:min-h-[450px] lg:min-h-full relative overflow-hidden"
            >
              {/* Image Container with enhanced styling */}
              <div className="relative w-full h-full overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl shadow-primary/10 group-hover:shadow-primary/20 transition-shadow duration-500">
                {/* Loading placeholder with shimmer */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-muted/30 via-muted/10 to-muted/30 animate-pulse">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                  </div>
                )}

                {/* Main Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                    } group-hover:scale-105 group-hover:brightness-105 will-change-transform`}
                  onLoad={() => setImageLoaded(true)}
                  loading="lazy"
                />

                {/* Enhanced Image Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-30 transition-opacity duration-500" />

                {/* Tech Stack Badges on Image - Enhanced */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: -10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                      className="px-3 py-1.5 text-xs font-semibold bg-background/95 backdrop-blur-md text-foreground rounded-full border border-primary/20 shadow-lg"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Project number badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="absolute top-4 right-4 w-12 h-12 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-lg"
                >
                  <span className="text-primary-foreground font-bold text-lg">{String(index + 1).padStart(2, "0")}</span>
                </motion.div>
              </div>

              {/* Floating Action Button on Image - Enhanced */}
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.6 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="absolute bottom-6 right-6 bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 rounded-2xl shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 group/link"
              >
                <ArrowRight className="w-6 h-6 group-hover/link:translate-x-1 transition-transform duration-300" />
              </motion.a>
            </motion.div>

            {/* Enhanced Decorative Corner Accents */}
            <div className="absolute top-2 left-2 w-20 h-20 border-t-2 border-l-2 border-primary/40 rounded-tl-2xl group-hover:border-primary/60 transition-colors duration-300" />
            <div className="absolute bottom-2 right-2 w-20 h-20 border-b-2 border-r-2 border-accent/40 rounded-br-2xl group-hover:border-accent/60 transition-colors duration-300" />
          </div>

          {/* Content Section - Enhanced */}
          <div
            className={`lg:w-1/2 flex items-center ${isReversed
              ? "lg:pr-8 xl:pr-12 lg:pl-4"
              : "lg:pl-8 xl:pl-12 lg:pr-4"
              } py-8 lg:py-0`}
          >
            <div className="p-4 md:p-8 lg:p-10 w-full">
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
                  className="inline-flex items-center gap-2"
                >
                  <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-primary/20 to-accent/20 text-primary rounded-full border border-primary/30">
                    Featured Project
                  </span>
                </motion.div>

                {/* Title - Enhanced */}
                <div className="flex items-center gap-4">
                  {project.logo && (
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-secondary/50 p-2 border border-border group-hover:border-primary/30 transition-colors flex items-center justify-center shrink-0">
                      <img src={project.logo} alt="" className="w-full h-full object-contain" />
                    </div>
                  )}
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text group-hover:from-primary group-hover:to-accent transition-all duration-500">
                    {project.title}
                  </h3>
                </div>

                {/* Subtitle with icon */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
                  <p className="text-xl md:text-2xl text-primary font-semibold">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description Card - Enhanced Glass Effect */}
                <div className="relative group/card">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                  <div className="relative glass rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-all duration-300 backdrop-blur-xl">
                    <p className="text-muted-foreground leading-relaxed md:leading-loose text-base md:text-lg">
                      {project.description}
                    </p>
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
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 text-sm font-semibold bg-secondary/80 text-foreground rounded-xl border border-border/50 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all duration-300 cursor-default shadow-sm"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons - Enhanced */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      className="relative overflow-hidden bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-6 h-auto rounded-2xl font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group/btn"
                      asChild
                    >
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <span className="relative z-10 text-base">Visit Live Site</span>
                        <ArrowRight className="relative z-10 w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1" />
                        <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                      </a>
                    </Button>
                  </motion.div>

                  <div className="flex gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        variant="outline"
                        className="glass px-6 py-6 h-auto rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 font-semibold"
                        onClick={() => setModalOpen(true)}
                      >
                        <FileText className="w-5 h-5 mr-2" />
                        <span>Case Study</span>
                      </Button>
                    </motion.div>

                    {project.github && (
                      <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-2xl h-14 w-14 border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="w-6 h-6" />
                          </a>
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* View All Projects Link - Enhanced */}
        {isLast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 md:mt-24 pt-8 md:pt-12 border-t border-border/50"
          >
            <div className="text-center space-y-4">
              <p className="text-lg md:text-xl text-muted-foreground">
                Interested in seeing all my work?
              </p>
              <motion.a
                href="/projects"
                className="group inline-flex items-center gap-3 text-xl font-semibold text-primary hover:text-primary/80 transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                <span>Explore All {projectsData.length} Projects</span>
                <ExternalLink className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.a>
              <p className="text-sm text-muted-foreground">
                Detailed case studies, code samples, and project breakdowns
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Case Study Modal */}
      <CaseStudyModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        id={project.id}
        title={project.title}
        subtitle={project.subtitle}
        caseStudy={project.caseStudy}
        live={project.live}
        github={project.github}
        logo={project.logo}
        resultScreenshots={project.resultScreenshots}
      />
    </>
  );
}