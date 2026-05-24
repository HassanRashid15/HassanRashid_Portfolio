import { Suspense } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Github, Linkedin, Mail, Download } from "lucide-react";

// Dynamic imports for heavy animation components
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

export function Hero() {
  return (
    <Tooltip.Provider delayDuration={0}>
    <section className="flex items-center justify-center relative overflow-hidden hero-gradient">
      <div className="max-w-7xl mx-auto px-4 py-20 pt-0 md:pt-3 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen mt-0">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              {/* Greeting Badge */}
               <div className="w-full text-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-2 glass rounded-full"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse border-1 border-white/90" />
               
                <span className="text-green-400 font-semibold font-mono text-sm">Available for work</span>
               
              </motion.div>
 </div>
              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-2 leading-tight text-start"
              >
                <motion.span
                  initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                  animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                  transition={{ delay: 0.3, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                  className="relative"
                >
                  <motion.div
                    initial={{ opacity: 0.3, scale: 1.1, filter: "blur(12px)" }}
                    animate={{ opacity: 0, scale: 1.3, filter: "blur(20px)" }}
                    transition={{ delay: 0.3, duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"
                  />
                  <motion.div
                    initial={{ opacity: 0.2, scale: 1.05, filter: "blur(8px)" }}
                    animate={{ opacity: 0, scale: 1.15, filter: "blur(15px)" }}
                    transition={{ delay: 0.4, duration: 1.8, ease: "easeOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-primary/15 to-transparent"
                  />
                  <span className="text-white" >Hassan<span className="text-gradient glow-text">Rashid</span><span className="text-primary font-bold">.</span></span>
                  <span className="sr-only">Hire Hassan | Ai_Driven Frontend Dev | SaaS & Automation</span>
                </motion.span>
              </motion.h1>

              {/* Role with FlipWords */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mb-6"
              >
                {/* <div className="text-sm md:text-base text-primary/90 text-start mb-2 font-medium">
                  <ScrollFloatText text="Crafting smooth and immersive web interactions" />
                </div> */}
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
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-white/90 md:text-base text-start md:text-lg lg:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                <Suspense fallback={<span>specializing in AI-powered SaaS platforms and intelligent workflow automation.</span>}>
                  <ScrollReveal delay={0.3}>
                    {`specializing in AI-powered SaaS platforms and intelligent workflow automation. I leverage cutting-edge AI tools and modern frontend architecture to build high-scale, autonomous digital products.`}
                  </ScrollReveal>
                </Suspense>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-start lg:justify-start gap-3 sm:gap-4 mb-10 w-full flex-wrap"
              >
                <Suspense fallback={<button className="px-6 py-3 rounded-full bg-primary text-white">Get in Touch</button>}>
                  {[
                    { href: "#contact", text: "Get in Touch", primary: true },
                    { href: "#projects", text: "View My Work", primary: false }
                  ].map((button, index) => (
                    button.primary ? (
                      <CalypsoButton key={button.text} href={button.href}>
                        {button.text}
                      </CalypsoButton>
                    ) : (
                    <motion.a
                      key={button.text}
                      href={button.href}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto px-14 py-2.5 rounded-full font-semibold transition-all duration-200 text-center text-base glass border border-primary border-2 text-white hover:scale-105 hover:bg-primary"
                    >
                      {button.text}
                    </motion.a>
                  )
                ))}
                </Suspense>
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                    <motion.a
              href="/api/resume"
              download="Hassan-Rashid-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-6 py-3 glass text-primary-foreground rounded-full font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 border-none"
              aria-label="Download Hassan Rashid's Resume"
            >
              <Download className="w-5 h-5" />
            </motion.a>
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
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="flex items-center justify-start lg:justify-start gap-4"
              >
                {[
                  { icon: Github, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:hassanrashid0018@gmail.com", label: "Email" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-full transition-all duration-300 group border border-primary/10"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-white group-hover:text-primary transition-colors" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Image - Unchanged */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
              className="w-full order-1 lg:order-2"
            >
              <div className="flex justify-center lg:justify-end p-8 pr-8 lg:pr-0 mt-30">
                <CircleImage />
              </div>
            </motion.div>
          </div>
        </div>
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2"
          style={{ transform: 'translateX(-50%)' }}
        >
          {/* <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            whileHover={{ y: 2 }}
          >
            <span className="text-sm font-medium">Explore More</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-5 h-5" />
            </motion.div>
          </motion.a> */}
        </motion.div>
      </div>
    </section>
    </Tooltip.Provider>
  );
}

function CircleImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="inline-block"
    >
      <div className="relative cursor-pointer transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; group w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
        {/* Outer circular border that expands on hover */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-transparent rounded-full transition-all duration-&lsqb;800ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; pointer-events-none group-hover:scale-[1.2] group-hover:border-[4px] group-hover:border-primary group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]" />

        {/* Circular image content */}
        <div className="w-full h-full relative transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; rounded-full overflow-hidden group-hover:scale-105">
          {/* Profile image - Optimized for LCP */}
          <Image
            src="/Assets/Images/portfolioimg.svg"
            alt="Hire Hassan Rashid - AI-Driven Frontend Dev & Automation Expert"
            width={448}
            height={448}
            priority
            className="object-cover w-full h-full"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-primary/10 opacity-0 transition-all duration-&lsqb;600ms&rsqb; ease-&lsqb;cubic-bezier(0.4,0,0.2,1)&rsqb; rounded-full pointer-events-none group-hover:opacity-100" />
        </div>
      </div>
    </motion.div>
  );
}






