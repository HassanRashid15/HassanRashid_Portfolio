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
import { AnimatedBackground } from "@/components/AnimatedBackground";
import WelcomeScreen from "@/components/welcomscreen";

export default function Index() {
    const [welcomeScreenDismissed, setWelcomeScreenDismissed] = useState(true);
    const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const wasShown = localStorage.getItem('welcomeScreenShown') === 'true';
        setWelcomeScreenDismissed(wasShown);
        setShowWelcomeScreen(!wasShown);
    }, []);

    const handleWelcomeScreenDismiss = () => {
        setWelcomeScreenDismissed(true);
        setShowWelcomeScreen(false);
        if (typeof document !== 'undefined') {
            document.documentElement.classList.remove('welcome-loading');
        }
    };

    if (!isMounted) return null;

    return (
        <main className="bg-background relative">
            {showWelcomeScreen && <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />}
            <div
                className={`main-content-wrapper relative z-10 transition-opacity duration-1000 ${welcomeScreenDismissed ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                style={!welcomeScreenDismissed ? { visibility: 'hidden' } : {}}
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
