'use client';

import { Suspense, useState } from "react";
import { Github, Linkedin, Mail, Download, Instagram } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { ResumeModal } from "./ResumeModal";

import { FlipWords } from '@/components/effects/FlipWords';

import { BlurText } from '@/components/effects/BlurText';

import { ScrollReveal } from '@/components/effects/ScrollReveal';

import { default as CalypsoButton } from './CalypsoButton';
import { handleSmoothScroll } from "@/lib/smooth-scroll";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const enter = "opacity-0 animate-fade-in [animation-fill-mode:forwards]";
const enterLeft = "opacity-0 animate-slide-in [animation-fill-mode:forwards]";

export function Hero() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [article, setArticle] = useState("an");

  const getArticle = (word: string) => {
    const vowels = /^[aeiou]/i;
    return vowels.test(word.trim()) ? "an" : "a";
  };

  const handleWordChange = (word: string) => {
    setArticle(getArticle(word));
  };

  return (
    <>
    <section className="flex items-center justify-center relative overflow-x-clip">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-0 md:pt-3 relative z-10 pb-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-center min-h-[100dvh] mt-0">
            <div
              className={`min-w-0 text-center lg:text-left order-2 lg:order-1 ${enterLeft}`}
              style={{ animationDuration: "1s" }}
            >
               <div className="w-full text-start">
              <div
                className={`skill-card technical-skill-boxes group relative inline-flex flex-row items-center justify-center gap-2 sm:gap-3 w-fit shrink-0 overflow-hidden bg-[var(--card-dark)]/90 backdrop-blur-sm hover:shadow-[0_10px_30px_rgba(var(--primary-color-rgb),0.2)] transition-all duration-300 p-3.5 sm:p-3.5 md:p-3.5 cursor-pointer sm:rounded-full ${enter}`}
                style={{ animationDelay: "0.1s", animationDuration: "0.6s" }}
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse border-1 border-white/90 shrink-0" />
                <span className="text-green-400 font-semibold font-mono text-sm whitespace-nowrap">Available for work</span>
                <svg
                  viewBox="0 0 72 20"
                  className="h-4 w-14 overflow-visible shrink-0"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1 10 H14 L20 10 L26 3 L34 17 L42 6 L48 10 H71"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary hero-heartbeat-line"
                  />
                </svg>
              </div>
 </div>
              <h1
                className={`text-[clamp(2rem,6vw,4.5rem)] font-bold mb-2 leading-[1.1] text-start break-words ${enter}`}
                style={{ animationDelay: "0.2s", animationDuration: "0.8s" }}
              >
                <span className="relative inline-block max-w-full">
                  <span className="text-white">Hassan<span className="text-gradient glow-text">Rashid</span><span className="text-primary font-bold">.</span></span>
                  <span className="sr-only">Hire Hassan | Ai_Driven Frontend Dev | SaaS & Automation</span>
                </span>
              </h1>

              <div
                className={`mb-6 ${enter}`}
                style={{ animationDelay: "0.3s", animationDuration: "0.6s" }}
              >
                <div className="text-xl md:text-2xl lg:text-3xl font-medium text-white text-start ">
                  I'm {article}{" "}
                  <Suspense fallback={<span className="text-white font-semibold">AI Frontend Developer</span>}>
                    <BlurText delay={0.4} duration={0.8} blurAmount={10}>
                      <span className="text-white font-semibold">
                        <FlipWords
                          words={["AI Frontend Developer", "Frontend React Js Developer", "SaaS Builder & Automation", "Smart Interface Builder", "AI-Enhanced Designer", "Intelligent UX Engineer"]}
                          typingSpeed={150}
                          deletingSpeed={40}
                          pauseDuration={2500}
                          className="inline-block"
                          onWordChange={handleWordChange}
                        />
                      </span>
                    </BlurText>
                  </Suspense>
                </div>
              </div>

              <p
                className={`text-white/90 md:text-base text-start md:text-lg lg:text-xl mb-10 max-w-full mx-auto lg:mx-0 leading-relaxed ${enter}`}
                style={{ animationDelay: "0.4s", animationDuration: "0.8s" }}
              >
                <Suspense fallback={<span>specializing in AI-powered SaaS platforms and intelligent workflow automation.</span>}>
                  <ScrollReveal delay={0.3}>
                    {`specializing in AI-powered SaaS platforms and intelligent workflow automation. I leverage cutting-edge AI tools and modern frontend architecture to build high-scale, autonomous digital products.`}
                  </ScrollReveal>
                </Suspense>
              </p>

              <TooltipProvider delayDuration={150}>
                <div
                  className={`flex flex-nowrap items-center justify-start gap-2 sm:gap-3 mb-10 w-full ${enter}`}
                  style={{ animationDelay: "0.2s", animationDuration: "0.4s" }}
                >
                  <Suspense fallback={<button className="px-6 py-3 rounded-full bg-primary text-white shrink-0">Get in Touch</button>}>
                    <CalypsoButton
                      href="#contact"
                      className="!w-auto !px-6 sm:!px-10 shrink-0"
                      onClick={(e) => e && handleSmoothScroll(e as React.MouseEvent<HTMLAnchorElement>, "#contact")}
                    >
                      Get in Touch
                    </CalypsoButton>
                  </Suspense>

                  <a
                    href="#projects"
                    onClick={(e) => handleSmoothScroll(e, "#projects")}
                    className="shrink-0 px-6 sm:px-10 py-2.5 rounded-full font-semibold transition-all duration-200 text-center text-sm sm:text-base glass border-2 border-primary text-white hover:scale-105 hover:bg-primary active:scale-[0.98] whitespace-nowrap"
                  >
                    View My Work
                  </a>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => setIsResumeModalOpen(true)}
                        className="inline-flex items-center justify-center size-10 sm:size-11 shrink-0 glass text-primary-foreground rounded-full font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 active:scale-[0.98] border-2 border-primary/40 cursor-pointer"
                        aria-label="Download Hassan Rashid's Resume"
                      >
                        <Download className="w-5 h-5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="bg-background text-foreground border-border">
                      Download Resume
                    </TooltipContent>
                  </Tooltip>
                </div>

                <div
                  className={`flex items-center justify-start lg:justify-start gap-4 ${enter}`}
                  style={{ animationDelay: "0.3s", animationDuration: "0.4s" }}
                >
                  {[
                    { icon: Github, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
                    { icon: Linkedin, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
                    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                    { icon: FaXTwitter, href: "https://x.com", label: "X" },
                    { icon: Mail, href: "mailto:hassanrashid0018@gmail.com", label: "Email" },
                  ].map((social) => (
                    <Tooltip key={social.label}>
                      <TooltipTrigger asChild>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full transition-all duration-300 group border border-primary/10 hover:-translate-y-0.5 hover:scale-110 active:scale-90"
                          aria-label={social.label}
                        >
                          <social.icon className="w-5 h-5 text-white group-hover:text-primary transition-colors" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="bg-background text-foreground border-border">
                        {social.label}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </TooltipProvider>
            </div>

            <div
              className={`w-full min-w-0 order-1 lg:order-2 ${enterLeft}`}
              style={{ animationDelay: "0.3s", animationDuration: "1.2s" }}
            >
              <div className="flex justify-center lg:justify-end items-center w-full mt-8 md:mt-0">
                <CircleImage />
              </div>
            </div>
        </div>
      </div>
    </section>

    <ResumeModal open={isResumeModalOpen} onOpenChange={setIsResumeModalOpen} />
    </>
  );
}

function CircleImage() {
  return (
    <div
      className={`w-full max-w-[min(100%,28rem)] ${enter}`}
      style={{ animationDelay: "0.5s", animationDuration: "1s" }}
    >
      {/* Outer padding keeps hover glow/ring inside the column on every screen */}
      <div className="relative w-full aspect-square p-[8%] box-border">
        <div className="relative w-full h-full cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] group">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-transparent rounded-full transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] pointer-events-none group-hover:scale-[1.12] group-hover:border-[4px] group-hover:border-primary group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]" />

          <div className="w-full h-full relative transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full overflow-hidden group-hover:scale-105">
            <img
              src="/Assets/Images/portfolioimg.svg"
              alt="Hire Hassan Rashid - AI-Driven Frontend Dev & Automation Expert"
              width={448}
              height={448}
              className="object-cover w-full h-full"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-primary/10 opacity-0 transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full pointer-events-none group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
