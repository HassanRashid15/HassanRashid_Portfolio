import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { FlipWords } from "./FlipWords";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden hero-gradient">
      <div className="container mx-auto px-4 pt-20 pb-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              {/* Greeting Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary font-mono text-sm">Available for work</span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                <span className="text-gradient">Alex Chen</span>
              </motion.h1>

              {/* Role with FlipWords */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mb-8"
              >
                <div className="text-xl md:text-2xl lg:text-3xl font-medium text-muted-foreground">
                  I'm a{" "}
                  <span className="text-primary font-semibold">
                    <FlipWords 
                      words={["Creative Frontend Developer", "UI Focused Developer", "Interactive Web Specialist" ,"React Developer", "Digital Experience Builder", "Creative Coder"]} 
                      typingSpeed={100}
                      deletingSpeed={40}
                      pauseDuration={1500}
                      className="inline-block"
                    />
                  </span>
                </div>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-muted-foreground text-base md:text-lg lg:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                based in Pakistan, specializing in building beautiful, user-centric websites. By integrating AI-powered tools into my development process, I enhance design quality, optimize performance, and deliver modern digital experiences users truly enjoy.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-start lg:justify-start gap-4 mb-10"
              >
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 glow text-center text-base"
                >
                  Get in Touch
                </motion.a>
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-3 glass rounded-full font-semibold hover:bg-primary/10 transition-all duration-300 text-center text-base border border-primary/20"
                >
                  View My Work
                </motion.a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex items-center justify-center lg:justify-start gap-4"
              >
                <span className="text-muted-foreground text-sm mr-2">Connect:</span>
                {[
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 glass rounded-full hover:bg-primary/10 transition-all duration-300 group border border-primary/10"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
              <div className="flex justify-center lg:justify-end p-8">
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
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            whileHover={{ y: 2 }}
          >
            <span className="text-sm font-medium">Explore More</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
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
      <div className="relative cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] group w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem]">
        {/* Outer circular border that expands on hover */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-transparent rounded-full transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] pointer-events-none group-hover:scale-[1.2] group-hover:border-[4px] group-hover:border-primary group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]" />

        {/* Circular image content */}
        <div className="w-full h-full relative transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full overflow-hidden group-hover:scale-105">
          {/* Profile image - Optimized for LCP */}
          <Image
            src="/Assets/Images/portfolioimg.webp"
            alt="Profile Image"
            fill
            className="object-cover"
            sizes="(max-width: 440px) 224px, (max-width: 1024px) 320px, 448px"
            priority={true}
            quality={85}
            placeholder="blur"
            blurDataURL="data:image/webp;base64,UklGRiQAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAQAcJaQAA3AA/v3AgAA="
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-primary/10 opacity-0 transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full pointer-events-none group-hover:opacity-100" />
        </div>
      </div>
    </motion.div>
  );
}