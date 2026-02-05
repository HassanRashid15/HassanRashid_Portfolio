import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }, // Replace with your image URL
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" }, // Replace with your image URL
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }, // Replace with your image URL
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" }, // Replace with your image URL
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" }, // Replace with your image URL
  { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" }, // Replace with your image URL
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }, // Replace with your image URL
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" }, // Replace with your image URL
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" }, // Replace with your image URL
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" }, // Replace with your image URL
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" }, // Replace with your image URL
  { name: "Jest", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" }, // Replace with your image URL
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
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-8 h-8 object-contain"
              />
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
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-8 h-8 object-contain"
              />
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
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-8 h-8 object-contain"
              />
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
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold whitespace-nowrap">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}