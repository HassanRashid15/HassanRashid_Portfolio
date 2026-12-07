'use client';

import { useState, useEffect, useCallback, lazy, Suspense, type ReactNode } from 'react';
import { LazyOnView } from '@/components/LazyOnView';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import WelcomeScreen from '@/components/WelcomeScreen';
import { NeonCornerCurves } from '@/components/effects/NeonCornerCurves';

const About = lazy(() =>
  import('@/components/About').then((mod) => ({ default: mod.About })),
);
const ServicesAndMetrics = lazy(() =>
  import('@/components/ServicesAndMetrics').then((mod) => ({
    default: mod.ServicesAndMetrics,
  })),
);
const SkillsMarquee = lazy(() =>
  import('@/components/SkillsMarquee').then((mod) => ({ default: mod.SkillsMarquee })),
);
const Footer = lazy(() =>
  import('@/components/Footer').then((mod) => ({ default: mod.Footer })),
);
const Projects = lazy(() =>
  import('@/components/Projects').then((mod) => ({ default: mod.Projects })),
);
const Testimonials = lazy(() =>
  import('@/components/Testimonials').then((mod) => ({ default: mod.Testimonials })),
);
const Contact = lazy(() =>
  import('@/components/Contact').then((mod) => ({ default: mod.Contact })),
);
const TrustedBy = lazy(() =>
  import('@/components/TrustedBy').then((mod) => ({ default: mod.TrustedBy })),
);

function DeferredSection({
  children,
  minHeight = '280px',
  className = 'py-16 md:py-24',
}: {
  children: ReactNode;
  minHeight?: string;
  className?: string;
}) {
  return (
    <LazyOnView fallback={<div className={className} />} minHeight={minHeight}>
      <Suspense fallback={<div className={className} />}>{children}</Suspense>
    </LazyOnView>
  );
}

function scrollToHashTarget() {
  if (typeof window === 'undefined' || !window.location.hash) return;

  const id = window.location.hash.substring(1);

  const attemptScroll = (retries = 0) => {
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        const lenisScroll = (
          window as Window & {
            lenisInstance?: { scrollTo: (target: Element, opts?: object) => void };
          }
        ).lenisInstance;
        if (lenisScroll) {
          lenisScroll.scrollTo(element, { offset: -88, duration: 1.2 });
        } else {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 200);
    } else if (retries < 15) {
      setTimeout(() => attemptScroll(retries + 1), 300);
    }
  };

  setTimeout(() => attemptScroll(), 100);
}

export function HomeContent() {
  // null = undecided (avoids flashing hero before welcome decision)
  const [showWelcomeScreen, setShowWelcomeScreen] = useState<boolean | null>(null);

  const scrollToHash = useCallback(() => {
    scrollToHashTarget();
  }, []);

  useEffect(() => {
    const skipWelcome = shouldSkipWelcomeScreen();

    if (skipWelcome) {
      setShowWelcomeScreen(false);
      document.documentElement.classList.remove('welcome-loading');
      scrollToHash();
    } else {
      setShowWelcomeScreen(true);
    }
  }, [scrollToHash]);

  const handleWelcomeScreenDismiss = useCallback(() => {
    setShowWelcomeScreen(false);
    localStorage.setItem('welcomeScreenShown', 'true');
    window.dispatchEvent(new Event('welcome-dismissed'));

    requestAnimationFrame(() => {
      document.documentElement.classList.remove('welcome-loading');
      scrollToHash();
    });
  }, [scrollToHash]);

  const welcomeActive = showWelcomeScreen === true;

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <main className="bg-transparent relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>

        {welcomeActive && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}

        {/* Always in DOM so PageSpeed / SEO get LCP from Hero (welcome is overlay only) */}
        <PageFeatureWrapper>
          {!welcomeActive && <NeonCornerCurves />}
          <div
            className={`main-content-wrapper relative z-10 ${
              welcomeActive ? 'pointer-events-none welcome-content-hidden' : ''
            }`}
            id="main-content"
            inert={welcomeActive ? true : undefined}
          >
            <Header />
            <Hero />
            <DeferredSection>
              <TrustedBy />
            </DeferredSection>
            <Suspense fallback={<div className="py-16 md:py-24" />}>
              <About />
            </Suspense>
            <DeferredSection>
              <ServicesAndMetrics />
            </DeferredSection>
            <Suspense fallback={<div className="py-16 md:py-24" />}>
              <Projects />
            </Suspense>
            <Suspense fallback={<div className="py-16 md:py-24" />}>
              <SkillsMarquee />
            </Suspense>
            <Suspense fallback={<div className="py-16 md:py-24" />}>
              <Testimonials />
            </Suspense>
            <Suspense fallback={<div className="py-16 md:py-24" />}>
              <Contact />
            </Suspense>
            <Suspense fallback={<div className="h-20" />}>
              <Footer />
            </Suspense>
          </div>
        </PageFeatureWrapper>
      </main>
    </Suspense>
  );
}
