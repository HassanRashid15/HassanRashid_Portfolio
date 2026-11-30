'use client';

import { motion } from "framer-motion";
import { useRef, useMemo, memo } from "react";
import { cn } from "@/lib/utils";
import { ScrollFloatText } from "@/components/effects/ScrollFloatText";
import "./SkillsMarquee.css";
import { ScrollReveal } from "@/components/effects/ScrollReveal";

const skills = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },

  {
    name: "HTML5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Bootstrap",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Ant Design",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/antdesign/antdesign-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "VS Code",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  },

  // Backend & Database
  {
    name: "Supabase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
  },
  {
    name: "Firebase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
  },

  // Hosting
  {
    name: "Vercel",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
  {
    name: "Netlify",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
  },

  // Animation & UI
  {
    name: "Framer Motion",
    icon: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/framer.svg",
  },
  {
    name: "GSAP",
    icon: "https://static.cdnlogo.com/logos/g/31/gsap-greensock.svg",
  },

  // Tools
  {
    name: "Cursor",
    icon: "https://cursor.sh/favicon.ico",
  },
    {
    name: "Shadcn UI",
    icon: "https://ui.shadcn.com/favicon.ico",
  },
  {
    name: "ReactBits",
    icon: "/Assets/Images/reactbits.webp",
  }

  // https://cdn.jsdelivr.net/npm/shadcdn/+esm
];

const MemoizedSkillItem = memo(function SkillItem({ skill }: { skill: typeof skills[0] }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 w-28 h-28 sm:w-40 sm:h-40 border border-border/50 rounded-2xl hover:shadow-lg shadow-lg overflow-hidden backdrop-filter backdrop-blur-sm bg-white/[0.05] group cursor-pointer transition-all duration-300 hover:scale-105">
      <div className="relative w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300 opacity-80 group-hover:opacity-100">
        <img
          src={skill.icon}
          alt={skill.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
      <span className="text-xs sm:text-md font-medium text-white/90 group-hover:text-primary transition-colors text-center px-1">
        {skill.name}
      </span>
    </div>
  );
});

MemoizedSkillItem.displayName = 'SkillItem';

const MemoizedMarqueeGroup = memo(function MarqueeGroup({ items }: { items: typeof skills }) {
  return (
    <div className="flex shrink-0 animate-marquee gap-3 sm:gap-8 pr-3 sm:pr-8">
      {items.map((skill) => (
        <MemoizedSkillItem key={skill.name} skill={skill} />
      ))}
    </div>
  );
});

MemoizedMarqueeGroup.displayName = 'MarqueeGroup';

export const SkillsMarquee = memo(function SkillsMarquee() {
  const marqueeContent = useMemo(() => (
    <>
      <MemoizedMarqueeGroup items={skills} />
      <MemoizedMarqueeGroup items={skills} />
    </>
  ), []);

  return (
    <section id="skills" className="py-16 md:py-24 bg-transparent overflow-hidden">
      <div className="container mx-auto px-4 mb-10 sm:mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <motion.div className="flex items-center flex-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* <h2 className="text-sm font-semibold text-primary tracking-wide uppercase mb-3">
              03. Skills
            </h2> */}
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

      <div className="relative w-full overflow-hidden mask-linear-gradient ">
        {/* 
           We use two identical sets of content side-by-side.
           The parent container flexes them.
           The animation moves EACH set 100% to the left.
           When the first set moves completely out of view (-100%), 
           the second set (which started at 0) is now at -100%.
           The animation loops back to 0 instantly, creating a seamless effect.
        */}
        <div className="flex w-full min-w-0 md:w-max md:min-w-full py-6 sm:py-10">
          {marqueeContent}
        </div>
      </div>
    </section>
  );
});

SkillsMarquee.displayName = 'SkillsMarquee';
