"use client";

import { useState, useEffect } from 'react';
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import dynamic from "next/dynamic";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { Footer } from "@/components/Footer";
import WelcomeScreen from "@/components/welcomscreen";
import { Providers } from "@/components/Providers";
import { ServicesAndMetrics } from "@/components/ServicesAndMetrics";

// Lazy load heavy components
const Projects = dynamic(() => import("@/components/Projects").then(mod => ({ default: mod.Projects })), {
  loading: () => <div className="py-20 text-center">Loading projects...</div>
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
    const [welcomeScreenDismissed, setWelcomeScreenDismissed] = useState(true);
    const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);

    useEffect(() => {
        // Only run on client
        const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';

        if (!wasShown) {
            setWelcomeScreenDismissed(false);
            setShowWelcomeScreen(true);
        } else {
            // Ensure classes are clean for returning users
            document.documentElement.classList.remove('welcome-loading');

            // Handle scroll to hash if present in URL
            if (window.location.hash) {
                const id = window.location.hash.substring(1);
                // Large enough delay to ensure components like Experience are fully rendered and measured
                setTimeout(() => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 800);
            }
        }
    }, []);

    const handleWelcomeScreenDismiss = () => {
        setWelcomeScreenDismissed(true);
        setShowWelcomeScreen(false);
        if (typeof document !== 'undefined') {
            document.documentElement.classList.remove('welcome-loading');
        }
    };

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
                {showWelcomeScreen && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}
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
