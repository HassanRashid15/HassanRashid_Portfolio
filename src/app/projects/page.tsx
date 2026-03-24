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
import { getProjectForModal } from "@/lib/project-data";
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

    // Configuration for projects that need "On Request" handling
    const onRequestProjects = ['secure-access-hub', 'la-maison-restaurant', 'ai-chat-platform'];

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
                return project.id === "ai-chat-platform" || project.tags.includes("AI") || project.tags.includes("Machine Learning") ||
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
        { id: 'live' as ProjectType, label: 'Live Projects', icon: <div className="relative flex items-center"><div className="w-4 h-4" /><span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span></div>, count: projectsData.filter(p => p.live !== "#").length },
        { id: 'figma' as ProjectType, label: 'Figma Convertor', icon: <img src="/Assets/figma.svg" alt="Figma" className="w-4 h-4" />, count: projectsData.filter(p => p.tags.includes("Figma") || p.tags.includes("Design")).length },
        { id: 'ai' as ProjectType, label: 'AI Featured', icon: <Cpu className="w-4 h-4" />, count: projectsData.filter(p => p.tags.includes("AI") || p.tags.includes("Machine Learning") || p.tags.includes("ML")).length }
    ];

    if (!isMounted) return null;

    return (
        <Providers>
            <div className="min-h-screen bg-transparent text-foreground">
                <Header />
            {/* Hero Section */}
            <section className="py-32 relative !pb-0">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-center mb-16">
                            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                                My <span className="text-primary">Projects</span>.
                            </h1>
                            <p className="text-white max-w-7xl mx-auto text-lg mb-12">
                                A comprehensive collection of my work, from concept to deployment.
                                Each project represents unique challenges and innovative solutions.
                            </p>

                            {/* Tabs */}
                            <div className="inline-flex items-center glass p-2 rounded-full mb-3 overflow-x-auto scrollbar-hide max-w-full gap-2 px-3 w-full">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap flex-shrink-0 ${activeTab === tab.id
                                            ? 'bg-primary text-primary-foreground shadow-lg'
                                            : 'text-white/80 hover:text-foreground hover:bg-muted/50'
                                            }`}
                                    >
                                        {tab.icon}
                                        <span className="font-medium text-sm">{tab.label}</span>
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
                <div className="max-w-7xl mx-auto px-4">
                    {currentProjects.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {currentProjects.map((project, index) => (
                                    <ProjectCard
                                        key={project.title}
                                        project={project}
                                        index={index}
                                        currentPage={currentPage}
                                        projectsPerPage={projectsPerPage}
                                        onRequestProjects={onRequestProjects}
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

function ProjectCard({ project, index, currentPage, projectsPerPage, onRequestProjects }: any) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [modalOpen, setModalOpen] = useState(false);
    const modalProject = getProjectForModal(project.id) ?? project;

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
                <div className="glass-card p-5 h-full flex flex-col hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-primary/30">
                    {/* Project Type Badge */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-primary font-mono text-sm">
                                Project {String((currentPage - 1) * projectsPerPage + index + 1).padStart(2, "0")}
                            </span>
                            <div className="flex items-center gap-1.5">
                                {project.tags.includes("Figma") && (
                                    <div className="flex items-center text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                        <img src="/Assets/figma.svg" alt="Figma" className="w-3 h-3 mr-1" />
                                        Design to Code
                                    </div>
                                )}
                                {project.tags.includes("AI") && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                        <Cpu className="w-3 h-3 mr-1" />
                                        AI Project
                                    </div>
                                )}
                                {(project.id === "ai-chat-platform" || project.id === "resume-ai-builder" || project.id === "visa-dream-ai") && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                                        <Cpu className="w-3 h-3 mr-1" />
                                        AI Featured
                                    </div>
                                )}
                                {project.live !== "#" && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full text-white/90 font-semibold border border-green-500/20 relative">
                                        {onRequestProjects.includes(project.id) ? (
                                            <>
                                                <div className="absolute inset-0 bg-orange-500/20 rounded-full animate-pulse"></div>
                                                <div className="relative flex items-center gap-1 px-4 py-0.5">
                                                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-1.5 animate-pulse"></div>
                                                    On Request
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse"></div>
                                                <div className="relative flex items-center gap-1 px-4 py-0.5">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></div>
                                                    Live Project
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative overflow-hidden rounded-xl mb-6 h-72">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Live Demo Badge */}
                        {project.live !== "#" && (
                            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-full text-xs font-medium">
                                {onRequestProjects.includes(project.id) ? (
                                    <>
                                        <ExternalLink className="w-3 h-3 text-red-500" />
                                        <span className="text-red-500">Request Demo</span>
                                    </>
                                ) : (
                                    <>
                                        <ExternalLink className="w-3 h-3" />
                                        Live Demo
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col">
                        <div className="mb-4">
                            <div className="flex items-center gap-3 mb-2">
                                {project.logo && (
                                    <div className="w-12 h-12 rounded-lg overflow-hidden group-hover:border-primary/30 transition-colors flex items-center justify-center shrink-0">
                                        <img src={project.logo} alt="" className="w-full h-full object-contain" />
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold text-white transition-colors">
                                    {project.title}<span className="text-primary">.</span>
                                </h3>
                            </div>
                            {/* <p className="text-muted-foreground text-sm">
                                {project.subtitle}
                            </p> */}
                        </div>

                        <p className="text-white/90 text-[18px] mb-6 flex-1">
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
                                        className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono bg-primary/10 text-white/80 rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
                                    >
                                        {icon}
                                        {tag}
                                    </span>
                                );
                            })}
                        </div>

                        {/* Action Buttons — View Detail + Case Study modal (same pattern as CaseStudyModal footer) */}
                        <div className="flex items-center gap-3">
                            <Button variant="default" size="sm" className="glow group/btn flex-1" asChild>
                                <a href={`/project-detail?id=${project.id}`}>
                                    <span className="hidden sm:inline">View Detail</span>
                                    <span className="sm:hidden">Detail</span>
                                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                                </a>
                            </Button>
                            <Button variant="outline" size="sm" className="glass flex-1" onClick={() => setModalOpen(true)}>
                                <FileText className="w-4 h-4 mr-2" />
                                <span className="hidden sm:inline">Case Study</span>
                                <span className="sm:hidden">Study</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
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
}
