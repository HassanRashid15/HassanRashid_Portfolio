"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, FileText, ExternalLink, Github, Cpu, Globe, Palette, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import projectsData from "@/data/projects.json";
import { FaFigma, FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaGitAlt, FaSass } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiGraphql, SiJest, SiCypress } from "react-icons/si";
import { Providers } from "@/components/Providers";

// Define project type
type ProjectType = 'all' | 'live' | 'figma' | 'ai';

export default function ProjectsPage() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeTab, setActiveTab] = useState<ProjectType>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [isMounted, setIsMounted] = useState(false);
    const projectsPerPage = 4;

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Filter projects based on active tab
    const filteredProjects = projectsData.filter(project => {
        switch (activeTab) {
            case 'live':
                return project.live !== "#";
            case 'figma':
                return project.tags.includes("Figma") || project.tags.includes("Design");
            case 'ai':
                return project.tags.includes("AI") || project.tags.includes("Machine Learning") ||
                    project.tags.includes("ML") || project.tags.includes("Artificial Intelligence");
            default:
                return true;
        }
    });

    // Pagination calculations
    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
    const startIndex = (currentPage - 1) * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    const currentProjects = filteredProjects.slice(startIndex, endIndex);

    // Reset page when tab changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeTab]);

    const tabs = [
        { id: 'all' as ProjectType, label: 'All Projects', icon: <Globe className="w-4 h-4" />, count: projectsData.length },
        { id: 'live' as ProjectType, label: 'Live Projects', icon: <ExternalLink className="w-4 h-4" />, count: projectsData.filter(p => p.live !== "#").length },
        { id: 'figma' as ProjectType, label: 'Figma to Code', icon: <FaFigma className="w-4 h-4" />, count: projectsData.filter(p => p.tags.includes("Figma") || p.tags.includes("Design")).length },
        { id: 'ai' as ProjectType, label: 'AI Featured', icon: <Cpu className="w-4 h-4" />, count: projectsData.filter(p => p.tags.includes("AI") || p.tags.includes("Machine Learning") || p.tags.includes("ML")).length }
    ];

    if (!isMounted) return null;

    return (
        <Providers>
            <div className="min-h-screen bg-transparent text-foreground">
                <Header />
            {/* Hero Section */}
            <section className="py-32 relative">
                <div className="container mx-auto px-4">
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-center mb-16">
                            <p className="text-primary font-mono text-sm mb-4">All Projects</p>
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                My <span className="text-gradient">Projects</span>
                            </h1>
                            <p className="text-muted-foreground max-w-2xl mx-auto text-lg mb-12">
                                A comprehensive collection of my work, from concept to deployment.
                                Each project represents unique challenges and innovative solutions.
                            </p>

                            {/* Technology Stack Icons */}
                            <div className="flex justify-center flex-wrap gap-6 mb-12">
                                <div className="flex items-center gap-2 px-4 py-2 glass rounded-full">
                                    <FaReact className="w-5 h-5 text-[#61DAFB]" />
                                    <SiNextdotjs className="w-5 h-5 text-black dark:text-white" />
                                    <SiTypescript className="w-5 h-5 text-[#3178C6]" />
                                    <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" />
                                    <FaNodeJs className="w-5 h-5 text-[#339933]" />
                                    <FaPython className="w-5 h-5 text-[#3776AB]" />
                                    <SiMongodb className="w-5 h-5 text-[#47A248]" />
                                    <FaAws className="w-5 h-5 text-[#FF9900]" />
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="inline-flex items-center glass p-1.5 rounded-xl mb-16">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${activeTab === tab.id
                                            ? 'bg-primary text-primary-foreground shadow-lg'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                                            }`}
                                    >
                                        {tab.icon}
                                        <span className="font-medium">{tab.label}</span>
                                        <span className={`px-2 py-0.5 text-xs rounded-full ${activeTab === tab.id
                                            ? 'bg-primary-foreground/20 text-primary-foreground'
                                            : 'bg-muted text-muted-foreground'
                                            }`}>
                                            {tab.count}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="pb-32">
                <div className="container mx-auto px-4">
                    {currentProjects.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {currentProjects.map((project, index) => (
                                    <ProjectCard
                                        key={project.title}
                                        project={project}
                                        index={index}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-4 mt-16">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="glass"
                                    >
                                        <ChevronLeft className="w-4 h-4 mr-2" />
                                        Previous
                                    </Button>

                                    <div className="flex items-center gap-2">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                            <Button
                                                key={page}
                                                variant={currentPage === page ? "default" : "outline"}
                                                size="sm"
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-10 h-10 ${currentPage === page ? "glow" : "glass"
                                                    }`}
                                            >
                                                {page}
                                            </Button>
                                        ))}
                                    </div>

                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="glass"
                                    >
                                        Next
                                        <ChevronRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            )}
                        </>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20"
                        >
                            <div className="glass-card p-12 max-w-md mx-auto rounded-2xl">
                                <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Cpu className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">No projects found</h3>
                                <p className="text-muted-foreground">
                                    No projects match the current filter. Try selecting a different category.
                                </p>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
            <Footer />
            </div>
        </Providers>
    );
}

function ProjectCard({ project, index }: any) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [modalOpen, setModalOpen] = useState(false);

    // Get appropriate icon for project type
    const getProjectIcon = () => {
        if (project.tags.includes("Figma") || project.tags.includes("Design")) {
            return <FaFigma className="w-4 h-4 mr-2 text-[#F24E1E]" />;
        }
        if (project.tags.includes("AI") || project.tags.includes("Machine Learning")) {
            return <Cpu className="w-4 h-4 mr-2 text-primary" />;
        }
        if (project.live !== "#") {
            return <ExternalLink className="w-4 h-4 mr-2 text-primary" />;
        }
        return <Globe className="w-4 h-4 mr-2 text-primary" />;
    };

    return (
        <>
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group"
            >
                <div className="glass-card p-8 h-full flex flex-col hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-primary/30">
                    {/* Project Type Badge */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-primary font-mono text-sm">
                                Project {String(index + 1).padStart(2, "0")}
                            </span>
                            <div className="flex items-center text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                {getProjectIcon()}
                                {project.tags.includes("Figma") ? "Design to Code" :
                                    project.tags.includes("AI") ? "AI Project" :
                                        project.live !== "#" ? "Live Project" : "Project"}
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative overflow-hidden rounded-xl mb-6 h-48">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Live Demo Badge */}
                        {project.live !== "#" && (
                            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-full text-xs font-medium">
                                <ExternalLink className="w-3 h-3" />
                                Live Demo
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col">
                        <div className="mb-4">
                            <div className="flex items-center gap-3 mb-2">
                                {project.logo && (
                                    <div className="w-8 h-8 rounded-lg overflow-hidden bg-primary/5 p-1.5 border border-primary/10 group-hover:border-primary/30 transition-colors flex items-center justify-center shrink-0">
                                        <img src={project.logo} alt="" className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                            </div>
                            <p className="text-muted-foreground text-sm">
                                {project.subtitle}
                            </p>
                        </div>

                        <p className="text-muted-foreground mb-6 flex-1">
                            {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {project.tags.map((tag: any) => {
                                const getTagIcon = (tag: string) => {
                                    switch (tag.toLowerCase()) {
                                        case 'react': return <FaReact className="w-3 h-3" />;
                                        case 'next.js': return <SiNextdotjs className="w-3 h-3" />;
                                        case 'typescript': return <SiTypescript className="w-3 h-3" />;
                                        case 'tailwind': return <SiTailwindcss className="w-3 h-3" />;
                                        case 'node.js': return <FaNodeJs className="w-3 h-3" />;
                                        case 'python': return <FaPython className="w-3 h-3" />;
                                        case 'mongodb': return <SiMongodb className="w-3 h-3" />;
                                        case 'aws': return <FaAws className="w-3 h-3" />;
                                        case 'docker': return <FaDocker className="w-3 h-3" />;
                                        case 'git': return <FaGitAlt className="w-3 h-3" />;
                                        case 'sass': return <FaSass className="w-3 h-3" />;
                                        case 'postgresql': return <SiPostgresql className="w-3 h-3" />;
                                        case 'graphql': return <SiGraphql className="w-3 h-3" />;
                                        case 'jest': return <SiJest className="w-3 h-3" />;
                                        case 'cypress': return <SiCypress className="w-3 h-3" />;
                                        default: return null;
                                    }
                                };
                                const icon = getTagIcon(tag);
                                return (
                                    <span
                                        key={tag}
                                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
                                    >
                                        {icon}
                                        {tag}
                                    </span>
                                );
                            })}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-3">
                            <Button variant="default" size="sm" className="glow group/btn flex-1" asChild>
                                <a href={project.live} target="_blank" rel="noopener noreferrer">
                                    <span>View Live</span>
                                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                                </a>
                            </Button>
                            <Button variant="outline" size="sm" className="glass flex-1" onClick={() => setModalOpen(true)}>
                                <FileText className="w-4 h-4 mr-2" />
                                <span>Case Study</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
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
