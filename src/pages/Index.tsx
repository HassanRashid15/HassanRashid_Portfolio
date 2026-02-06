import { useState } from 'react';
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

const Index = () => {
  const [welcomeScreenDismissed, setWelcomeScreenDismissed] = useState(false);

  const handleWelcomeScreenDismiss = () => {
    setWelcomeScreenDismissed(true);
  };

  return (
    <main className="min-h-screen bg-background overflow-x-hidden relative">
      <WelcomeScreen onDismiss={handleWelcomeScreenDismiss} />
      <AnimatedBackground />
      <div className={`relative z-10 transition-opacity duration-1000 ${welcomeScreenDismissed ? 'opacity-100' : 'opacity-0'}`}>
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
};

export default Index;
