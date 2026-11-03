'use client';

import '../project-detail.css';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Lazy load heavy components
import { CaseStudyModal } from '@/components/CaseStudyModal';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { RequestPreviewModal } from '../components/RequestPreviewModal';

// Lazy load split components
import { ProjectHeader } from '../components/ProjectHeader';
import { ProjectHero } from '../components/ProjectHero';
import { ProjectMetadata } from '../components/ProjectMetadata';

import { ArrowRight, X, Quote } from 'lucide-react';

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
    painPoints?: string[];
  };
  link: string;
  client: string;
  year: string;
  role: string;
  category: 'live-projects' | 'figma-converters';
  clientType: 'individual' | 'organization';
  about: string[];
  clientInfo: string[];
  challenges: string[];
  painPoints?: string[];
  results: string[];
  businessImpact: string[];
  logo: string | null;
  resultScreenshots: string[];
}

interface ProjectDetailClientProps {
  project: Project;
  moreProjects: Project[];
}

function ProjectCardSimple({ project }: { project: Project }) {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <>
            <div
                onClick={() => setModalOpen(true)}
                className="relative h-[400px] rounded-2xl overflow-hidden group cursor-pointer"
            >
                <img src={project.image} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Default content - shown on hover out */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-0 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                    {project.logo && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden p-1.5 relative">
                            <img src={project.logo} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-contain" />
                        </div>
                    )}
                    <div className="text-lg font-bold text-white uppercase tracking-tight">{project.title}<span className="text-primary" >.</span></div>
                </div>

                {/* Hover content - slides up */}
                <div className="absolute inset-0 bg-primary/80 flex flex-col justify-between p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            {project.logo && (
                                <div className="w-12 h-12 rounded-xl overflow-hidden p-2 bg-white/90 relative">
                                    <img src={project.logo} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-contain" />
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-white">{project.title}.</h3>
                        </div>
                        <p className="text-white/80 text-sm line-clamp-4 leading-relaxed mb-6">{project.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1.5">
                            {project.tags?.slice(0, 3).map((tag: string) => (
                                <span key={tag} className="px-2 py-0.5 bg-white/10 text-white text-[9px] uppercase tracking-wider font-bold rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="text-white/60 group-hover:text-white transition-colors">
                            <ArrowRight size={20} />
                        </div>
                    </div>
                </div>
            </div>

            <CaseStudyModal
                open={modalOpen}
                onOpenChange={setModalOpen}
                id={project.id}
                title={project.title}
                subtitle={project.subtitle}
                caseStudy={project.caseStudy}
                logo={project.logo || undefined}
                resultScreenshots={project.resultScreenshots}
            />
        </>
    );
}

export function ProjectDetailClient({ projectId }: { projectId: string }) {
    const [project, setProject] = React.useState<Project | null>(null);
    const [moreProjects, setMoreProjects] = React.useState<Project[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        if (!projectId) return;
        import(`@/data/projects/${projectId}.json`)
            .then((mod) => {
                setProject(mod.default);
                return import('@/data/projects.json');
            })
            .then((allMod) => {
                const all = allMod.default as Project[];
                setMoreProjects(all.filter((p) => p.id !== projectId).sort(() => Math.random() - 0.5).slice(0, 3));
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [projectId]);

    if (loading) return <div className="min-h-screen bg-black" />;
    if (!project) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Project not found.</div>;

    return <ProjectDetailClientInner project={project} moreProjects={moreProjects} />;
}

function ProjectDetailClientInner({ project, moreProjects }: ProjectDetailClientProps) {
    const [requestModalOpen, setRequestModalOpen] = useState(false);
    const [previewImage, setPreviewImage] = useState<{ src: string, alt: string } | null>(null);

    useEffect(() => {
        document.documentElement.classList.add("page-scrollbar-hidden");
        return () => document.documentElement.classList.remove("page-scrollbar-hidden");
    }, []);

    // Configuration for projects that need "On Request" handling
    const onRequestProjects = ['secure-access-hub', 'la-maison-restaurant', 'ai-chat-platform'];

    const openImagePreview = (src: string, alt: string) => {
        setPreviewImage({ src, alt });
    };

    return (
        <div className="min-h-screen bg-transparent text-foreground selection:bg-primary/30">
            <Header />

            <main className="pt-24 pb-20 ">
                <div className=" mx-auto px-6 max-w-7xl mt-16">
                    <ProjectHeader 
                        project={project}
                        onRequestProjects={onRequestProjects}
                        onRequestClick={() => setRequestModalOpen(true)}
                    />

                    <ProjectHero project={project} onRequestProjects={onRequestProjects} />

                    {/* Content Section - 2 columns for metadata and about */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 max-w-7xl mx-auto">
                        <ProjectMetadata project={project} />

                        {/* Right Column Content */}
                        <div className="lg:col-span-9 space-y-20">
                            {/* About */}
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white">About<span className='text-primary' >.</span></h2>
                                <div className="space-y-1 text-white/90 leading-relaxed text-lg">
                                    {project.about?.map((para: string, i: number) => (
                                        <p key={i}>{para}</p>
                                    ))}
                                </div>
                            </section>

                            {/* Our Organization / Client Detail */}
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white">Our {project.clientType === 'individual' ? 'Client' : 'Organization'}<span className="text-primary" >.</span></h2>
                                <div className="space-y-1 text-white/90 leading-relaxed">
                                    {project.clientInfo?.map((para: string, i: number) => (
                                        <p key={i}>{para}</p>
                                    ))}
                                </div>
                            </section>

                            {/* Challenges */}
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white">Challenges<span className='text-primary' >.</span></h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-white/90 leading-relaxed">
                                    {project.challenges?.map((item: string, i: number) => (
                                        <div key={i} className="flex items-start gap-3 p-3 border border-white/10 rounded-lg glass">
                                            <span className="relative mt-1.5 flex h-2.5 w-2.5 flex-shrink-0 items-center justify-center">
                                                <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse" />
                                                <span className="relative h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                            </span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Results */}
                            <section>
                                <h2 className="text-2xl font-bold mb-6 text-white">Results<span className='text-primary' >.</span></h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-white/90 leading-relaxed">
                                    {project.results?.map((item: string, i: number) => (
                                        <div key={i} className="flex items-start gap-3 p-3 border border-white/10 rounded-lg glass">
                                            <span className="relative mt-1.5 flex h-2.5 w-2.5 flex-shrink-0 items-center justify-center">
                                                <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse" />
                                                <span className="relative h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                                            </span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                        </div>
                    </div>

                    {/* Bottom Results Gallery */}
                    <section className="mb-32 results-gallery-section">
                        <h2 className="text-2xl font-bold mb-12 text-center text-white/90">Results<span className="text-primary">.</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl mx-auto">
                            {project.resultScreenshots?.slice(0, 4).map((item: string, i: number) => {
                                return (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => openImagePreview(item, `Gallery ${i + 1}`)}
                                        className="rounded-lg overflow-hidden group h-full result-screenshot-card"
                                        aria-label={`View gallery image ${i + 1}`}
                                    >
                                        <div className="rounded-lg overflow-hidden h-full relative aspect-video transition-transform duration-300 group-hover:-translate-y-1">
                                            <img src={item} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-cover" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Testimonial Section */}
                    <section className="mb-40 py-0">
                        <div className="max-w-3xl mx-auto text-center px-6">
                            <Quote className="text-primary mx-auto mb-8 opacity-20" size={48} />
                            <p className="text-xl md:text-2xl italic text-white/90 leading-relaxed mb-10">
                                "The project execution was flawless. Hassan understood our requirements perfectly
                                and delivered a high-quality solution that far exceeded our expectations.
                                A true professional who cares about detail."
                            </p>
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full overflow-hidden mb-4 border border-primary/30 relative">
                                    <img src={"https://ui-avatars.com/api/?name=John+Doe&background=random&format=png"} alt="John Doe" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-cover" />
                                </div>
                                <h4 className="font-bold text-white">John Doe</h4>
                                <p className="text-xs text-primary uppercase tracking-widest font-bold">CEO at {project.client}</p>
                            </div>
                        </div>
                    </section>

                    {/* More Projects Section */}
                    <div className="max-w-7xl mx-auto more-projects-section">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-bold text-white">
                                More Projects<span className="text-primary">.</span>
                            </h2>
                            <Link href="/projects" className="text-xs font-bold capitilize text-white hover:text-white transition-all flex items-center gap-2 link link--metis">
                                See All <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            {moreProjects.map((p, i) => (
                                <div key={p.id} className="more-projects-card">
                                    <ProjectCardSimple project={p} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Image Preview Modal */}
            {previewImage && (
                <div
                    className="fixed inset-0 z-[20000] bg-black/50 backdrop-blur-md flex items-center justify-center p-6 md:p-12 cursor-zoom-out"
                    onClick={() => setPreviewImage(null)}
                >
                    <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                        <X size={32} />
                    </button>
                    <img
                        src={previewImage.src}
                        alt={previewImage.alt}
                        className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                    />
                </div>
            )}

            <RequestPreviewModal
                project={project}
                open={requestModalOpen}
                onOpenChange={setRequestModalOpen}
            />
        </div>
    );
}

export default ProjectDetailClient;
