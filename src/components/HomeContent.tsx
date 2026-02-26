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

const Providers = dynamic(() => import("@/components/Providers").then(mod => ({ default: mod.Providers })), {
  loading: () => <div className="min-h-screen">Loading...</div>,
  ssr: false
});

// Lazy load heavy components with intersection observer
const Projects = dynamic(() => import("@/components/Projects").then(mod => ({ default: mod.Projects })), {
  loading: () => <div className="py-20 text-center">Loading projects...</div>,
  ssr: false
});

const Experience = dynamic(() => import("@/components/Experience").then(mod => ({ default: mod.Experience })), {
  loading: () => <div className="py-20 text-center">Loading experience...</div>,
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
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        // Mark when we're on client side
        setIsClient(true);
        
        // Optimize DOM operations to prevent forced reflows
        const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';

        if (!wasShown) {
            // Show welcome screen immediately for first-time visitors
            setWelcomeScreenDismissed(false);
            setShowWelcomeScreen(true);
        } else {
            // For returning users, show main content immediately
            setWelcomeScreenDismissed(true);
            setShowWelcomeScreen(false);
            
            // Ensure classes are clean for returning users
            if (typeof document !== 'undefined') {
                document.documentElement.classList.remove('welcome-loading');
            }

            // Optimize scroll handling to prevent layout thrashing
            if (typeof window !== 'undefined' && window.location.hash) {
                const id = window.location.hash.substring(1);
                
                // Use requestAnimationFrame to prevent forced reflows
                requestAnimationFrame(() => {
                    const element = document.getElementById(id);
                    if (element) {
                        // Use scrollIntoView with reduced options for better performance
                        element.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            }
        }
    }, []);

    const handleWelcomeScreenDismiss = useCallback(() => {
        // Batch state updates to prevent multiple re-renders
        setWelcomeScreenDismissed(true);
        setShowWelcomeScreen(false);
        
        // Store dismissal immediately
        localStorage.setItem('welcomeScreenShown', 'true');
        
        // Use requestAnimationFrame for DOM operations
        requestAnimationFrame(() => {
            if (typeof document !== 'undefined') {
                document.documentElement.classList.remove('welcome-loading');
            }
        });
    }, []);

    return (
        <Providers showChatbot={welcomeScreenDismissed}>
            <main className="bg-transparent relative">
                {/* Skip to main content link for keyboard navigation */}
                <a 
                    href="#main-content" 
                    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
                >
                    Skip to main content
                </a>
                
                {/* Show welcome screen immediately for first-time visitors */}
                {isClient && showWelcomeScreen && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}
                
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
                    <Experience />
                    <SkillsMarquee />
                    <Testimonials />
                    <Contact />
                    <Footer />
                </div>
            </main>
        </Providers>
    );
}
