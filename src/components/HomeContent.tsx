"use client";

import { useState, useEffect } from 'react';
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import WelcomeScreen from "@/components/welcomscreen";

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
        <main className="bg-transparent relative">
            {showWelcomeScreen && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}
            <div
                className={`main-content-wrapper relative z-10 transition-opacity duration-1000 ${welcomeScreenDismissed ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
            >
                <Header />
                <Hero />
                <About />
                <Projects />
                <Experience />
                <SkillsMarquee />
                <Testimonials />
                <Contact />
                <Footer />
            </div>
        </main>
    );
}
