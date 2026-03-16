import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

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
  live?: string;
  github?: string;
  logo?: string;
  resultScreenshots?: string[];
}

export function CaseStudyModal({ open, onOpenChange, id, title, subtitle, caseStudy, live, github, logo, resultScreenshots }: CaseStudyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col border-border border-white/10 p-0 bg-white/5 backdrop-blur-xl">
        <div className="overflow-y-auto p-6 flex-1 modal-content-scroll ">
          <DialogHeader>
            <div className="flex items-center gap-1 text-left">
              {logo && (
                <div className="w-16 h-16 p-2 overflow-hidden flex items-center justify-center">
                  <img src={logo} alt="" className="w-full h-full object-contain" />
                </div>
              )}
              <div>
                <DialogTitle className="text-2xl font-bold text-white">{title}</DialogTitle>
                <p className="text-white/80">{subtitle}</p>
              </div>
            </div>
          </DialogHeader>

          <Tabs defaultValue="overview" className="mt-4">
            <TabsList className="w-full justify-start gap-1 bg-white/10 backdrop-blur-sm p-1 border border-white/20 text-white font-normal">
              <TabsTrigger value="overview" className="data-[state=active]:bg-background">Overview</TabsTrigger>
              <TabsTrigger value="challenge" className="data-[state=active]:bg-background">Challenge</TabsTrigger>
              <TabsTrigger value="solution" className="data-[state=active]:bg-background">Solution</TabsTrigger>
              <TabsTrigger value="process" className="data-[state=active]:bg-background">Process</TabsTrigger>
              <TabsTrigger value="results" className="data-[state=active]:bg-background">Results</TabsTrigger>
              <TabsTrigger value="technical" className="data-[state=active]:bg-background">Technical</TabsTrigger>
              {caseStudy.painPoints && (
                <TabsTrigger value="painPoints" className="data-[state=active]:bg-background">Pain Points</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-6">
              {/* Summary Card */}
              <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-6">
                <div className="grid md:grid-cols-3 gap-6 ">
                  <div className="border border-1 p-3 rounded-xl ">
                    <h4 className="text-primary font-semibold mb-2">Challenge<span className="text-white" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.challenge}</p>
                  </div>
                  <div className="border border-1 p-3 rounded-xl">
                    <h4 className="text-primary font-semibold mb-2">Solution<span className="text-white" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.solution}</p>
                  </div>
                  <div className="border border-1 p-3 rounded-xl ">
                    <h4 className="text-primary font-semibold mb-2">Impact<span className="text-white" >.</span></h4>
                    <p className="text-sm text-white/90">{caseStudy.overview.impact}</p>
                  </div>
                </div>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                <div className="grid grid-cols-2 gap-4 mt-6">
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

        <DialogFooter className="p-6 border-t bg-muted/20">
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            {/* Conditional buttons for AI Dashboard vs other projects */}
            {id === "ai-dashboard" ? (
              <>
                <Button className="flex-1" asChild>
                  <a href="#contact">
                    Request Live Preview
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                {live && live !== "#" && (
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={live} target="_blank" rel="noopener noreferrer">
                      Visit Website
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button className="flex-1" asChild>
                  <a href={`/project-detail?id=${id}`}>
                    View Detail
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                {live && live !== "#" && (
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={live} target="_blank" rel="noopener noreferrer">
                      Visit Website
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                )}
              </>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MetaCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-transparent border border-primary p-4">
      <p className="text-md font-semibold text-white mb-1">{label}</p>
      <p className="font-normal text-white/80">{value}</p>
    </div>
  );
}

function ContentList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 gap-2">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3 p-3 border border-white/10 rounded-lg">
          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-medium">
            {numbered ? index + 1 : "•"}
          </span>
          <span className="text-white/80">{item}</span>
        </div>
      ))}
    </div>
  );
}