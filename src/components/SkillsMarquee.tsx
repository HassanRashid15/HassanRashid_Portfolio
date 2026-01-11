import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "📘" },
  { name: "Next.js", icon: "▲" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Node.js", icon: "💚" },
  { name: "GraphQL", icon: "◈" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
  { name: "Figma", icon: "🎯" },
  { name: "Git", icon: "🔀" },
  { name: "Jest", icon: "🃏" },
];

export function SkillsMarquee() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-primary font-mono text-sm mb-4">03. Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Technologies I <span className="text-gradient">Work With</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Constantly learning and adapting to new technologies to build better solutions.
          </p>
        </motion.div>
      </div>

      {/* First Marquee Row */}
      <div className="marquee mb-8">
        <div className="marquee-content">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="glass-card flex items-center gap-3 px-6 py-4 min-w-fit"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-semibold whitespace-nowrap">{skill.name}</span>
            </div>
          ))}
        </div>
        <div className="marquee-content" aria-hidden="true">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={`${skill.name}-dup-${index}`}
              className="glass-card flex items-center gap-3 px-6 py-4 min-w-fit"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-semibold whitespace-nowrap">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Second Marquee Row - Reversed */}
      <div className="marquee" style={{ direction: "rtl" }}>
        <div className="marquee-content" style={{ direction: "ltr" }}>
          {[...skills.slice().reverse(), ...skills.slice().reverse()].map((skill, index) => (
            <div
              key={`${skill.name}-rev-${index}`}
              className="glass-card flex items-center gap-3 px-6 py-4 min-w-fit"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-semibold whitespace-nowrap">{skill.name}</span>
            </div>
          ))}
        </div>
        <div className="marquee-content" aria-hidden="true" style={{ direction: "ltr" }}>
          {[...skills.slice().reverse(), ...skills.slice().reverse()].map((skill, index) => (
            <div
              key={`${skill.name}-rev-dup-${index}`}
              className="glass-card flex items-center gap-3 px-6 py-4 min-w-fit"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="font-semibold whitespace-nowrap">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
