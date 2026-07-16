import { lazy, Suspense, useEffect } from 'react';
import { useVisitorTracking } from '@/hooks/useVisitorTracking';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useParams } from 'wouter';
import { AppShell } from '@/components/AppShell';

const queryClient = new QueryClient();

// Lazy-load heavy pages
const HomeContent = lazy(() =>
  import('@/components/HomeContent').then((m) => ({ default: m.HomeContent })),
);
const SplashCursorLazy = lazy(() =>
  import('@/components/SplashCursorLazy').then((m) => ({ default: m.SplashCursorLazy })),
);
const PageFeatureWrapper = lazy(() =>
  import('@/components/PageFeatureWrapper').then((m) => ({ default: m.PageFeatureWrapper })),
);
const ProjectsContent = lazy(() => import('@/app/projects/ProjectsContent'));
const ProjectDetailContent = lazy(() =>
  import('@/app/project-detail/ProjectDetailContent'),
);
const ProjectDetailClient = lazy(() =>
  import('@/app/project-detail/[id]/ProjectDetailClient').then((m) => ({
    default: m.ProjectDetailClient,
  })),
);
const DemoContent = lazy(() =>
  import('@/app/demo/DemoContent').then((m) => ({ default: m.DemoContent })),
);
const QRCodePage = lazy(() => import('@/app/qr/page'));

const Spinner = () => (
  <div className="min-h-screen bg-[#050505] flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
  </div>
);

function HomePage() {
  return (
    <Suspense fallback={<Spinner />}>
      <HomeContent />
      <SplashCursorLazy />
    </Suspense>
  );
}

function ProjectsPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <PageFeatureWrapper>
        <ProjectsContent />
      </PageFeatureWrapper>
    </Suspense>
  );
}

function ProjectDetailPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <PageFeatureWrapper>
        <ProjectDetailContent />
      </PageFeatureWrapper>
    </Suspense>
  );
}

function ProjectDetailByIdPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <Suspense fallback={<Spinner />}>
      <ProjectDetailClient projectId={id ?? ''} />
    </Suspense>
  );
}

function DemoPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <DemoContent />
    </Suspense>
  );
}

function QRPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <QRCodePage />
    </Suspense>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl mb-8">Page not found</p>
        <a href="/" className="text-primary hover:underline">
          Go home
        </a>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route path="/project-detail/:id" component={ProjectDetailByIdPage} />
      <Route path="/project-detail" component={ProjectDetailPage} />
      <Route path="/demo" component={DemoPage} />
      <Route path="/qr" component={QRPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useVisitorTracking();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <AppShell>
            <Router />
          </AppShell>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
