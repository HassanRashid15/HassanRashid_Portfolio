import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "./CaseStudyModal";

const projects = [
  {
    title: "E-Commerce Platform",
    subtitle: "Full-Stack E-Commerce Solution",
    description: "A modern e-commerce solution with real-time inventory management, secure payment processing via Stripe, and an intuitive admin dashboard. Features include product filtering, wishlist functionality, and order tracking.",
    tags: ["React", "TypeScript", "Tailwind", "Stripe", "Node.js"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    live: "#",
    caseStudy: {
      overview: {
        challenge: "Build a scalable e-commerce platform that handles high traffic during sales events",
        solution: "Developed a React-based SPA with serverless backend and optimized caching",
        impact: "Increased conversion rates by 40% and reduced page load times by 60%",
        client: "TechRetail Inc.",
        industry: "E-Commerce",
        duration: "6 months",
        teamSize: "3 developers, 1 designer",
      },
      challenge: [
        "Existing platform couldn't handle traffic spikes during flash sales",
        "Poor mobile experience leading to high bounce rates",
        "Complex checkout flow causing cart abandonment",
        "Lack of real-time inventory updates causing overselling",
      ],
      solution: [
        "Built a React-based SPA with optimistic UI updates",
        "Implemented serverless architecture for auto-scaling",
        "Designed mobile-first responsive interface",
        "Integrated real-time WebSocket connections for inventory",
      ],
      process: [
        "Discovery phase: Analyzed existing platform pain points and user behavior",
        "Architecture design: Planned scalable microservices structure",
        "UI/UX redesign: Created wireframes and prototypes for mobile-first approach",
        "Development sprints: Two-week iterations with continuous deployment",
        "Testing & QA: Load testing, accessibility audits, and user acceptance testing",
        "Launch & monitoring: Phased rollout with real-time performance monitoring",
      ],
      results: [
        "40% increase in conversion rates within first month",
        "60% faster page load times across all devices",
        "99.9% uptime during major sale events",
        "35% reduction in cart abandonment rate",
      ],
      technical: [
        "React 18 with Suspense for code splitting",
        "Node.js serverless functions on AWS Lambda",
        "PostgreSQL with Redis caching layer",
        "Stripe Payment Intents API for secure transactions",
        "CloudFront CDN for global asset delivery",
      ],
    },
  },
  {
    title: "Task Management App",
    subtitle: "Collaborative Project Management Tool",
    description: "Collaborative project management tool with real-time updates, drag-and-drop functionality, and comprehensive team analytics. Includes Kanban boards, time tracking, and automated workflow features.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "WebSocket", "Redis"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    live: "#",
    caseStudy: {
      overview: {
        challenge: "Remote teams needed better collaboration and visibility into project progress",
        solution: "Created a real-time Kanban system with smart automation",
        impact: "Improved team productivity by 55% and reduced meeting time by 30%",
        client: "RemoteWork Solutions",
        industry: "SaaS / Productivity",
        duration: "4 months",
        teamSize: "2 developers, 1 PM",
      },
      challenge: [
        "Existing tools lacked real-time synchronization",
        "No visibility into team workload distribution",
        "Manual status updates wasting valuable time",
        "Difficult to track time spent on individual tasks",
      ],
      solution: [
        "Implemented WebSocket-based real-time updates",
        "Built automated workflow triggers and notifications",
        "Created visual workload balancing dashboard",
        "Integrated time tracking with automatic reminders",
      ],
      process: [
        "User research: Interviewed 20+ remote teams about pain points",
        "Feature prioritization: Created MVP scope based on user feedback",
        "Database design: Optimized schema for real-time queries",
        "Frontend development: Built responsive drag-and-drop interface",
        "Backend integration: Set up WebSocket server and event handling",
        "Beta testing: Rolled out to 5 pilot teams for feedback",
      ],
      results: [
        "55% improvement in team productivity metrics",
        "30% reduction in status update meetings",
        "92% user satisfaction score from beta testers",
        "50% faster project completion times",
      ],
      technical: [
        "Next.js 14 with App Router and Server Actions",
        "Prisma ORM with PostgreSQL database",
        "Socket.io for real-time bidirectional communication",
        "Redis for session management and caching",
        "Vercel Edge Functions for low-latency operations",
      ],
    },
  },
  {
    title: "AI Dashboard",
    subtitle: "ML Model Performance Analytics",
    description: "Analytics dashboard for AI model performance tracking with interactive visualizations and real-time metrics. Features include model comparison tools, A/B testing analytics, and automated reporting.",
    tags: ["React", "D3.js", "Python", "FastAPI", "TensorFlow"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    live: "#",
    caseStudy: {
      overview: {
        challenge: "Data science teams struggled to monitor and compare ML model performance",
        solution: "Built an interactive dashboard with real-time metrics and visualizations",
        impact: "Reduced model debugging time by 70% and accelerated deployment cycles",
        client: "AI Research Lab",
        industry: "Machine Learning / AI",
        duration: "5 months",
        teamSize: "2 developers, 1 data scientist",
      },
      challenge: [
        "No centralized view of model performance across environments",
        "Difficult to compare model versions side-by-side",
        "Manual reporting taking hours each week",
        "Lack of alerting for model drift and degradation",
      ],
      solution: [
        "Created unified dashboard aggregating metrics from multiple sources",
        "Built interactive comparison tools with D3.js visualizations",
        "Automated weekly reports with customizable templates",
        "Implemented real-time alerting for anomaly detection",
      ],
      process: [
        "Requirements gathering: Mapped all metrics teams needed to track",
        "Data pipeline design: Built ETL processes for metric aggregation",
        "Visualization prototyping: Tested chart types for clarity",
        "API development: Created FastAPI endpoints for real-time data",
        "Frontend implementation: Built responsive React dashboard",
        "Integration testing: Validated data accuracy across sources",
      ],
      results: [
        "70% reduction in model debugging and analysis time",
        "3x faster deployment cycles for new models",
        "100% coverage of critical performance metrics",
        "Weekly reports automated, saving 8+ hours per team",
      ],
      technical: [
        "React with TypeScript for type-safe frontend",
        "D3.js and Recharts for interactive visualizations",
        "FastAPI backend with async endpoints",
        "TensorFlow Serving integration for model metrics",
        "InfluxDB for time-series metric storage",
      ],
    },
  },
  {
    title: "Social Media App",
    subtitle: "Feature-Rich Social Platform",
    description: "Feature-rich social platform with stories, live streaming, and advanced content recommendation algorithms. Includes real-time messaging, notification system, and content moderation tools.",
    tags: ["React Native", "Firebase", "Redux", "ML Kit"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
    live: "#",
    caseStudy: {
      overview: {
        challenge: "Create an engaging social platform that stands out in a crowded market",
        solution: "Built a native mobile app with AI-powered content recommendations",
        impact: "Achieved 100K+ downloads with 4.8 star rating in first 3 months",
        client: "Startup Ventures",
        industry: "Social Media",
        duration: "8 months",
        teamSize: "4 developers, 2 designers, 1 PM",
      },
      challenge: [
        "Needed to differentiate from established social platforms",
        "Real-time features required low-latency architecture",
        "Content moderation at scale was a major concern",
        "Cross-platform consistency between iOS and Android",
      ],
      solution: [
        "Developed unique story and live streaming features",
        "Implemented Firebase for real-time database and auth",
        "Built ML-powered content moderation system",
        "Used React Native for consistent cross-platform experience",
      ],
      process: [
        "Market research: Analyzed competitor features and gaps",
        "Feature definition: Identified unique value propositions",
        "UI/UX design: Created engaging, intuitive interfaces",
        "MVP development: Built core social features first",
        "ML integration: Added recommendation and moderation systems",
        "Beta launch: Soft launch to gather user feedback",
        "Iteration: Refined features based on analytics and feedback",
        "Public launch: Full marketing push with influencer partnerships",
      ],
      results: [
        "100K+ downloads in first 3 months",
        "4.8 star average rating on app stores",
        "45% daily active user rate (industry avg: 25%)",
        "99.5% harmful content caught by moderation system",
      ],
      technical: [
        "React Native with Expo for cross-platform development",
        "Firebase Realtime Database and Cloud Functions",
        "Redux Toolkit for state management",
        "ML Kit for on-device content analysis",
        "Agora SDK for live streaming functionality",
      ],
    },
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
    subtitle: string;
    description: string;
    tags: string[];
    image: string;
    live: string;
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
}

function ProjectCard({ project, index, isReversed }: ProjectCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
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
                  onClick={() => setModalOpen(true)}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  <span>Case Study</span>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      </motion.div>
      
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
