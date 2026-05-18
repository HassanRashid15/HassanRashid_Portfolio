"use client";

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';

// Lazy load heavy components
const CaseStudyModal = dynamic(() => import("@/components/CaseStudyModal").then(mod => ({ default: mod.CaseStudyModal })), {
  loading: () => <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>,
  ssr: false
});

// Lazy load split components
const ProjectHeader = dynamic(() => import("./components/ProjectHeader").then(mod => ({ default: mod.ProjectHeader })), { ssr: false });
const ProjectHero = dynamic(() => import("./components/ProjectHero").then(mod => ({ default: mod.ProjectHero })), { ssr: false });
const ProjectMetadata = dynamic(() => import("./components/ProjectMetadata").then(mod => ({ default: mod.ProjectMetadata })), { ssr: false });

import Link from 'next/link';
import Image from 'next/image';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Quote } from 'lucide-react';
import gsap from 'gsap';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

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


function ProjectCardSimple({ project }: { project: Project }) {
    const [modalOpen, setModalOpen] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const defaultRef = useRef<HTMLDivElement>(null);

    const onMouseEnter = () => {
        if (!cardRef.current || !contentRef.current || !defaultRef.current) return;
        gsap.timeline()
            .to(defaultRef.current, { opacity: 0, y: -20, duration: 0.3, ease: "power2.in" })
            .to(contentRef.current, { y: "0%", opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.2");
    };

    const onMouseLeave = () => {
        if (!cardRef.current || !contentRef.current || !defaultRef.current) return;
        gsap.timeline()
            .to(contentRef.current, { y: "100%", opacity: 0, duration: 0.3, ease: "power2.in" })
            .to(defaultRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.1");
    };

    return (
        <>
            <div
                ref={cardRef} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
                onClick={() => setModalOpen(true)}
                className="relative h-[400px] rounded-2xl overflow-hidden group cursor-pointer"
            >
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div ref={defaultRef} className="absolute bottom-6 left-6 right-6 flex items-center gap-0">
                    {project.logo && (
                        <div className="w-12 h-12 rounded-lg overflow-hidden p-1.5 relative">
                            <Image src={project.logo} alt="" fill className="object-contain" sizes="48px" />
                        </div>
                    )}
                    <div className="text-lg font-bold text-white uppercase tracking-tight">{project.title}<span className="text-primary" >.</span></div>
                </div>

                <div ref={contentRef} className="absolute inset-0 bg-primary/80 flex flex-col justify-between p-8 translate-y-full">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            {project.logo && (
                                <div className="w-12 h-12 rounded-xl overflow-hidden p-2 bg-white/90 relative">
                                    <Image src={project.logo} alt="" fill className="object-contain" sizes="48px" />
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

export default function ProjectDetailContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [project, setProject] = useState<Project | null>(null);
    const [moreProjects, setMoreProjects] = useState<Project[]>([]);
    const [projectData, setProjectData] = useState<Record<string, Project>>({});
    const [requestModalOpen, setRequestModalOpen] = useState(false);
    const [requestName, setRequestName] = useState("");
    const [requestEmail, setRequestEmail] = useState("");
    const [requestPhone, setRequestPhone] = useState("");
    const [requestMessage, setRequestMessage] = useState("");
    const [requestSubmitting, setRequestSubmitting] = useState(false);
    const [requestSubmitted, setRequestSubmitted] = useState(false);
    const [formErrors, setFormErrors] = useState<{name?: string, email?: string}>({});
    const validateForm = () => {
        const errors: {name?: string, email?: string} = {};
        
        if (!requestName.trim()) {
            errors.name = "Name is required";
        }
        
        if (!requestEmail.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestEmail)) {
            errors.email = "Please enter a valid email";
        }
        
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.MouseEvent) => {
        e.preventDefault();
        
        if (!validateForm() || !project) {
            return;
        }
        
        if (requestSubmitting) return;
        setRequestSubmitting(true);
        setRequestSubmitted(false);
        try {
            await fetch("/api/request-preview", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    projectId: project.id,
                    projectTitle: project.title,
                    name: requestName,
                    email: requestEmail,
                    phone: requestPhone,
                    message: requestMessage,
                }),
            });
            setRequestSubmitted(true);
            setRequestName("");
            setRequestEmail("");
            setRequestPhone("");
            setRequestMessage("");
            setFormErrors({});
        } catch (error) {
            console.error("Failed to submit preview request", error);
        } finally {
            setRequestSubmitting(false);
        }
    };
    const [previewImage, setPreviewImage] = useState<{ src: string, alt: string } | null>(null);
    const projectId = searchParams.get('id');
    const moreProjectsRef = useRef<HTMLDivElement>(null);

    // Configuration for projects that need "On Request" handling
    const onRequestProjects = ['secure-access-hub', 'la-maison-restaurant', 'ai-chat-platform'];

    useEffect(() => {
        if (!projectId) {
            router.push('/projects');
            return;
        }

        // Load only the specific project data needed
        import(`@/data/projects/${projectId}.json`)
            .then((module) => {
                const currentProject = module.default;
                setProject(currentProject);

                // Update page title
                document.title = `${currentProject.title} — Hassan Rashid`;

                // Load a few other projects for "more projects" section
                import('@/data/projects.json')
                    .then((allProjectsModule) => {
                        const allProjects = allProjectsModule.default;
                        const otherProjects = allProjects.filter((p: any) => p.id !== projectId);
                        const selectedIds = otherProjects.sort(() => Math.random() - 0.5).slice(0, 3);
                        setMoreProjects(selectedIds.map((p: any) => ({ ...p, id: p.id })));
                    })
                    .catch(() => {
                        // Fallback if projects.json fails to load
                        setMoreProjects([]);
                    });

                window.scrollTo(0, 0);
            })
            .catch(() => {
                // Fallback to loading all projects if individual file doesn't exist
                import('@/lib/project-data').then((module) => {
                    const data = module.default;
                    
                    if (!data[projectId]) {
                        router.push('/projects');
                        return;
                    }

                    const currentProject = data[projectId];
                    setProject(currentProject);
                    document.title = `${currentProject.title} — Hassan Rashid`;

                    const otherIds = Object.keys(data).filter(id => id !== projectId);
                    const selectedIds = otherIds.sort(() => Math.random() - 0.5).slice(0, 3);
                    setMoreProjects(selectedIds.map(id => ({ ...data[id], id })));

                    window.scrollTo(0, 0);
                });
            });
    }, [projectId, router]);

    const openImagePreview = (src: string, alt: string) => {
        setPreviewImage({ src, alt });
    };

    if (!project) return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
    );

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

                    <ProjectHero project={project} />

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
                                            <span className="text-primary mt-1 flex-shrink-0">•</span>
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
                                            <span className="text-primary mt-1 flex-shrink-0">•</span>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                                                    </div>
                    </div>

                    {/* Bottom Results Gallery */}
                    <section className="mb-32">
                        <h2 className="text-2xl font-bold mb-12 text-center text-white/90">Results<span className="text-primary">.</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl mx-auto">
                            {project.resultScreenshots?.slice(0, 4).map((item: string, i: number) => {
                                return (
                                    <motion.div
                                        key={i}
                                        whileHover={{ y: -5 }}
                                        className="rounded-lg p-0 cursor-pointer"
                                        onClick={() => openImagePreview(item, `Gallery ${i + 1}`)}
                                    >
                                        <div className="rounded-lg overflow-hidden h-full relative aspect-video">
                                            <Image src={item} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Testimonial Section - As seen in image */}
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
                                    <Image src="https://ui-avatars.com/api/?name=John+Doe&background=random&format=png" alt="John Doe" fill className="object-cover" sizes="48px" />
                                </div>
                                <h4 className="font-bold text-white">John Doe</h4>
                                <p className="text-xs text-primary uppercase tracking-widest font-bold">CEO at {project.client}</p>
                            </div>
                        </div>
                    </section>

                    {/* More Projects Section */}
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-bold text-white">
                                More Projects<span className="text-primary">.</span>
                            </h2>
                            <Link href="/projects" className="text-xs font-bold capitilize text-white hover:text-white transition-all flex items-center gap-2 link link--metis">
                                See All <ArrowRight size={14} />
                            </Link>
                        </div>
                        <div
                            ref={moreProjectsRef}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            {moreProjects.map((p, i) => (
                                <ProjectCardSimple key={p.id} project={p} />
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Image Preview Modal */}
            <AnimatePresence>
                {previewImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[20000] bg-black/50 backdrop-blur-md flex items-center justify-center p-6 md:p-12 cursor-zoom-out"
                        onClick={() => setPreviewImage(null)}
                    >
                        <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                            <X size={32} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            src={previewImage.src}
                            alt={previewImage.alt}
                            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Request Live Preview modal (for AI Dashboard) */}
            {project && (
                <Dialog open={requestModalOpen} onOpenChange={setRequestModalOpen} modal>
                    <DialogContent 
                        className="max-w-lg w-full glass py-6 h-5/6 flex flex-col border-white/80 bg-transparent rounded-none"
                        onPointerDownOutside={(e) => e.preventDefault()}
                    >
                        <DialogHeader className="flex-shrink-0 left-0">
                            <DialogTitle className="text-xl md:text-xl p-3 font-bold text-white">
                                <span>Request Live Preview</span>
                            </DialogTitle>
                        </DialogHeader>

                        <div className="flex-grow overflow-y-auto scrollbar-hide space-y-5" style={{ paddingTop: '3rem', paddingBottom: '1rem' }}>
<span className="text-xs md:text-lg font-semibold text-white">
                                    {project.title}
                                </span>
                                {project.logo && (
                                    <div className="flex justify-center mb-4">
                                        <Image
                                            src={project.logo}
                                            alt={`${project.title} logo`}
                                            width={96}
                                            height={96}
                                            className="h-24 w-auto object-contain"
                                        />
                                    </div>
                                )}
                            <div className="rounded-xl overflow-hidden border border-border/60 bg-muted/20 aspect-video flex items-center justify-center relative">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 60vw"
                                />
                            </div>

                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-1">
                                    <div>
                                        <Label htmlFor="preview-name" className="text-white/80 text-sm">
                                            Name
                                        </Label>
                                        <Input
                                            id="preview-name"
                                            required
                                            placeholder="Your full name"
                                            value={requestName}
                                            onChange={(e) => {
                                                setRequestName(e.target.value);
                                                if (formErrors.name) {
                                                    setFormErrors({...formErrors, name: undefined});
                                                }
                                            }}
                                            className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                                        />
                                        {formErrors.name && (
                                            <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <Label htmlFor="preview-email" className="text-white/80 text-sm">
                                            Email
                                        </Label>
                                        <Input
                                            id="preview-email"
                                            type="email"
                                            required
                                            placeholder="you@example.com"
                                            value={requestEmail}
                                            onChange={(e) => {
                                                setRequestEmail(e.target.value);
                                                if (formErrors.email) {
                                                    setFormErrors({...formErrors, email: undefined});
                                                }
                                            }}
                                            className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none "
                                        />
                                        {formErrors.email && (
                                            <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
                                    <div>
                                        <Label htmlFor="preview-phone" className="text-white/80 text-sm">
                                            Phone (optional)
                                        </Label>
                                        <Input
                                            id="preview-phone"
                                            placeholder="With country code"
                                            value={requestPhone}
                                            onChange={(e) => setRequestPhone(e.target.value)}
                                            className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <Label htmlFor="preview-company" className="text-white/80 text-sm">
                                            Organization (optional)
                                        </Label>
                                        <Input
                                            id="preview-company"
                                            placeholder="Company or team name"
                                            className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="p-2" >
                                    <Label htmlFor="preview-message" className="text-white/80 text-sm p-2">
                                        Project context (optional)
                                    </Label>
                                    <Textarea
                                        id="preview-message"
                                        rows={3}
                                        placeholder="Share how you plan to use the dashboard or any specific scenarios you'd like to see."
                                        value={requestMessage}
                                        onChange={(e) => setRequestMessage(e.target.value)}
                                        className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                                    />
                                </div>

                                {requestSubmitted && (
                                    <p className="text-xs text-emerald-400">
                                        Request sent. I&apos;ll get back to you with a private preview link.
                                    </p>
                                )}
                            </form>
                        </div>
                        
                        <DialogFooter className="flex-shrink-0 mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                            <p className="text-xs text-white/50 sm:text-left text-center">
                                Your details are used only to respond to this request.
                            </p>
                            <Button
                                type="button"
                                className="min-w-[160px]"
                                disabled={requestSubmitting}
                                onClick={handleSubmit}
                            >
                                {requestSubmitting ? "Sending..." : "Send Request"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
