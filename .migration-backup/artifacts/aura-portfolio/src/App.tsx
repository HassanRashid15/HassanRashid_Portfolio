import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { lazy, Suspense } from "react";
import { BackToTop } from "@/components/BackToTop";
import { CacheClearButton } from "@/components/CacheClearButton";
import SplashCursorWrapper from "@/components/SplashCursorWrapper";

const Chatbot = lazy(() => import("@/components/Chatbot"));

const HomeContent = lazy(() => import("@/components/HomeContent").then(m => ({ default: m.HomeContent })));
const ProjectsPage = lazy(() => import("@/pages/projects"));
const ProjectDetailPage = lazy(() => import("@/pages/project-detail"));
const QRPage = lazy(() => import("@/pages/qr"));
const DemoPage = lazy(() => import("@/pages/demo"));
const NotFound = lazy(() => import("@/pages/not-found"));

const HomePage = () => <HomeContent />;
const ProjectsRoute = () => <ProjectsPage />;
const ProjectDetailRoute = () => <ProjectDetailPage />;
const QRRoute = () => <QRPage />;
const DemoRoute = () => <DemoPage />;
const NotFoundRoute = () => <NotFound />;

const queryClient = new QueryClient();

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-pulse text-2xl font-bold text-gradient mb-4">
          Hassan Rashid
        </div>
        <div className="animate-pulse text-gray-500">
          Loading...
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/projects" component={ProjectsRoute} />
        <Route path="/project-detail" component={ProjectDetailRoute} />
        <Route path="/qr" component={QRRoute} />
        <Route path="/demo" component={DemoRoute} />
        <Route component={NotFoundRoute} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <SplashCursorWrapper />
            <div className="relative z-10">
              <Router />
              <BackToTop />
              <CacheClearButton />
            </div>
            <Suspense fallback={null}>
              <Chatbot />
            </Suspense>
          </WouterRouter>
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
