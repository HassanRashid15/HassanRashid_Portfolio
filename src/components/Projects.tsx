import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, FileText, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "./CaseStudyModal";
import projectsData from "@/data/projects.json";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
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
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-primary font-mono text-sm md:text-base mb-3 md:mb-4">
                02. My Work
              </p>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg"
            >
              A selection of projects I've worked on, from concept to deployment.
              <motion.span 
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="block text-sm md:text-base mt-2 md:mt-3 text-primary/80 font-medium"
              >
                (Showing 4 random projects • Refresh to see different ones)
              </motion.span>
            </motion.p>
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
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1 }}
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
  };
  index: number;
  isReversed: boolean;
  isLast: boolean;
}

function ProjectCard({ project, index, isReversed, isLast }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [modalOpen, setModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 80 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.1 * (index + 1) }}
        className="w-full relative group"
      >
        {/* Background hover effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
        
        <div
          className={`flex flex-col ${
            isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
          } min-h-[500px] lg:min-h-[550px] relative`}
        >
          {/* Image Section - Enhanced */}
          <div className="lg:w-1/2 relative overflow-hidden">
            <motion.div
              initial={{ scale: 1.1, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 * (index + 1) }}
              className="w-full h-full min-h-[300px] md:min-h-[400px] lg:min-h-full relative overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative w-full h-full overflow-hidden rounded-xl md:rounded-2xl">
                {/* Loading placeholder */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gradient-to-br from-muted/20 to-muted/10 animate-pulse" />
                )}
                
                {/* Main Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  } group-hover:scale-105 group-hover:brightness-110`}
                  onLoad={() => setImageLoaded(true)}
                  loading="lazy"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent opacity-70" />
                
                {/* Tech Stack Badges on Image */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                      className="px-3 py-1.5 text-xs font-medium bg-background/90 backdrop-blur-sm text-foreground rounded-full border border-border/50"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Floating Action Button on Image */}
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute bottom-6 right-6 bg-gradient-to-r from-primary to-primary/80 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group/link"
              >
                <ArrowRight className="w-5 h-5 group-hover/link:rotate-45 transition-transform duration-300" />
              </motion.a>
            </motion.div>

            {/* Decorative Corner Accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-xl" />
          </div>

          {/* Content Section - Enhanced */}
          <div
            className={`lg:w-1/2 flex items-center ${
              isReversed 
                ? "lg:pr-8 xl:pr-12 lg:pl-6" 
                : "lg:pl-8 xl:pl-12 lg:pr-6"
            } py-8 lg:py-0`}
          >
            <div className="p-6 md:p-8 lg:p-10 w-full">
              <motion.div
                initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="space-y-6"
              >
                {/* Project Number */}
                <div className="flex items-center gap-3">
                  <span className="text-primary font-mono text-sm md:text-base font-semibold">
                    Project {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px flex-grow bg-gradient-to-r from-primary/30 to-transparent" />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-primary/80 font-medium">
                  {project.subtitle}
                </p>

                {/* Description Card */}
                <div className="glass-card rounded-xl p-6 border border-border/50 hover:border-primary/30 transition-colors duration-300">
                  <p className="text-muted-foreground leading-relaxed md:leading-loose text-base md:text-lg">
                    {project.description}
                  </p>
                </div>

                {/* Tags - Enhanced */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                      className="px-4 py-2 text-sm font-medium bg-primary/5 text-primary rounded-full border border-primary/10 hover:bg-primary/10 hover:border-primary/20 transition-all duration-300 cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons - Enhanced */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                  <Button
                    variant="default"
                    className="glow group/btn px-6 py-6 h-auto rounded-xl"
                    asChild
                  >
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <span className="text-base">Visit Live Site</span>
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </a>
                  </Button>
                  
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="glass px-5 py-6 h-auto rounded-xl hover:border-primary/50"
                      onClick={() => setModalOpen(true)}
                    >
                      <FileText className="w-5 h-5 mr-2" />
                      <span>Case Study</span>
                    </Button>
                    
                    {project.github && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-xl h-12 w-12 border border-border/50 hover:border-primary/50"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-5 h-5" />
                        </a>
                      </Button>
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
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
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
        title={project.title}
        subtitle={project.subtitle}
        caseStudy={project.caseStudy}
      />
    </>
  );
}