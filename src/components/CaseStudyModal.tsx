'use client';

import './CaseStudyModal.css';
import '@/styles/calypso-button.css';
import { useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight } from "lucide-react";
import { useScrollContext } from "@/components/SmoothScrollProvider";

interface CaseStudy {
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
}

interface CaseStudyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle: string;
  caseStudy: CaseStudy;
  id: string;
  logo?: string;
  resultScreenshots?: string[];
}

export function CaseStudyModal({ open, onOpenChange, id, title, subtitle, caseStudy, logo, resultScreenshots }: CaseStudyModalProps) {
  const { lenis } = useScrollContext();

  useEffect(() => {
    if (!open) return undefined;

    const scrollY = lenis ? lenis.scroll : window.scrollY;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    lenis?.stop();

    return () => {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
      if (lenis) {
        lenis.start();
        lenis.scrollTo(scrollY, { immediate: true });
      } else {
        window.scrollTo(0, scrollY);
      }
    };
  }, [open, lenis]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-lenis-prevent
        className="flex max-h-[85vh] w-[calc(100vw-1rem)] max-w-3xl flex-col gap-0 overflow-hidden border-border border-white/10 bg-white/5 p-0 backdrop-blur-xl max-md:max-h-[92dvh] sm:w-full mx-auto"
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <div
          className="modal-content-scroll min-h-0 flex-1 overflow-y-auto overscroll-y-contain py-6 pl-0 pr-4 pt-24 sm:pr-6"
          data-lenis-prevent
          data-lenis-prevent-wheel
          onWheel={(e) => e.stopPropagation()}
        >
          <DialogHeader>
            <div className="flex items-center gap-1 text-left">
              {logo && (
                <div className="w-16 h-16 p-2 overflow-hidden flex items-center justify-center">
                  <img src={logo} alt="" className="w-full h-full object-contain" />
                </div>
              )}
              <div>
                <DialogTitle className="text-xl font-semibold text-white">{title}<span className="text-primary">.</span></DialogTitle>
                <p className="text-white/80 text-md font-medium">{subtitle}<span className="text-primary">.</span></p>
              </div>
            </div>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-0 pl-6">
            <TabsList className="w-full justify-start gap-1 bg-white/5 backdrop-blur-sm p-1 border border-white/10 text-white font-normal">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Overview</TabsTrigger>
              <TabsTrigger value="challenge" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Challenge</TabsTrigger>
              <TabsTrigger value="solution" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Solution</TabsTrigger>
              <TabsTrigger value="process" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Process</TabsTrigger>
              <TabsTrigger value="results" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Results</TabsTrigger>
              <TabsTrigger value="technical" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Technical</TabsTrigger>
              {caseStudy.painPoints && (
                <TabsTrigger value="painPoints" className="data-[state=active]:bg-[var(--text-gradient)] hover:bg-gradient-to-r hover:from-white/15 hover:via-white/10 hover:to-white/15 transition-colors cursor-pointer">Pain Points</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-6">
              {/* Summary Card */}
              <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-6">
                <div className="grid md:grid-cols-3 gap-2 ">
                  <div className="border border-1 p-3 rounded-xl border-primary ">
                    <h4 className="text-white font-semibold mb-2">Challenge<span className="text-primary" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.challenge}</p>
                  </div>
                  <div className="border border-1 p-3 rounded-xl border-primary ">
                    <h4 className="text-white font-semibold mb-2">Solution<span className="text-primary" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.solution}</p>
                  </div>
                  <div className="border border-1 p-3 rounded-xl border-primary ">
                    <h4 className="text-white font-semibold mb-2">Impact<span className="text-primary" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.impact}</p>
                  </div>
                </div>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <MetaCard label="Client" value={caseStudy.overview.client} />
                <MetaCard label="Industry" value={caseStudy.overview.industry} />
                <MetaCard label="Duration" value={caseStudy.overview.duration} />
                <MetaCard label="Team Size" value={caseStudy.overview.teamSize} />
              </div>
            </TabsContent>

            <TabsContent value="challenge" className="mt-6">
              <ContentList items={caseStudy.challenge} />
            </TabsContent>

            <TabsContent value="solution" className="mt-6">
              <ContentList items={caseStudy.solution} />
            </TabsContent>

            <TabsContent value="process" className="mt-6">
              <ContentList items={caseStudy.process} numbered />
            </TabsContent>

            <TabsContent value="results" className="mt-6 space-y-6">
              <ContentList items={caseStudy.results} />
              {resultScreenshots && resultScreenshots.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mt-6">
                  {resultScreenshots.slice(0, 4).map((item, i) => {
                    const srcMatch = (item || "").match(/src="([^"]*)"/);
                    const src = srcMatch ? srcMatch[1] : item;
                    return (
                      <div
                        key={i}
                        className="rounded-lg overflow-hidden border border-border bg-muted/30 aspect-video"
                      >
                        <img src={src} alt="" className="w-full h-full object-cover" />
                      </div>
                    );
                  })}
                </div>
              )}
              
            </TabsContent>

            <TabsContent value="technical" className="mt-6">
              <ContentList items={caseStudy.technical} />
            </TabsContent>

            {caseStudy.painPoints && (
              <TabsContent value="painPoints" className="mt-6">
                <ContentList items={caseStudy.painPoints} />
              </TabsContent>
            )}
          </Tabs>
        </div>

        <DialogFooter className="shrink-0 border-t bg-muted/20 p-4 sm:p-6">
          <a
            href={`/project-detail?id=${id}`}
            className="button--calypso w-full !px-4 !py-3 !rounded-md !font-semibold !text-sm inline-flex items-center justify-center cursor-pointer"
          >
            <span>
              View Detail
              <ArrowRight className="w-4 h-4 arrow-icon" />
            </span>
          </a>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-transparent border border-primary p-4">
      <p className="text-md font-semibold text-white mb-1">{label}<span className="text-primary" >.</span></p>
      <p className="font-normal text-white/80">{value}</p>
    </div>
  );
}

function ContentList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3 p-3 border border-white/10 rounded-lg glass">
          {numbered ? (
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-medium">
              {index + 1}
            </span>
          ) : (
            <span className="relative mt-1.5 flex h-2.5 w-2.5 flex-shrink-0 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            </span>
          )}
          <span className="text-white/80">{item}</span>
        </div>
      ))}
    </div>
  );
}