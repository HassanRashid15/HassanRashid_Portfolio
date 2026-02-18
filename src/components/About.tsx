import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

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

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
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

    // Use ResizeObserver for more accurate tracking of content changes
    const observer = new ResizeObserver(() => {
      syncHeight();
    });

    observer.observe(leftColumn);

    // Initial sync and window resize listener
    syncHeight();
    window.addEventListener('resize', syncHeight);

    // Occasional check to ensure fonts/images didn't shift things without triggering ResizeObserver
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
    const isCardInView = useInView(cardRef, { once: true, margin: "-50px" });

    useEffect(() => {
      if (isCardInView) {
        setIsVisible(true);
      }
    }, [isCardInView]);

    return (
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isCardInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="skill-card bg-[var(--card-dark)] border border-gray-700 hover:border-[var(--primary-color)] hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(var(--primary-color-rgb),0.2)] transition-all duration-300 p-4 sm:p-5 md:p-6 cursor-pointer rounded-lg sm:rounded-xl relative technical-skill-boxes"
      >

        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">

          <div className="flex-1 min-w-0 w-full">
            <div className="top-bar-container mb-2">
              <div className="top-bar h-1 w-12 bg-gradient-to-r from-[var(--primary-color)] to-transparent rounded-full"></div>
            </div>

            <h4 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3" style={{ color: "var(--text-color)" }}>
              {skill.title}
            </h4>

            {/* Progress Section */}
            <div className="mb-3 sm:mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs sm:text-sm font-medium" style={{ color: "var(--text-color)" }}>
                  Proficiency
                </span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                  className="text-xs sm:text-sm font-bold text-primary"
                >
                  {skill.percentage}%
                </motion.span>
              </div>

              {/* Progress Bar Container */}
              <div className="progress-container">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${skill.percentage}%` } : {}}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                  className="progress-bar"
                />
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4" style={{ color: "var(--text-color)" }}>
              {skill.description}
            </p>

            {/* Tags - Responsive grid */}
            {skill.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {skill.tags.map((tag, tagIndex) => (
                  <motion.span
                    key={tagIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.6 + tagIndex * 0.05 }}
                    className="inline-block px-2 sm:px-2.5 py-1 sm:py-1.5 bg-[var(--primary-color)]/10 border border-[var(--primary-color)]/30 rounded-full text-xs font-medium text-blue-200 hover:bg-[var(--primary-color)]/20 hover:border-[var(--primary-color)]/50 hover:translate-y-[-2px] transition-all duration-300 about-skill-tag-capsule cursor-pointer"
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
    <section id="about" className="technical-skills-section py-8 sm:py-12 md:py-16 md:pt-0">

      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6"
            style={{ color: "var(--text-color)" }}
          >
            About <span className="text-primary">Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: "var(--text-color)" }}
          >
            Passionate frontend developer crafting beautiful, responsive web experiences with modern technologies
          </motion.p>
        </div>
        <div className="max-w-full mx-auto relative">
          <div className="p-4 sm:p-6 md:p-8 lg:p-12 pt-0 sm:pt-0 md:pt-0 lg:pt-0 px-0">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 sm:gap-8 lg:gap-12 technical-skills-custom-box pb-10">

              {/* Left Side - About & What Sets Me Apart */}
              <div ref={leftColumnRef} className="left-column w-full lg:w-1/2">
                <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
                  {/* About Section */}
                  <div className="w-full">
                    <div className="space-y-6 sm:space-y-8 text-base sm:text-lg leading-relaxed px-2 sm:px-0"
                      style={{ color: "var(--text-color)" }}>
                      <div className="mb-6 sm:mb-8 md:mb-10 text-center sm:text-left">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-0"
                          style={{ color: "var(--text-color)" }}>
                          My Journey<span className="text-primary">.</span>
                        </h2>
                      </div>

                      <div className="space-y-6 text-foreground/80">
                        <p>
                          I began my professional journey as a <span
                            className="font-semibold text-primary">Front-End
                            Intern</span> in <span className="font-semibold text-primary">2024</span> at <span className="font-semibold text-primary">Cybernest</span>,
                          where I gained hands-on experience working on real-world projects.
                          I strengthened my foundation in development and learned to collaborate effectively within professional teams.
                        </p>

                        <p>
                          I'm a passionate <span className="font-semibold text-primary">Front-End Web
                            Designer</span> focused on crafting visually appealing,
                          responsive, and user-friendly digital experiences. I enjoy
                          creating clean, modern interfaces that adapt seamlessly across devices.
                        </p>

                        <p>
                          I have worked on projects such as <span className="font-semibold text-primary">Buoyant Health</span>, <span className="font-semibold text-primary">Jokester</span>, and <span className="font-semibold text-primary">Devstitch</span>, where
                          I applied modern design principles and attention to detail to deliver high-quality front-end solutions.
                        </p>

                        <p>
                          Currently, I'm seeking opportunities to <span className="font-semibold text-primary">work with
                            companies</span> to further grow my skills. I am also starting my <span className="font-semibold text-primary">freelancing
                              journey</span>, collaborating with individuals to turn ideas into engaging web experiences.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section Divider */}
                  <div className="h-0.5 bg-gradient-to-r from-primary via-primary/20 to-primary animate-gradient-x opacity-30"></div>

                  {/* What Makes Me Stand Out */}
                  <div className="w-full text-center sm:text-left">
                    <h3 className="text-2xl sm:text-3xl font-bold mb-8 md:mb-10"
                      style={{ color: "var(--text-color)" }}>
                      What Makes Me Stand Out<span className="text-primary">.</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      {/* Card 1 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">01</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>Web Design Principles</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>Modern UI layouts and design standards for excellence</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 2 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">02</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>Responsive Design</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>Mobile-first approach optimized for all screen sizes</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 3 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">03</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>CSS Frameworks</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>Expertise in Tailwind CSS and Bootstrap development</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 4 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">04</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>Pixel Perfect</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>High attention to detail across multiple browsers</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 5 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">05</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>Team Collaboration</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>Effective coordination and clear communication habits</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 6 */}
                      <div className="p-5 rounded-2xl transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] card-custombox group">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                          <span className="text-primary font-bold text-3xl opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">06</span>
                          <div>
                            <p className="font-bold text-lg" style={{ color: "var(--text-color)" }}>Deadline Driven</p>
                            <p className="text-sm mt-1 opacity-70" style={{ color: "var(--text-color)" }}>Consistently meeting project completion milestones</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Skills Cards */}
              <div ref={rightColumnRef} className="right-column w-full lg:w-1/2 flex flex-col relative overflow-hidden lg:h-full mt-12 lg:mt-0">
                <div className="sticky top-0 z-10 bg-[var(--card-dark)]/90 backdrop-blur-md py-4 mb-6 text-center sm:text-left">
                  <h3 className="text-2xl sm:text-3xl font-bold"
                    style={{ color: "var(--text-color)" }}>
                    Technical Expertise<span className="text-primary">.</span>
                  </h3>
                </div>
                <div className="scroll-content flex-1 overflow-y-auto pr-2 scrollbar-hide">
                  <div className="flex flex-col gap-4 sm:gap-6 pb-4">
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
      <style jsx>{`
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