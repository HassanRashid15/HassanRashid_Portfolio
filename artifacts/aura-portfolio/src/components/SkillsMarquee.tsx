import { motion } from "framer-motion";
import { memo, useMemo } from "react";
import { ScrollFloatText } from "@/components/ScrollFloatText";
import "./SkillsMarquee.css";
import { ScrollReveal } from "./ScrollReveal";
import { LogoLoop } from "./LogoLoop";
import type { LogoItem } from "./LogoLoop";

const skills = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Ant Design", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/antdesign/antdesign-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg" },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
  { name: "Netlify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg" },
  { name: "Framer Motion", icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/framer.svg" },
  { name: "GSAP", icon: "https://static.cdnlogo.com/logos/g/31/gsap-greensock.svg" },
  { name: "Cursor", icon: "https://cursor.sh/favicon.ico" },
  { name: "Shadcn UI", icon: "https://ui.shadcn.com/favicon.ico" },
  { name: "ReactBits", icon: "/Assets/Images/reactbits.webp" },
];

function SkillCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 w-28 h-28 sm:w-36 sm:h-36 border border-white/10 rounded-2xl backdrop-blur-sm bg-white/[0.04] hover:bg-white/[0.08] group/card cursor-pointer transition-all duration-300 hover:scale-105 hover:border-white/20 shadow-lg">
      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center grayscale group-hover/card:grayscale-0 transition-all duration-300 opacity-70 group-hover/card:opacity-100">
        <img src={icon} alt={name} className="w-full h-full object-contain" loading="lazy" />
      </div>
      <span className="text-xs font-medium text-white/70 group-hover/card:text-white transition-colors text-center px-1 leading-tight">
        {name}
      </span>
    </div>
  );
}

export const SkillsMarquee = memo(function SkillsMarquee() {
  const logos: LogoItem[] = useMemo(
    () => skills.map(skill => ({
      node: <SkillCard name={skill.name} icon={skill.icon} />
    })),
    []
  );

  return (
    <section id="skills" className="py-24 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 mb-10 sm:mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <motion.div
            className="flex items-center flex-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center mb-4 tracking-tight flex flex-wrap items-center justify-center gap-x-2">
              <ScrollFloatText
                segments={[
                  { text: "Technologies I Work" },
                  { text: "With", className: "text-primary" },
                  { text: ".", className: "text-white" },
                ]}
              />
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-white/90">
              <ScrollReveal delay={0.15}>
                Constantly learning and adapting to new technologies to build better solutions.
              </ScrollReveal>
            </p>
          </motion.div>
        </div>
      </div>

      <LogoLoop
        logos={logos}
        speed={60}
        direction="left"
        logoHeight={144}
        gap={16}
        pauseOnHover
        fadeOut
        fadeOutColor="#0a0a0a"
        ariaLabel="Technologies I work with"
        className="py-4"
      />
    </section>
  );
});

SkillsMarquee.displayName = 'SkillsMarquee';
