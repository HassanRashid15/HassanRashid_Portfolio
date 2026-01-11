import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Zap, Coffee } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", value: "5+ Years" },
  { icon: Palette, label: "UI/UX Focus", value: "50+ Projects" },
  { icon: Zap, label: "Performance", value: "98+ Scores" },
  { icon: Coffee, label: "Coffee Cups", value: "∞" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-4">01. About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Who I <span className="text-gradient">Am</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="glass-card relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                <div className="relative z-10">
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    I'm a passionate frontend developer with a love for creating 
                    exceptional digital experiences. With over 5 years of experience, 
                    I specialize in building responsive, accessible, and performant 
                    web applications.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    My journey began with simple HTML pages and evolved into crafting 
                    complex React applications. I believe in the power of clean code 
                    and thoughtful design to solve real-world problems.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When I'm not coding, you'll find me exploring new technologies, 
                    contributing to open source, or sharing knowledge through blog 
                    posts and mentoring.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass-card text-center group"
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-2xl font-bold text-gradient mb-1">{item.value}</p>
                  <p className="text-muted-foreground text-sm">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
