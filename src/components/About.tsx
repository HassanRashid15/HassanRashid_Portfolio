import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ScrollFloatText } from "@/components/ScrollFloatText";
import { ScrollReveal, ScrollRevealBlock } from "@/components/ScrollReveal";
import { AnimatedLines } from "@/components/AnimatedLines";

const skills = [
  {
    icon: '💻',
    title: 'Frontend Development',
    description: 'Building responsive and modern web interfaces',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Bootstrap'],
    percentage: 90
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'Crafting visually appealing and user-friendly interfaces',
    tags: ['Figma Converter', 'Wireframing', 'Prototyping', 'Design Systems'],
    percentage: 85
  },
  {
    icon: '📱',
    title: 'Responsive Design',
    description: 'Mobile-first approach for all screen sizes',
    tags: ['Mobile-First', 'Flexbox', 'Grid', 'Media Queries', 'Cross-Browser'],
    percentage: 92
  },
  {
    icon: '⚙️',
    title: 'Tools & Workflow',
    description: 'Modern development tools and version control',
    tags: ['Git', 'GitHub', 'VS Code', 'npm', 'Chrome DevTools', 'Vercel', 'Cursor'],
    percentage: 88
  },
  {
    icon: '🚀',
    title: 'Frameworks & Libraries',
    description: 'Popular frontend frameworks and utilities',
    tags: ['React', 'jQuery', 'PostCSS', 'Webpack'],
    percentage: 80
  },
  {
    icon: '⚡',
    title: 'Performance & Optimization',
    description: 'Fast loading and optimized web experiences',
    tags: ['SEO', 'Lazy Loading', 'Minification', 'Image Optimization', 'Caching'],
    percentage: 75
  }
];

const standoutFeatures = [
  {
    id: '01',
    title: 'Web Design Principles',
    description: 'Modern UI layouts and design standards for excellence',
    useWhiteText: true
  },
  {
    id: '02',
    title: 'Responsive Design',
    description: 'Mobile-first approach optimized for all screen sizes',
    useWhiteText: true
  },
  {
    id: '03',
    title: 'CSS Frameworks',
    description: 'Expertise in Tailwind CSS and Bootstrap development',
    useWhiteText: true
  },
  {
    id: '04',
    title: 'Pixel Perfect',
    description: 'High attention to detail across multiple browsers',
    useWhiteText: true
  },
  {
    id: '05',
    title: 'Team Collaboration',
    description: 'Effective coordination and clear communication habits',
    useWhiteText: true
  },
  {
    id: '06',
    title: 'Deadline Driven',
    description: 'Consistently meeting project completion milestones',
    useWhiteText: true
  }
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const leftColumn = leftColumnRef.current;
    const rightColumn = rightColumnRef.current;

    if (!leftColumn || !rightColumn) return;

    const syncHeight = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint
        const height = leftColumn.offsetHeight;
        rightColumn.style.height = `${height}px`;
      } else {
        rightColumn.style.height = 'auto';
      }
    };

    const observer = new ResizeObserver(() => {
      syncHeight();
    });

    observer.observe(leftColumn);
    syncHeight();
    window.addEventListener('resize', syncHeight);

    const timer = setTimeout(syncHeight, 1000);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncHeight);
      clearTimeout(timer);
    };
  }, []);

  const SkillCard = ({ skill, index }: { skill: typeof skills[0]; index: number }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);
    const isCardInView = useInView(cardRef, { once: false, margin: "-50px" });

    useEffect(() => {
      setIsVisible(isCardInView);
    }, [isCardInView]);

    return (
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isCardInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="skill-card bg-[var(--card-dark)] border border-gray-700 hover:border-[var(--primary-color)] hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(var(--primary-color-rgb),0.2)] transition-all duration-300 p-4 sm:p-5 md:p-6 cursor-pointer rounded-lg sm:rounded-xl relative technical-skill-boxes bg-[var(--card-dark)]/90 backdrop-blur-sm border-1"
      >
        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
          <div className="flex-1 min-w-0 w-full">
            <div className="top-bar-container mb-2">
              <div className="top-bar h-1 w-12 bg-gradient-to-r from-[var(--primary-color)] to-transparent rounded-full"></div>
            </div>

            <h4 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 text-white">
              {skill.title}<span className="text-primary">.</span>
            </h4>

            <div className="mb-3 sm:mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium text-white">
                  Intermediate Level
                </span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  className="text-xs sm:text-sm font-bold text-white"
                >
                  {skill.percentage}%
                </motion.span>
              </div>

              <div className="progress-container">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.percentage}%` } : {}}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                  className="progress-bar"
                />
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 text-white/80">
              {skill.description}
            </p>

            {skill.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {skill.tags.map((tag, tagIndex) => (
                  <motion.span
                    key={tagIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.6 + tagIndex * 0.05 }}
                    className="inline-block px-6 sm:px-4 py-1 sm:py-1 bg-[var(--primary-color)]/10 border border-[var(--primary-color)]/30 rounded-full text-xs font-medium text-white hover:text-green-400 hover:bg-[var(--primary-color)]/20 hover:border-[var(--primary-color)]/50 hover:translate-y-[-2px] transition-all duration-300 about-skill-tag-capsule cursor-pointer"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="about" className="technical-skills-section py-8 sm:py-12 md:py-24 relative overflow-hidden">
      <AnimatedLines variant="about" speed={0.6} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 flex flex-col">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white flex flex-wrap items-start justify-start gap-x-2"
          >
            <ScrollFloatText
              segments={[
                { text: "About" },
                { text: "Me", className: "text-primary" },
                { text: ".", className: "text-white" },
              ]}
            />
          </motion.h2>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white">
            <ScrollReveal delay={0.2}>
              Passionate Frontend Developer Crafting Beautiful, Responsive Web Experiences with Modern Technologies.
            </ScrollReveal>
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="py-4 sm:py-6 md:py-8 lg:py-0 pt-0 sm:pt-0 md:pt-0 lg:pt-0">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 sm:gap-8 lg:gap-12 technical-skills-custom-box pb-10">
              
              {/* Left Side - About & What Sets Me Apart */}
              <div ref={leftColumnRef} className="left-column w-full lg:w-1/2">
                <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
                  
                  {/* About Section */}
                  <div className="w-full">
                    <div className="space-y-6 sm:space-y-8 text-base sm:text-lg leading-relaxed px-2 sm:px-0"
                      style={{ color: "var(--text-color)" }}>
                      <div className="py-4 mb-6 text-center sm:text-left">
                        <h2 className="text-xl sm:text-3xl font-bold mb-0 text-white flex flex-wrap items-center justify-start sm:justify-start gap-x-2">
                          <ScrollFloatText
                            segments={[
                              { text: "My" },
                              { text: "Journey", className: "text-primary" },
                              { text: ".", className: "text-white" },
                            ]}
                          />
                        </h2>
                      </div>

                    <div className="space-y-6 text-white/90 !mt-3">
                      <ScrollRevealBlock delay={0}>
                        <p>
                          As a <span className="font-semibold text-primary">Front-End Web Designer</span>, I specialize in creating clean, responsive interfaces that deliver exceptional user experiences across all devices.
                        </p>
                      </ScrollRevealBlock>

                      <ScrollRevealBlock delay={0.05}>
                        <p>
                          My professional experience began as a <span className="font-semibold text-primary">Front-End Intern</span> at 
                          <span className="font-semibold text-primary"> Cybernest</span> in 2024, where I collaborated on real-world projects and honed my development skills.
                        </p>
                      </ScrollRevealBlock>

                      <ScrollRevealBlock delay={0.1}>
                        <p>
                          I've delivered high-quality solutions for notable projects including <span className="font-semibold text-primary">Buoyant Health</span>, 
                          <span className="font-semibold text-primary"> Jokester</span>, and 
                          <span className="font-semibold text-primary"> Devstitch</span>, with expertise in transforming startup MVPs into polished digital products.
                        </p>
                      </ScrollRevealBlock>

                      <ScrollRevealBlock delay={0.15}>
                        <p>
                          Currently seeking opportunities to contribute to innovative companies while expanding my freelance practice, helping clients transform their vision into functional, user-centric web applications.
                        </p>
                      </ScrollRevealBlock>
                    </div>
                    </div>
                  </div>

                  {/* Section Divider */}
                  <div className="h-0.5 bg-gradient-to-r from-primary via-primary/20 to-primary animate-gradient-x opacity-30"></div>

                  {/* What Makes Me Stand Out */}
                  <div className="w-full text-center sm:text-left">
                    <h3 className="text-xl sm:text-2xl font-bold mb-8 md:mb-10 text-white flex flex-wrap items-center justify-center sm:justify-start gap-x-2">
                      <ScrollFloatText
                        segments={[
                          { text: "What Makes Me Stan" },
                          { text: "d Out", className: "text-primary" },
                          { text: ".", className: "text-white" },
                        ]}
                      />
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      {standoutFeatures.map((feature, index) => (
                        <motion.div
                          key={feature.id}
                          initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
                          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          viewport={{ once: false, margin: "0px 0px -40px 0px" }}
                          transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                          className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group cursor-pointer"
                        >
                          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                            <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">{feature.id}</span>
                            <div>
                              <p className="font-semibold text-base text-white">
                                {feature.title}
                              </p>
                              <p className="text-sm mt-1 text-white/90">
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Skills Cards */}
              <div ref={rightColumnRef} className="right-column w-full lg:w-1/2 flex flex-col relative overflow-hidden lg:h-full mt-12 lg:mt-0">
                <div className="sticky top-0 z-10 py-4 mb-6 text-center sm:text-left">
                  <h3 className="text-xl sm:text-3xl font-bold text-white flex flex-wrap items-center justify-start sm:justify-start gap-x-2">
                    <ScrollFloatText
                      segments={[
                        { text: "Technical" },
                        { text: "Expertise", className: "text-primary" },
                        { text: ".", className: "text-white" },
                      ]}
                    />
                  </h3>
                </div>
                <div className="scroll-content flex-1 overflow-y-auto pr-2 scrollbar-hide rounded-2xl">
                  <div className="flex flex-col gap-4 sm:gap-6 pb-4 mt-3">
                    {skills.map((skill, index) => (
                      <SkillCard key={index} skill={skill} index={index} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient fade overlay for the scroll area */}
      <style>{`
        .right-column::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60px;
          background: linear-gradient(to top, var(--background, #0a0a0a), transparent);
          pointer-events: none;
          z-index: 5;
        }
      `}</style>
    </section>
  );
}