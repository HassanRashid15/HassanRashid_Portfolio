import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A modern e-commerce solution with real-time inventory management, secure payment processing via Stripe, and an intuitive admin dashboard. Features include product filtering, wishlist functionality, and order tracking.",
    tags: ["React", "TypeScript", "Tailwind", "Stripe", "Node.js"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    github: "#",
    live: "#",
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, drag-and-drop functionality, and comprehensive team analytics. Includes Kanban boards, time tracking, and automated workflow features.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "WebSocket", "Redis"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    github: "#",
    live: "#",
  },
  {
    title: "AI Dashboard",
    description: "Analytics dashboard for AI model performance tracking with interactive visualizations and real-time metrics. Features include model comparison tools, A/B testing analytics, and automated reporting.",
    tags: ["React", "D3.js", "Python", "FastAPI", "TensorFlow"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    github: "#",
    live: "#",
  },
  {
    title: "Social Media App",
    description: "Feature-rich social platform with stories, live streaming, and advanced content recommendation algorithms. Includes real-time messaging, notification system, and content moderation tools.",
    tags: ["React Native", "Firebase", "Redux", "ML Kit"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    github: "#",
    live: "#",
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-20">
            <p className="text-primary font-mono text-sm mb-4">02. My Work</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A selection of projects I've worked on, from concept to deployment.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Full Width Project Cards */}
      <div className="space-y-32">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            isReversed={index % 2 !== 0}
          />
        ))}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    tags: string[];
    image: string;
    github: string;
    live: string;
  };
  index: number;
  isReversed: boolean;
}

function ProjectCard({ project, index, isReversed }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="w-full"
    >
      <div
        className={`flex flex-col ${
          isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
        } min-h-[600px]`}
      >
        {/* Image Section */}
        <div className="lg:w-1/2 relative group overflow-hidden">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full min-h-[400px] lg:min-h-[600px]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-${
                isReversed ? "l" : "r"
              } from-background via-background/50 to-transparent opacity-60 lg:opacity-80`}
            />
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        </div>

        {/* Content Section */}
        <div
          className={`lg:w-1/2 flex items-center ${
            isReversed ? "lg:pr-16 lg:pl-8" : "lg:pl-16 lg:pr-8"
          }`}
        >
          <div className="p-8 lg:p-12 w-full">
            <motion.div
              initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="text-primary font-mono text-sm">
                Featured Project {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="text-3xl lg:text-4xl font-bold mt-4 mb-6 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <div className="glass-card mb-8">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-sm font-mono bg-primary/10 text-primary rounded-full border border-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                <Button
                  variant="default"
                  className="glow group/btn"
                  asChild
                >
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <span>View Live</span>
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="glass"
                  asChild
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    <span>Source Code</span>
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
