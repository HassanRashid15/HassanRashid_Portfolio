"use client";

import { useState, useEffect, useCallback } from 'react';
import dynamic from "next/dynamic";

// Lazy load all components to reduce initial bundle size
const Header = dynamic(() => import("@/components/Header").then(mod => ({ default: mod.Header })), {
  loading: () => <div className="h-16 bg-background/80 backdrop-blur-sm" />,
  ssr: true // Critical for layout
});

const Hero = dynamic(() => import("@/components/Hero").then(mod => ({ default: mod.Hero })), {
  loading: () => null, // Remove loading state to prevent flash
  ssr: true // Above the fold
});

const About = dynamic(() => import("@/components/About").then(mod => ({ default: mod.About })), {
  loading: () => <div className="py-20 text-center">Loading about...</div>,
  ssr: false
});

const ServicesAndMetrics = dynamic(() => import("@/components/ServicesAndMetrics").then(mod => ({ default: mod.ServicesAndMetrics })), {
  loading: () => <div className="py-20 text-center">Loading services...</div>,
  ssr: false
});

const SkillsMarquee = dynamic(() => import("@/components/SkillsMarquee").then(mod => ({ default: mod.SkillsMarquee })), {
  loading: () => <div className="py-20 text-center">Loading skills...</div>,
  ssr: false
});

const Footer = dynamic(() => import("@/components/Footer").then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="h-20 bg-background/80 backdrop-blur-sm" />,
  ssr: true // Critical for layout
});

const WelcomeScreen = dynamic(() => import("@/components/welcomscreen").then(mod => ({ default: mod.default })), {
  loading: () => null,
  ssr: false
});

const ConstructionOverlay = dynamic(() => import("@/components/ConstructionOverlay").then(mod => ({ default: mod.default })), {
  loading: () => null,
  ssr: false
});

const Providers = dynamic(() => import("@/components/Providers").then(mod => ({ default: mod.Providers })), {
  loading: () => <div className="min-h-screen">Loading...</div>,
  ssr: false
});

// Lazy load heavy components with intersection observer
const Projects = dynamic(() => import("@/components/Projects").then(mod => ({ default: mod.Projects })), {
  loading: () => <div className="py-20 text-center">Loading projects...</div>,
  ssr: false
});


const Testimonials = dynamic(() => import("@/components/Testimonials").then(mod => ({ default: mod.Testimonials })), {
  loading: () => <div className="py-20 text-center">Loading testimonials...</div>,
  ssr: false
});

const Contact = dynamic(() => import("@/components/Contact").then(mod => ({ default: mod.Contact })), {
  loading: () => <div className="py-20 text-center">Loading contact...</div>,
  ssr: false
});

export function HomeContent() {
  const [welcomeScreenDismissed, setWelcomeScreenDismissed] = useState(false);
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
  const [showConstructionOverlay, setShowConstructionOverlay] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const scrollToHash = useCallback(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.substring(1);

      // Function to attempt scrolling
      const attemptScroll = (retries = 0) => {
        const element = document.getElementById(id);
        if (element) {
          // Add a small delay to ensure smooth scrolling works properly
          setTimeout(() => {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }, 200);
        } else if (retries < 15) {
          // Retry after a short delay if element not found (e.g. still loading dynamically)
          setTimeout(() => attemptScroll(retries + 1), 300);
        }
      };

      // Start attempting scroll after a short delay to ensure DOM is ready
      setTimeout(() => attemptScroll(), 100);
    }
  }, []);

  useEffect(() => {
    // Mark when we're on client side
    setIsClient(true);

    const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';
    const constructionSeen = localStorage.getItem('constructionOverlaySeen') === 'true';

    console.log('Debug - wasShown:', wasShown, 'constructionSeen:', constructionSeen);

    if (!wasShown) {
      setWelcomeScreenDismissed(false);
      setShowWelcomeScreen(true);
      console.log('Debug - Showing welcome screen');
    } else {
      setWelcomeScreenDismissed(true);
      setShowWelcomeScreen(false);

      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('welcome-loading');
      }

      // Show construction overlay if not seen before
      if (!constructionSeen) {
        console.log('Debug - Will show construction overlay in 1s');
        setTimeout(() => {
          console.log('Debug - Showing construction overlay now');
          setShowConstructionOverlay(true);
        }, 1000); // Show 1 second after welcome screen would have been
      }

      // Scroll to hash if present
      scrollToHash();
    }

    // Add keyboard shortcut for testing (Ctrl+Shift+C)
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        console.log('Debug - Manual trigger: Ctrl+Shift+C pressed');
        setShowConstructionOverlay(true);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }
  }, [scrollToHash]);

  const handleWelcomeScreenDismiss = useCallback(() => {
    console.log('Debug - Welcome screen dismissed');
    setWelcomeScreenDismissed(true);
    setShowWelcomeScreen(false);
    localStorage.setItem('welcomeScreenShown', 'true');

    requestAnimationFrame(() => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('welcome-loading');
      }
      // After dismissal, scroll to hash if one was specified
      scrollToHash();
    });

    // Show construction overlay after a short delay
    const constructionSeen = localStorage.getItem('constructionOverlaySeen') === 'true';
    console.log('Debug - constructionSeen in dismiss handler:', constructionSeen);
    if (!constructionSeen) {
      console.log('Debug - Will show construction overlay in 0.8s');
      setTimeout(() => {
        console.log('Debug - Showing construction overlay from dismiss handler');
        setShowConstructionOverlay(true);
      }, 800); // Show 0.8 seconds after welcome screen dismissal
    }
  }, [scrollToHash]);

  const handleConstructionOverlayClose = useCallback(() => {
    setShowConstructionOverlay(false);
    localStorage.setItem('constructionOverlaySeen', 'true');
  }, []);

  return (
    <Providers showChatbot={welcomeScreenDismissed} includeThemeProvider={false}>
      <main className="bg-transparent relative">
        {/* Debug info - remove in production */}
        {process.env.NODE_ENV === 'development' && (
          <div className="fixed top-4 left-4 bg-black/80 text-white p-2 rounded text-xs z-[10000]">
            <div>isClient: {isClient.toString()}</div>
            <div>showWelcomeScreen: {showWelcomeScreen.toString()}</div>
            <div>welcomeScreenDismissed: {welcomeScreenDismissed.toString()}</div>
            <div>showConstructionOverlay: {showConstructionOverlay.toString()}</div>
            <div className="mt-1 text-yellow-300">Press Ctrl+Shift+C to test overlay</div>
          </div>
        )}

        {/* Skip to main content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>

        {/* Show welcome screen immediately for first-time visitors */}
        {isClient && showWelcomeScreen && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}

        {/* Show construction overlay after welcome screen dismissal */}
        {isClient && showConstructionOverlay && (
          <ConstructionOverlay 
            isVisible={showConstructionOverlay} 
            onClose={handleConstructionOverlayClose} 
          />
        )}

        <div
          className={`main-content-wrapper relative z-10 transition-opacity duration-1000 ${welcomeScreenDismissed ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          id="main-content"
        >
          <Header />
          <Hero />
          <ServicesAndMetrics />
          <About />

          <Projects />
          {/* Experience section removed */}
          <SkillsMarquee />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </main>
    </Providers>
  );
}
