import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function Experience() {
  const progressLineRef = useRef(null);
  const experienceSectionRef = useRef(null);
  const experienceItemsRef = useRef<HTMLDivElement[]>([]);
  const tickingRef = useRef(false);
  const observerRef = useRef<MutationObserver | null>(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !experienceItemsRef.current.includes(el)) {
      experienceItemsRef.current.push(el);
    }
  };

  const updateProgressLine = () => {
    const progressLine = progressLineRef.current as HTMLDivElement | null;
    const experienceItems = experienceItemsRef.current;
    
    if (!progressLine || experienceItems.length === 0) return;
    
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    const firstItem = experienceItems[0];
    const lastItem = experienceItems[experienceItems.length - 1];
    
    const firstItemRect = firstItem.getBoundingClientRect();
    const lastItemRect = lastItem.getBoundingClientRect();
    
    const firstItemTop = firstItemRect.top + scrolled;
    const lastItemBottom = lastItemRect.bottom + scrolled;
    
    const contentStart = firstItemTop - windowHeight * 0.5;
    const contentEnd = lastItemBottom - windowHeight * 0.5;
    const contentHeight = lastItemBottom - firstItemTop;
    
    let progress = 0;
    
    if (scrolled >= contentStart && scrolled <= contentEnd) {
      progress = (scrolled - contentStart) / (contentEnd - contentStart);
    } else if (scrolled > contentEnd) {
      progress = 1;
    }
    
    const currentHeight = Math.max(0, Math.min(contentHeight, contentHeight * progress));
    
    if (progressLine) {
      progressLine.style.height = `${currentHeight}px`;
    }
  };

  const handleScroll = () => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => {
        updateProgressLine();
        tickingRef.current = false;
      });
      tickingRef.current = true;
    }
  };

  const handleResize = () => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => {
        updateProgressLine();
        tickingRef.current = false;
      });
      tickingRef.current = true;
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    observerRef.current = new MutationObserver(() => {
      if (!tickingRef.current) {
        requestAnimationFrame(() => {
          updateProgressLine();
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    });
    
    if (experienceSectionRef.current) {
      observerRef.current.observe(experienceSectionRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }
    
    const timer1 = setTimeout(() => updateProgressLine(), 100);
    const timer2 = setTimeout(() => updateProgressLine(), 200);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (observerRef.current) observerRef.current.disconnect();
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => updateProgressLine(), 300);
    return () => clearTimeout(timer);
  }, [experienceItemsRef.current.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "backOut" as const,
      },
    },
  };

  return (
    <section 
      id="experience-section" 
      ref={(el) => {
        experienceSectionRef.current = el;
        sectionRef.current = el;
      }}
      className="py-20 min-h-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <p className="text-primary font-mono text-sm md:text-base font-semibold">03. Career</p>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-start"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{color: 'hsl(var(--foreground))'}}
          >
            My <span className="text-gradient glow-text">Experience</span><span className="text-primary">.</span>
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div 
            className="absolute left-8 top-0 w-1"
            style={{height: '100%', backgroundColor: 'hsl(var(--border))'}}
          />
          <motion.div 
            id="progress-line"
            ref={progressLineRef}
            className="absolute left-8 top-0 w-1 h-0 transition-all duration-300 ease-out"
            style={{backgroundColor: 'hsl(var(--primary))'}}
          />

          <motion.div 
            className="space-y-20 pl-20"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Experience 1 */}
            <motion.div 
              className="experience-item"
              ref={addToRefs}
              variants={itemVariants}
            >
              <div className="flex items-start space-x-8">
                <motion.div 
                  className="flex-shrink-0 -ml-20 relative"
                  variants={numberVariants}
                >
                  <motion.div 
                    className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none relative z-10 px-2"
                    style={{color: 'hsl(var(--foreground))', backgroundColor: 'hsl(var(--background))'}}
                    whileHover={{ scale: 1.1, color: 'hsl(var(--primary))' }}
                    transition={{ duration: 0.3 }}
                  >
                    01
                  </motion.div>
                </motion.div>
                <motion.div 
                  className="flex-1 mt-3 ml-0 sm:ml-4 experience-item-content-custom"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <motion.div 
                    className="mb-4 glass-card rounded-2xl p-6"
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 60px hsl(var(--glow-color))" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between flex-wrap">
                      <div>
                        <motion.h3 
                          className="text-xl font-semibold text-primary mb-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 }}
                        >
                          Jr Frontend Developer
                        </motion.h3>
                        <motion.h4 
                          className="text-3xl font-bold flex items-center"
                          style={{color: 'hsl(var(--foreground))'}}
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.6 }}
                        >
                          CyberNest<span className="text-primary text-4xl">.</span>
                        </motion.h4>
                      </div>
                      <motion.div 
                        className="flex items-end flex-col gap-1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.7 }}
                      >
                        <h2 className="text-sm mt-2 font-semibold" style={{color: 'hsl(var(--muted-foreground))'}}>
                          October 2023 - October 2024
                        </h2>
                        <motion.h2 
                          className="text-sm mt-2 px-8 py-1 rounded-full font-bold"
                          style={{backgroundColor: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))'}}
                          whileHover={{ scale: 1.05, backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                        >
                          1 year
                        </motion.h2>
                      </motion.div>
                    </div>
                    <motion.div 
                      className="space-y-4 mt-6"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.8 }}
                    >
                      <p className="leading-8 text-lg" style={{color: 'hsl(var(--foreground))'}}>
                        I began my professional journey at <span className="text-primary font-semibold">CyberNest</span> as a
                        <span className="text-primary font-semibold"> Frontend Intern</span>, where I quickly adapted to real-world projects
                        and development workflows. Through dedication, consistency, and continuous learning, I was promoted to
                        <span className="text-primary font-semibold"> Junior Frontend Developer</span>.
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Experience 2 */}
            <motion.div 
              className="experience-item"
              ref={addToRefs}
              variants={itemVariants}
            >
              <div className="flex items-start space-x-8">
                <motion.div 
                  className="flex-shrink-0 -ml-20 relative"
                  variants={numberVariants}
                >
                  <motion.div 
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none relative z-10 px-2"
                    style={{color: 'hsl(var(--foreground))', backgroundColor: 'hsl(var(--background))'}}
                    whileHover={{ scale: 1.1, color: 'hsl(var(--primary))' }}
                    transition={{ duration: 0.3 }}
                  >
                    02
                  </motion.div>
                </motion.div>
                <motion.div 
                  className="flex-1 mt-3 ml-0 sm:ml-4 experience-item-content-custom"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <motion.div 
                    className="mb-4 glass-card rounded-2xl p-6"
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 60px hsl(var(--glow-color))" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between flex-wrap">
                      <div>
                        <motion.h3 
                          className="text-lg font-semibold text-primary mb-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.7 }}
                        >
                          Jr Frontend Developer
                        </motion.h3>
                        <motion.h4 
                          className="text-3xl font-bold flex items-center"
                          style={{color: 'hsl(var(--foreground))'}}
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: 0.8 }}
                        >
                          DevStitch<span className="text-primary text-4xl">.</span>
                        </motion.h4>
                      </div>
                      <motion.div 
                        className="flex items-end flex-col experience-item-year-custom"
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.9 }}
                      >
                        <h2 className="text-sm font-semibold mt-2" style={{color: 'hsl(var(--muted-foreground))'}}>
                          October 2024
                        </h2>
                        <motion.div 
                          className="text-sm mt-2 px-8 py-1 rounded-full font-bold"
                          style={{backgroundColor: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))'}}
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          Present
                        </motion.div>
                      </motion.div>
                    </div>
                    <motion.div 
                      className="space-y-4 mt-6"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ delay: 1 }}
                    >
                      <p className="leading-8 text-lg" style={{color: 'hsl(var(--foreground))'}}>
                        Currently working as a <span className="text-primary font-semibold">Junior Frontend Developer</span> at
                        <span className="text-primary font-semibold"> DevStitch</span>, where I specialize in converting complex
                        <span className="text-primary font-semibold"> Figma designs</span> into pixel-perfect, fully responsive web interfaces.
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
