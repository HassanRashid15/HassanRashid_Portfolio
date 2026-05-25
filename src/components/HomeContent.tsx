"use client";

import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { LazyOnView } from '@/components/LazyOnView';
import { isAuditBot, shouldSkipWelcomeScreen } from '@/lib/audit-detection';

import { PageFeatureWrapper } from '@/components/PageFeatureWrapper';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
const About = lazy(() => import("@/components/About").then(mod => ({ default: mod.About })));
const ServicesAndMetrics = lazy(() => import("@/components/ServicesAndMetrics").then(mod => ({ default: mod.ServicesAndMetrics })));
const SkillsMarquee = lazy(() => import("@/components/SkillsMarquee").then(mod => ({ default: mod.SkillsMarquee })));
const Footer = lazy(() => import("@/components/Footer").then(mod => ({ default: mod.Footer })));
const WelcomeScreen = lazy(() => import("@/components/welcomscreen"));
const ConstructionOverlay = lazy(() => import("@/components/ConstructionOverlay"));
const Projects = lazy(() => import("@/components/Projects").then(mod => ({ default: mod.Projects })));
const Testimonials = lazy(() => import("@/components/Testimonials").then(mod => ({ default: mod.Testimonials })));
const Contact = lazy(() => import("@/components/Contact").then(mod => ({ default: mod.Contact })));

export function HomeContent() {
  // Default true so SSR/audits ship real HTML (Hero, LCP image) — required for PageSpeed
  const [welcomeScreenDismissed, setWelcomeScreenDismissed] = useState(true);
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  const [showConstructionOverlay, setShowConstructionOverlay] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const scrollToHash = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.substring(1);

      const attemptScroll = (retries = 0) => {
        const element = document.getElementById(id);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }, 200);
        } else if (retries < 15) {
          setTimeout(() => attemptScroll(retries + 1), 300);
        }
      };

      setTimeout(() => attemptScroll(), 100);
    }
  }, []);

  useEffect(() => {
    setHydrated(true);

    const skipWelcome = shouldSkipWelcomeScreen();
    const constructionSeen = localStorage.getItem('constructionOverlaySeen') === 'true';

    if (skipWelcome) {
      setWelcomeScreenDismissed(true);
      setShowWelcomeScreen(false);
      document.documentElement.classList.remove('welcome-loading');

      if (!constructionSeen && !isAuditBot()) {
        setTimeout(() => setShowConstructionOverlay(true), 1000);
      }

      scrollToHash();
    } else {
      setWelcomeScreenDismissed(false);
      setShowWelcomeScreen(true);
    }

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        setShowConstructionOverlay(true);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [scrollToHash]);

  const handleWelcomeScreenDismiss = useCallback(() => {
    setWelcomeScreenDismissed(true);
    setShowWelcomeScreen(false);
    localStorage.setItem('welcomeScreenShown', 'true');
    window.dispatchEvent(new Event('welcome-dismissed'));

    requestAnimationFrame(() => {
      document.documentElement.classList.remove('welcome-loading');
      scrollToHash();
    });

    const constructionSeen = localStorage.getItem('constructionOverlaySeen') === 'true';
    if (!constructionSeen) {
      setTimeout(() => setShowConstructionOverlay(true), 800);
    }
  }, [scrollToHash]);

  const handleConstructionOverlayClose = useCallback(() => {
    setShowConstructionOverlay(false);
    localStorage.setItem('constructionOverlaySeen', 'true');
  }, []);

  // SSR + pre-hydration: render portfolio HTML for crawlers and PageSpeed
  const showMainContent = !hydrated || welcomeScreenDismissed;

  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <main className="bg-transparent relative">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
          >
            Skip to main content
          </a>

          {hydrated && showWelcomeScreen && (
            <Suspense fallback={null}>
              <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />
            </Suspense>
          )}

          {hydrated && welcomeScreenDismissed && showConstructionOverlay && (
            <Suspense fallback={null}>
              <ConstructionOverlay 
                isVisible={showConstructionOverlay} 
                onClose={handleConstructionOverlayClose} 
              />
            </Suspense>
          )}

          {showMainContent && (
            <PageFeatureWrapper>
              <div className="main-content-wrapper relative z-10 opacity-100" id="main-content">
                <Header />
                <Hero />
                <LazyOnView fallback={<div className="py-20" />} minHeight="320px">
                  <Suspense fallback={<div className="py-20" />}>
                    <ServicesAndMetrics />
                  </Suspense>
                </LazyOnView>
                <LazyOnView fallback={<div className="py-20" />} minHeight="400px">
                  <Suspense fallback={<div className="py-20" />}>
                    <About />
                  </Suspense>
                </LazyOnView>
                <LazyOnView fallback={<div className="py-20" />} minHeight="400px">
                  <Suspense fallback={<div className="py-20" />}>
                    <Projects />
                  </Suspense>
                </LazyOnView>
                <LazyOnView fallback={<div className="py-20" />} minHeight="200px">
                  <Suspense fallback={<div className="py-20" />}>
                    <SkillsMarquee />
                  </Suspense>
                </LazyOnView>
                <LazyOnView fallback={<div className="py-20" />} minHeight="400px">
                  <Suspense fallback={<div className="py-20" />}>
                    <Testimonials />
                  </Suspense>
                </LazyOnView>
                <LazyOnView fallback={<div className="py-20" />} minHeight="400px">
                  <Suspense fallback={<div className="py-20" />}>
                    <Contact />
                  </Suspense>
                </LazyOnView>
                <Suspense fallback={<div className="h-20" />}>
                  <Footer />
                </Suspense>
              </div>
            </PageFeatureWrapper>
          )}
        </main>
    </Suspense>
  );
}
