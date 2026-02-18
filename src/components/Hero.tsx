import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden hero-gradient">
      <div className="container mx-auto px-4 pt-20 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ willChange: "transform, opacity" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm md:text-base mb-4"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6"
            >
              <span className="text-gradient">Alex Chen</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-3xl lg:text-4xl font-semibold text-muted-foreground mb-8"
            >
              Frontend Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground text-base md:text-lg lg:text-xl mb-12 max-w-2xl mx-auto lg:mx-0"
            >
              I craft beautiful, performant web experiences with modern technologies.
              Passionate about clean code, pixel-perfect designs, and seamless user interactions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition-opacity glow text-center"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 glass rounded-full font-semibold hover:bg-primary/10 transition-colors text-center"
              >
                View Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-6"
            >
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 glass rounded-full hover:bg-primary/10 transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            className="w-full order-1 lg:order-2"
          >
            <div className="flex justify-center lg:justify-end p-8">
              <CircleImage />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2"
          style={{ transform: 'translateX(-50%)' }}
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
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
          <picture>
            <source
              srcSet="/Assets/Images/portfolioimg.webp 1x, /Assets/Images/portfolioimg.webp 1.5x, /Assets/Images/portfolioimg.webp 2x"
              type="image/webp"
              sizes="(max-width: 440px) 224px, (max-width: 1024px) 320px, 448px"
            />
            <img
              src="/Assets/Images/portfolioimg.webp"
              alt="Profile Image"
              className="w-full h-full object-cover"
              loading="eager"
              width="448"
              height="448"
              sizes="(max-width: 440px) 224px, (max-width: 1024px) 320px, 448px"
              decoding="async"
              fetchPriority="high"
            />
          </picture>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-primary/10 opacity-0 transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full pointer-events-none group-hover:opacity-100" />
        </div>
      </div>
    </motion.div>
  );
}