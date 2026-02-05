 import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
 import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
 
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
 }
 
 interface CaseStudyModalProps {
   open: boolean;
   onOpenChange: (open: boolean) => void;
   title: string;
   subtitle: string;
   caseStudy: CaseStudy;
 }
 
 export function CaseStudyModal({ open, onOpenChange, title, subtitle, caseStudy }: CaseStudyModalProps) {
   return (
     <Dialog open={open} onOpenChange={onOpenChange}>
       <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto bg-background border-border">
         <DialogHeader>
           <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
           <p className="text-muted-foreground">{subtitle}</p>
         </DialogHeader>
         
         <Tabs defaultValue="overview" className="mt-4">
           <TabsList className="w-full justify-start gap-1 bg-muted/50 p-1">
             <TabsTrigger value="overview" className="data-[state=active]:bg-background">Overview</TabsTrigger>
             <TabsTrigger value="challenge" className="data-[state=active]:bg-background">Challenge</TabsTrigger>
             <TabsTrigger value="solution" className="data-[state=active]:bg-background">Solution</TabsTrigger>
             <TabsTrigger value="process" className="data-[state=active]:bg-background">Process</TabsTrigger>
             <TabsTrigger value="results" className="data-[state=active]:bg-background">Results</TabsTrigger>
             <TabsTrigger value="technical" className="data-[state=active]:bg-background">Technical</TabsTrigger>
           </TabsList>
           
           <TabsContent value="overview" className="mt-6 space-y-6">
             {/* Summary Card */}
             <div className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-6">
               <div className="grid md:grid-cols-3 gap-6">
                 <div>
                   <h4 className="text-primary font-semibold mb-2">Challenge</h4>
                   <p className="text-sm text-muted-foreground">{caseStudy.overview.challenge}</p>
                 </div>
                 <div>
                   <h4 className="text-primary font-semibold mb-2">Solution</h4>
                   <p className="text-sm text-muted-foreground">{caseStudy.overview.solution}</p>
                 </div>
                 <div>
                   <h4 className="text-primary font-semibold mb-2">Impact</h4>
                   <p className="text-sm text-muted-foreground">{caseStudy.overview.impact}</p>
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
           
           <TabsContent value="results" className="mt-6">
             <ContentList items={caseStudy.results} />
           </TabsContent>
           
           <TabsContent value="technical" className="mt-6">
             <ContentList items={caseStudy.technical} />
           </TabsContent>
         </Tabs>
       </DialogContent>
     </Dialog>
   );
 }
 
 function MetaCard({ label, value }: { label: string; value: string }) {
   return (
     <div className="rounded-lg bg-muted/50 p-4">
       <p className="text-xs text-muted-foreground mb-1">{label}</p>
       <p className="font-medium text-foreground">{value}</p>
     </div>
   );
 }
 
 function ContentList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
   return (
     <ul className="space-y-3">
       {items.map((item, index) => (
         <li key={index} className="flex gap-3">
           <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center font-medium">
             {numbered ? index + 1 : "•"}
           </span>
           <span className="text-muted-foreground">{item}</span>
         </li>
       ))}
     </ul>
   );
 }