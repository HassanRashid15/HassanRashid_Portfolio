import { Suspense } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Github, Linkedin, Mail, Download } from "lucide-react";

const FlipWords = dynamic(() => import("./FlipWords").then(mod => ({ default: mod.FlipWords })), {
  ssr: false,
  loading: () => <span className="inline-block">AI Frontend Developer</span>
});

const BlurText = dynamic(() => import("./BlurText").then(mod => ({ default: mod.BlurText })), {
  ssr: false
});

const ScrollReveal = dynamic(() => import("./ScrollReveal").then(mod => ({ default: mod.ScrollReveal })), {
  ssr: false
});

const CalypsoButton = dynamic(() => import("./CalypsoButton").then(mod => ({ default: mod.default })), {
  ssr: false,
  loading: () => <button className="px-6 py-3 rounded-full bg-primary text-white">Loading...</button>
});

import * as Tooltip from "@radix-ui/react-tooltip";

const enter = "opacity-0 animate-fade-in [animation-fill-mode:forwards]";
const enterLeft = "opacity-0 animate-slide-in [animation-fill-mode:forwards]";

export function Hero() {
  return (
    <Tooltip.Provider delayDuration={0}>
    <section className="flex items-center justify-center relative overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-4 py-20 pt-0 md:pt-3 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen mt-0">
            <div
              className={`text-center lg:text-left order-2 lg:order-1 ${enterLeft}`}
              style={{ animationDuration: "1s" }}
            >
               <div className="w-full text-start">
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 mb-2 glass rounded-full ${enter}`}
                style={{ animationDelay: "0.1s", animationDuration: "0.6s" }}
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse border-1 border-white/90" />
                <span className="text-green-400 font-semibold font-mono text-sm">Available for work</span>
              </div>
 </div>
              <h1
                className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-2 leading-tight text-start ${enter}`}
                style={{ animationDelay: "0.2s", animationDuration: "0.8s" }}
              >
                <span className="relative">
                  <span className="text-white" >Hassan<span className="text-gradient glow-text">Rashid</span><span className="text-primary font-bold">.</span></span>
                  <span className="sr-only">Hire Hassan | Ai_Driven Frontend Dev | SaaS & Automation</span>
                </span>
              </h1>

              <div
                className={`mb-6 ${enter}`}
                style={{ animationDelay: "0.3s", animationDuration: "0.6s" }}
              >
                <div className="text-xl md:text-2xl lg:text-3xl font-medium text-white text-start ">
                  I'm a{" "}
                  <Suspense fallback={<span className="text-white font-semibold">AI Frontend Developer</span>}>
                    <BlurText delay={0.4} duration={0.8} blurAmount={10}>
                      <span className="text-white font-semibold">
                        <FlipWords
                          words={["AI Frontend Developer", "Frontend React Js Developer" ,"SaaS Builder & Automation" , "Smart Interface Builder", "AI-Enhanced Designer", "Intelligent UX Engineer"]}
                          typingSpeed={150}
                          deletingSpeed={40}
                          pauseDuration={2500}
                          className="inline-block"
                        />
                      </span>
                    </BlurText>
                  </Suspense>
                </div>
              </div>

              <p
                className={`text-white/90 md:text-base text-start md:text-lg lg:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed ${enter}`}
                style={{ animationDelay: "0.4s", animationDuration: "0.8s" }}
              >
                <Suspense fallback={<span>specializing in AI-powered SaaS platforms and intelligent workflow automation.</span>}>
                  <ScrollReveal delay={0.3}>
                    {`specializing in AI-powered SaaS platforms and intelligent workflow automation. I leverage cutting-edge AI tools and modern frontend architecture to build high-scale, autonomous digital products.`}
                  </ScrollReveal>
                </Suspense>
              </p>

              <div
                className={`flex flex-col sm:flex-row items-center justify-start lg:justify-start gap-3 sm:gap-4 mb-10 w-full flex-wrap ${enter}`}
                style={{ animationDelay: "0.2s", animationDuration: "0.4s" }}
              >
                <Suspense fallback={<button className="px-6 py-3 rounded-full bg-primary text-white">Get in Touch</button>}>
                  {[
                    { href: "#contact", text: "Get in Touch", primary: true },
                    { href: "#projects", text: "View My Work", primary: false }
                  ].map((button) => (
                    button.primary ? (
                      <CalypsoButton key={button.text} href={button.href}>
                        {button.text}
                      </CalypsoButton>
                    ) : (
                    <a
                      key={button.text}
                      href={button.href}
                      className="w-full sm:w-auto px-14 py-2.5 rounded-full font-semibold transition-all duration-200 text-center text-base glass border border-primary border-2 text-white hover:scale-105 hover:bg-primary active:scale-[0.98]"
                    >
                      {button.text}
                    </a>
                  )
                ))}
                </Suspense>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                    <a
              href="/api/resume"
              download="Hassan-Rashid-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 glass text-primary-foreground rounded-full font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 active:scale-[0.98] border-none"
              aria-label="Download Hassan Rashid's Resume"
            >
              <Download className="w-5 h-5" />
            </a>
                    </Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content 
                        className="bg-gray-900 text-white px-2 py-1 rounded text-sm z-50"
                        sideOffset={5}
                      >
                        Download Resume
                        <Tooltip.Arrow className="fill-gray-900" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
              </div>

              <div
                className={`flex items-center justify-start lg:justify-start gap-4 ${enter}`}
                style={{ animationDelay: "0.3s", animationDuration: "0.4s" }}
              >
                {[
                  { icon: Github, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:hassanrashid0018@gmail.com", label: "Email" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full transition-all duration-300 group border border-primary/10 hover:-translate-y-0.5 hover:scale-110 active:scale-90"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-white group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div
              className={`w-full order-1 lg:order-2 ${enterLeft}`}
              style={{ animationDelay: "0.3s", animationDuration: "1.2s" }}
            >
              <div className="flex justify-center lg:justify-end p-8 pr-8 lg:pr-0 mt-30">
                <CircleImage />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </Tooltip.Provider>
  );
}

function CircleImage() {
  return (
    <div
      className={`inline-block ${enter}`}
      style={{ animationDelay: "0.5s", animationDuration: "1s" }}
    >
      <div className="relative cursor-pointer transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; group w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-transparent rounded-full transition-all duration-&lsqb;800ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; pointer-events-none group-hover:scale-[1.2] group-hover:border-[4px] group-hover:border-primary group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]" />

        <div className="w-full h-full relative transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; rounded-full overflow-hidden group-hover:scale-105">
          <Image
            src="/Assets/Images/portfolioimg.svg"
            alt="Hire Hassan Rashid - AI-Driven Frontend Dev & Automation Expert"
            width={448}
            height={448}
            priority
            className="object-cover w-full h-full"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-primary/10 opacity-0 transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; rounded-full pointer-events-none group-hover:opacity-100" />
        </div>
      </div>
    </div>
  );
}
