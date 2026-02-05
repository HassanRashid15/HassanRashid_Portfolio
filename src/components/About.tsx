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

  useEffect(() => {
    const adjustColumnHeights = () => {
      const leftColumn = document.querySelector('.left-column');
      const rightColumn = document.querySelector('.right-column');
      // Add height adjustment logic here if needed
    };

    window.addEventListener('resize', adjustColumnHeights);
    adjustColumnHeights();

    return () => window.removeEventListener('resize', adjustColumnHeights);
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
          {/* Icon - Hidden as per original comment */}
          {/* <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gradient-to-br from-[var(--primary-color)]/10 to-[var(--primary-color)]/5 rounded-lg sm:rounded-xl text-xl sm:text-2xl flex-shrink-0">
            {skill.icon}
          </div> */}
          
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
    <section className="technical-skills-section py-8 sm:py-12 md:py-16 md:pt-0">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-full mx-auto relative">
          <div className="p-4 sm:p-6 md:p-8 lg:p-12 pt-0 sm:pt-0 md:pt-0 lg:pt-0 px-0">
            <div className="flex gap-6 sm:gap-8 lg:gap-12 technical-skills-custom-box pb-10">

              {/* Left Side - About & What Sets Me Apart */}
              <div className="left-column w-full lg:w-1/2 h-full">
                <div className="flex flex-col gap-6 sm:gap-8 h-full">
                  {/* About Section */}
                  <div>
                    <div className="space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed px-2 sm:px-0"
                         style={{ color: "var(--text-color)" }}>
                      <div className="mb-8 sm:mb-10 md:mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-0 px-2 sm:px-0"
                            style={{ color: "var(--text-color)" }}>
                          My Journey<span className="text-primary">.</span>
                        </h2>
                      </div>

                      {/* New First Paragraph */}
                      <p>
                        I began my professional journey as a <span
                          className="font-semibold"
                          style={{ color: "var(--primary-color)" }}>Front-End
                          Intern</span>
                        in
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>2024</span> at
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>Cybernest</span>,
                        where
                        I gained hands-on experience working on real-world projects.
                        During my internship, I strengthened my foundation in
                        front-end
                        development, improved my problem-solving skills, and learned
                        how
                        to collaborate effectively within a professional development
                        team.
                      </p>

                      <p>
                        I'm a passionate <span className="font-semibold"
                                              style={{ color: "var(--primary-color)" }}>Front-End Web
                          Designer</span> focused on crafting visually appealing,
                        responsive, and user-friendly digital experiences. I enjoy
                        creating clean, modern interfaces that adapt seamlessly
                        across
                        devices while continuously improving my design and
                        development
                        skills.
                      </p>

                      <p>
                        I have worked on projects such as
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>Buoyant
                          Health</span>,
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>Jokester</span>,
                        and
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>Devstitch</span>,
                        where
                        I applied modern design principles, responsive layouts, and
                        attention to detail to deliver high-quality front-end
                        solutions.
                      </p>

                      <p>
                        During my experience as a <span className="font-semibold"
                                                      style={{ color: "var(--primary-color)" }}>Junior Front-End
                          Developer</span>, I contributed to internal company
                        projects
                        as a front-end designer. This experience helped me
                        strengthen my
                        understanding of team collaboration, task coordination, and
                        consistently meeting project deadlines while maintaining
                        design
                        quality.
                      </p>

                      <p>
                        Currently, I am seeking opportunities to <span
                          className="font-semibold"
                          style={{ color: "var(--primary-color)" }}>work with
                          companies</span> to further grow my skills and gain
                        real-world experience. Alongside this, I am also starting my
                        <span className="font-semibold"
                              style={{ color: "var(--primary-color)" }}>freelancing
                          journey</span>, collaborating with individuals and small
                        businesses to turn ideas into responsive, engaging, and
                        functional web experiences.
                      </p>

                    </div>

                  </div>

                  {/* Section Divider */}
                  <div
                    className="h-0.5 bg-gradient-to-r from-[var(--primary-color)] via-transparent to-[var(--primary-color)] animate-gradient-x">
                  </div>

                  {/* What Makes Me Stand Out */}
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl md:text-xl lg:text-2xl font-bold mb-6 sm:mb-8 px-2 sm:px-0"
                        style={{ color: "var(--text-color)" }}>
                      What Makes Me Stand Out<span
                        style={{ color: "var(--primary-color)" }}>.</span>
                    </h3>

                    <div
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mx-2 sm:mx-0">
                      {/* Card 1 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>Web Design
                              Principles</p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Modern UI
                              layouts
                              and design standards</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 2 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>Responsive
                              Design
                            </p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Mobile-first
                              approach for all devices</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 3 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>CSS Frameworks
                            </p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Tailwind CSS &
                              Bootstrap expertise</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 4 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>Pixel Perfect
                            </p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Cross-browser
                              compatibility focus</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 5 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>Team
                              Collaboration
                            </p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Effective
                              coordination & communication</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 6 */}
                      <div
                        className="p-4 sm:p-5 rounded-xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px] card-custombox">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-primary font-bold text-2xl flex-shrink-0">●</span>
                          <div>
                            <p className="font-medium"
                               style={{ color: "var(--text-color)" }}>Deadline
                              Driven
                            </p>
                            <p className="text-xs sm:text-sm mt-1"
                               style={{ color: "var(--text-color)" }}>Consistent
                              project
                              completion track record</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side - Skills Cards */}
              <div className="right-column w-full lg:w-1/2 h-full flex flex-col">
                <h3 className="text-xl sm:text-2xl md:text-xl lg:text-2xl font-bold mb-6 sm:mb-8 px-2 sm:px-0"
                    style={{ color: "var(--text-color)" }}>
                  Technical Expertise<span style={{ color: "var(--primary-color)" }}>.</span>
                </h3>
                <div className="scrollbar-hidden flex flex-col gap-4 sm:gap-6 flex-1 pb-2">
                  {skills.map((skill, index) => (
                    <SkillCard key={index} skill={skill} index={index} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
