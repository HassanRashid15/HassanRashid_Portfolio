'use client';

import '@/styles/calypso-button.css';
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect, type ReactNode } from "react";
import { ArrowRight, FileText, ExternalLink, Globe, Cpu, ChevronLeft, ChevronRight, LayoutGrid, Smartphone, Send, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import RubberSegment from "@/components/RubberSegment";
import projectsData from "@/data/projects.json";
import { getProjectForModal } from "@/lib/project-data";
import { FaFigma, FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaGitAlt, FaSass } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiGraphql, SiJest, SiCypress } from "react-icons/si";
import { ScrollRevealBlock } from "@/components/effects/ScrollReveal";
import DriftWall from "@/components/effects/DriftWall";

type ProjectType = 'all' | 'live' | 'figma' | 'ai' | 'mobile' | 'request' | 'logos';

const filterIconClass = "w-3.5 h-3.5 shrink-0";

const PROJECT_FILTERS: { value: ProjectType; label: string; icon: ReactNode }[] = [
    { value: 'all', label: 'All Projects', icon: <LayoutGrid className={filterIconClass} aria-hidden /> },
    { value: 'live', label: 'Live Projects', icon: <Globe className={filterIconClass} aria-hidden /> },
    { value: 'figma', label: 'Figma Projects', icon: <FaFigma className={filterIconClass} aria-hidden /> },
    { value: 'ai', label: 'AI Projects', icon: <Cpu className={filterIconClass} aria-hidden /> },
    { value: 'mobile', label: 'Mobile Projects', icon: <Smartphone className={filterIconClass} aria-hidden /> },
    { value: 'request', label: 'Request Projects', icon: <Send className={filterIconClass} aria-hidden /> },
    { value: 'logos', label: 'Logos Projects', icon: <Palette className={filterIconClass} aria-hidden /> },
];

interface Project {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    tags: string[];
    image: string;
    live: string;
    github: string;
    logo: string | null;
    resultScreenshots: string[];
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
}

interface ProjectCardProps {
    project: Project;
    index: number;
    currentPage: number;
    projectsPerPage: number;
    onRequestProjects: string[];
}

function ProjectCard({ project, index, currentPage, projectsPerPage, onRequestProjects }: ProjectCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [modalOpen, setModalOpen] = useState(false);
    const modalProject = getProjectForModal(project.id) ?? project;

    return (
        <>
            <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.05 }} className="group h-full">
                <div className="glass-card p-5 h-full flex flex-col hover:shadow-2xl transition-all duration-300 border border-border/50 hover:border-primary/30 min-h-[600px]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-primary font-mono text-sm">Project {String((currentPage - 1) * projectsPerPage + index + 1).padStart(2, "0")}</span>
                            <div className="flex items-center gap-1.5">
                                {project.tags.includes("Figma") && (
                                    <div className="flex items-center text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                        <img src="/Assets/figma.svg" alt="Figma" className="w-3 h-3 mr-1" />Design to Code
                                    </div>
                                )}
                                {(project.tags.includes("AI") || project.tags.includes("Machine Learning")) && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20"><Cpu className="w-3 h-3 mr-1" />AI Featured</div>
                                )}
                                {project.live !== "#" && !onRequestProjects.includes(project.id) && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full text-white/90 font-semibold border border-green-500/20 relative">
                                        <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse"></div>
                                        <div className="relative flex items-center gap-1 px-4 py-0.5"><div className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></div>Live Project</div>
                                    </div>
                                )}
                                {onRequestProjects.includes(project.id) && (
                                    <div className="flex items-center text-xs px-2 py-1 rounded-full text-white/90 font-semibold border border-orange-500/20 relative">
                                        <div className="absolute inset-0 bg-orange-500/20 rounded-full animate-pulse"></div>
                                        <div className="relative flex items-center gap-1 px-4 py-0.5"><div className="w-2 h-2 bg-orange-500 rounded-full mr-1.5 animate-pulse"></div>Request Only</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl mb-6 h-72">
                        <img src={project.image} alt={project.title} className="w-full h-full transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col">
                        <div className="mb-1">
                            <div className="flex items-center gap-3 mb-2">
                                {project.logo && <div className="w-12 h-12 rounded-lg overflow-hidden group-hover:border-primary/30 transition-colors flex items-center justify-center shrink-0"><img src={project.logo} alt="" className="w-full h-full object-contain" /></div>}
                                <h3 className="text-2xl font-bold text-white transition-colors">{project.title}<span className="text-primary">.</span></h3>
                            </div>
                        </div>
                        <ScrollRevealBlock delay={0.3}>
                        <p className="text-white/90 text-[18px] flex-1 py-6">{project.description}</p>
                        </ScrollRevealBlock>
                        <div className="flex flex-wrap gap-2 mt-auto mb-7">{project.tags.map(tag => (
                            <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-mono bg-primary/10 text-white/80 rounded-full border border-primary/20 hover:bg-primary/20 transition-colors">{tag}</span>
                        ))}</div>
                        <div className="flex items-center gap-3 mt-auto">
                            <Button variant="default" size="sm" className="glow group/btn flex-1 button--calypso" asChild>
                                <a href={`/project-detail?id=${project.id}`}>
                                    <span>
                                        View Detail
                                        <ArrowRight className="w-4 h-4 arrow-icon" />
                                    </span>
                                </a>
                            </Button>
                            <Button variant="outline" size="sm" className="glass flex-1 cursor-pointer" onClick={() => setModalOpen(true)}><FileText className="w-4 h-4 mr-2" />Case Study</Button>
                        </div>
                    </div>
                </div>
            </motion.div>
            <CaseStudyModal open={modalOpen} onOpenChange={setModalOpen} id={modalProject.id} title={modalProject.title} subtitle={modalProject.subtitle} caseStudy={modalProject.caseStudy} logo={modalProject.logo ?? undefined} resultScreenshots={modalProject.resultScreenshots} />
        </>
    );
}

function useDriftWallColumns() {
    const [columns, setColumns] = useState(4);

    useEffect(() => {
        const mqTablet = window.matchMedia('(min-width: 768px)');
        const mqDesktop = window.matchMedia('(min-width: 1024px)');

        const sync = () => {
            if (mqDesktop.matches) setColumns(4);
            else if (mqTablet.matches) setColumns(2);
            else setColumns(1);
        };

        sync();
        mqTablet.addEventListener('change', sync);
        mqDesktop.addEventListener('change', sync);
        return () => {
            mqTablet.removeEventListener('change', sync);
            mqDesktop.removeEventListener('change', sync);
        };
    }, []);

    return columns;
}

export default function ProjectsContent() {
    const ref = useRef(null);
    const [activeTab, setActiveTab] = useState<ProjectType>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [isMounted, setIsMounted] = useState(false);
    const driftColumns = useDriftWallColumns();
    const projectsPerPage = 4;
    const onRequestProjects = ['secure-access-hub', 'la-maison-restaurant', 'ai-chat-platform'];

    useEffect(() => { setIsMounted(true); }, []);

    const filteredProjects = (projectsData as unknown as Project[]).filter(project => {
        switch (activeTab) {
            case 'live': return project.live !== "#" && !onRequestProjects.includes(project.id);
            case 'figma': return project.tags.includes("Figma") || project.tags.includes("Design");
            case 'ai': return project.tags.includes("AI") || project.tags.includes("Machine Learning");
            case 'mobile': return project.tags.includes("Mobile Development") || project.tags.includes("React Native") || project.tags.includes("Expo");
            case 'request': return onRequestProjects.includes(project.id);
            case 'logos': return project.logo !== null && project.logo !== undefined;
            default: return true;
        }
    });

    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
    const startIndex = (currentPage - 1) * projectsPerPage;
    const currentProjects = filteredProjects.slice(startIndex, startIndex + projectsPerPage);

    useEffect(() => { setCurrentPage(1); }, [activeTab]);

    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-transparent text-foreground">
            <Header />
            <section className="py-32 relative !pb-0">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="mb-16">
                            <div className="text-center">
                                <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white">My <span className="text-primary">Projects</span>.</h1>
                                <p className="text-white max-w-7xl mx-auto text-lg mb-12">A comprehensive collection of my work, from concept to deployment.</p>
                            </div>
                            <div className="mb-3 w-full overflow-x-auto scrollbar-hide flex justify-start">
                                <RubberSegment
                                    items={PROJECT_FILTERS}
                                    value={activeTab}
                                    onChange={(value) => setActiveTab(value as ProjectType)}
                                    variant="chips"
                                    chipColor="#0d0d0d"
                                    thumbColor="#12b76a"
                                    textColor="rgba(255, 255, 255, 0.6)"
                                    activeTextColor="#ffffff"
                                    size="md"
                                    gap={8}
                                    radius={18}
                                    stretch={100}
                                    squash={3}
                                    draggable
                                    equalSlots={false}
                                    aria-label="Project filters"
                                    className="w-max min-w-0"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            <section className="pb-0">
                <div className="max-w-7xl mx-auto px-4">
                    {activeTab === 'logos' ? (
                        <div
                            className="relative w-full overflow-hidden bg-transparent"
                            style={{ height: 'clamp(480px, 70vh, 760px)' }}
                        >
                            <DriftWall
                                key={driftColumns}
                                items={filteredProjects
                                    .filter((p) => Boolean(p.logo))
                                    .map((p) => ({
                                        image: p.logo as string,
                                        title: p.title,
                                        href: `/project-detail?id=${p.id}`,
                                    }))}
                                columns={driftColumns}
                                fitToContainer
                                gap={driftColumns === 1 ? 16 : 18}
                                radius={16}
                                tilt={driftColumns === 1 ? 6 : driftColumns === 2 ? 10 : 12}
                                turn={driftColumns === 1 ? -4 : driftColumns === 2 ? -8 : -10}
                                depth={driftColumns === 1 ? 40 : 80}
                                speed={38}
                                variance={0.35}
                                parallax={0.45}
                                lift={48}
                                fade={0.35}
                                dim={0.62}
                                overlayColor="#050505"
                                imageBlendMode="normal"
                                className="h-full w-full"
                            />
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {currentProjects.map((project, index) => (
                                    <ProjectCard key={project.id} project={project} index={index} currentPage={currentPage} projectsPerPage={projectsPerPage} onRequestProjects={onRequestProjects} />
                                ))}
                            </div>
                            {totalPages > 1 && (
                                <div className="flex justify-end items-center gap-2 sm:gap-2 mt-10">
                                    {currentPage > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium text-white bg-white/5 border border-primary/40 transition-all duration-200 hover:border-primary hover:shadow-[0_0_16px_hsl(var(--primary)/0.35)] cursor-pointer"
                                        >
                                            <ChevronLeft className="w-4 h-4" aria-hidden />
                                        </button>
                                    )}
                                    <span className="text-sm sm:text-base text-white whitespace-nowrap">
                                        {/* Page  */}
                                        <span className="text-primary font-bold text-base sm:text-lg">{currentPage}</span>{" "}
                                        <span className="text-xs sm:text-sm text-white/70">of {totalPages}</span>
                                    </span>
                                    {currentPage < totalPages && (
                                        <button
                                            type="button"
                                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                            className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium text-white bg-white/5 border border-primary/40 transition-all duration-200 hover:border-primary hover:shadow-[0_0_16px_hsl(var(--primary)/0.35)] cursor-pointer"
                                        >
                                            <ChevronRight className="w-4 h-4" aria-hidden />
                                        </button>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
            <Footer />
        </div>
    );
}
