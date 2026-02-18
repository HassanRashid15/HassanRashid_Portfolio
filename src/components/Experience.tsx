import { useEffect, useRef, useState } from 'react';

export function Experience() {
  const progressLineRef = useRef(null);
  const experienceSectionRef = useRef(null);
  const experienceItemsRef = useRef([]);
  const tickingRef = useRef(false);
  const observerRef = useRef(null);
  const number01Ref = useRef(null);
  const [is01Transparent, setIs01Transparent] = useState(false);

  // Add item to experienceItemsRef
  const addToRefs = (el) => {
    if (el && !experienceItemsRef.current.includes(el)) {
      experienceItemsRef.current.push(el);
    }
  };

  // Update progress line
  const updateProgressLine = () => {
    const progressLine = progressLineRef.current;
    const experienceItems = experienceItemsRef.current;

    if (!progressLine || experienceItems.length === 0) return;

    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;

    // Get the first and last experience items
    const firstItem = experienceItems[0];
    const lastItem = experienceItems[experienceItems.length - 1];

    const firstItemRect = firstItem.getBoundingClientRect();
    const lastItemRect = lastItem.getBoundingClientRect();

    const firstItemTop = firstItemRect.top + scrolled;
    const lastItemBottom = lastItemRect.bottom + scrolled;

    // Calculate the actual content height
    const contentStart = firstItemTop - windowHeight * 0.5;
    const contentEnd = lastItemBottom - windowHeight * 0.5;
    const contentHeight = lastItemBottom - firstItemTop;

    // Calculate progress through the content area
    let progress = 0;

    if (scrolled >= contentStart && scrolled <= contentEnd) {
      progress = (scrolled - contentStart) / (contentEnd - contentStart);
    } else if (scrolled > contentEnd) {
      progress = 1;
    }

    // Apply the progress to the line height with smooth transition
    const currentHeight = Math.max(0, Math.min(contentHeight, contentHeight * progress));

    if (progressLine) {
      progressLine.style.height = `${currentHeight}px`;
      progressLine.style.transition = 'height 0.1s ease-out';
    }
  };

  // Throttled scroll handler
  const handleScroll = () => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => {
        updateProgressLine();
        tickingRef.current = false;
      });
      tickingRef.current = true;
    }
  };

  // Handle resize
  const handleResize = () => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => {
        updateProgressLine();
        tickingRef.current = false;
      });
      tickingRef.current = true;
    }
  };

  // Initialize progress line animation
  useEffect(() => {
    // Set up Intersection Observer to detect when experience section is visible
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Only set up listeners when section is visible
          window.addEventListener('scroll', handleScroll, { passive: true });
          window.addEventListener('resize', handleResize, { passive: true });
          // Initial update
          updateProgressLine();
        } else {
          // Remove listeners when section is not visible
          window.removeEventListener('scroll', handleScroll);
          window.removeEventListener('resize', handleResize);
        }
      },
      { threshold: 0.1 }
    );

    // Set up observer for "01" element transparency
    const number01Observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIs01Transparent(true);
        } else {
          setIs01Transparent(false);
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    // Set up MutationObserver for DOM changes
    observerRef.current = new MutationObserver(() => {
      if (!tickingRef.current) {
        requestAnimationFrame(() => {
          updateProgressLine();
          tickingRef.current = false;
        });
      }
      tickingRef.current = true;
    });

    if (experienceSectionRef.current) {
      intersectionObserver.observe(experienceSectionRef.current);
      observerRef.current.observe(experienceSectionRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }

    if (number01Ref.current) {
      number01Observer.observe(number01Ref.current);
    }

    // Cleanup
    return () => {
      intersectionObserver.disconnect();
      number01Observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Re-run when experience items change - using a more stable dependency
  useEffect(() => {
    // Update immediately without delay for smoother animation
    updateProgressLine();
  }, [experienceItemsRef]);

  // Helper functions (for debugging if needed)
  const refreshProgressLine = () => {
    updateProgressLine();
  };

  const debugProgressLine = () => {
    const progressLine = progressLineRef.current;
    const experienceItems = experienceItemsRef.current;

    if (!progressLine) {
      return;
    }

    if (experienceItems.length === 0) {
      return;
    }

    const firstItem = experienceItems[0];
    const lastItem = experienceItems[experienceItems.length - 1];

    const firstItemRect = firstItem.getBoundingClientRect();
    const lastItemRect = lastItem.getBoundingClientRect();

    const scrolled = window.pageYOffset;
    const firstItemTop = firstItemRect.top + scrolled;
    const lastItemBottom = lastItemRect.bottom + scrolled;
    const contentHeight = lastItemBottom - firstItemTop;
  };

  return (
    <section
      id="experience"
      ref={experienceSectionRef}
      className="py-20 min-h-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-start" style={{ color: 'hsl(var(--foreground))' }}>
            My Experience<span className="text-primary">.</span>
          </h2>
        </div>

        {/* Continuous vertical line with dynamic height adjustment */}
        <div className="relative">
          <div
            className="absolute left-8 top-0 w-1"
            style={{ height: '100%', backgroundColor: 'hsl(var(--border))' }}
          ></div>
          <div
            id="progress-line"
            ref={progressLineRef}
            className="absolute left-8 top-0 w-1 h-0 transition-all duration-300 ease-out"
            style={{ backgroundColor: 'hsl(var(--primary))' }}
          ></div>

          <div className="space-y-20 pl-20">
            {/* Experience 1 */}
            <div
              className="experience-item"
              ref={addToRefs}
            >
              <div className="flex items-start space-x-8">
                <div className="flex-shrink-0 -ml-20 relative">
                  <div
                    ref={number01Ref}
                    className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none relative z-10 px-2 transition-all duration-500 ease-out"
                    style={{ 
                      color: 'hsl(var(--foreground))', 
                      backgroundColor: is01Transparent ? 'transparent' : 'hsl(var(--background))'
                    }}
                  >
                    01
                  </div>
                </div>
                <div className="flex-1 mt-3 ml-0 sm:ml-4 experience-item-content-custom">
                  <div className="mb-4">
                    <div className="flex items-center justify-between flex-wrap">
                      <div>
                        <h3 className="text-xl font-semibold text-primary mb-2">Jr Frontend Developer</h3>
                        <h4 className="text-3xl font-bold flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                          {/* <img src={cybernestLogo} alt="CyberNest Icon" className="w-11 h-11 mr-1" /> */}
                          CyberNest<span className="text-primary text-4xl">.</span>
                        </h4>
                      </div>
                      <div className="flex items-end flex-col gap-1">
                        <h2 className="text-sm mt-2 font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          October 2023 - October 2024
                        </h2>
                        <h2
                          className="text-sm mt-2 px-8 py-1 rounded-full font-bold"
                          style={{ backgroundColor: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))' }}
                        >
                          1 year
                        </h2>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="leading-10 text-lg" style={{ color: 'hsl(var(--foreground))' }}>
                      I began my professional journey at <span className="text-primary font-semibold">CyberNest</span> as a
                      <span className="text-primary font-semibold"> Frontend Intern</span>, where I quickly adapted to real-world projects
                      and development workflows. Through dedication, consistency, and continuous learning, I was promoted to
                      <span className="text-primary font-semibold"> Junior Frontend Developer</span>. During this time, I gained hands-on
                      experience in building responsive and visually polished web applications while applying
                      <span className="text-primary font-semibold"> frontend tools</span>,
                      <span className="text-primary font-semibold"> modern UI frameworks</span>, and
                      <span className="text-primary font-semibold"> best coding practices</span>.
                      Working under the mentorship of experienced seniors, I developed a strong understanding of
                      <span className="text-primary font-semibold"> design accuracy</span>,
                      <span className="text-primary font-semibold"> cross-browser compatibility</span>, and
                      <span className="text-primary font-semibold"> performance optimization</span>.
                      I also incorporated <span className="text-primary font-semibold">AI-powered tools</span> to streamline tasks
                      and improve efficiency. Alongside this, I actively continued
                      <span className="text-primary font-semibold"> learning JavaScript</span> to strengthen my ability to
                      build more dynamic, interactive, and user-friendly applications,
                      which significantly contributed to my professional growth at CyberNest.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div
              className="experience-item"
              ref={addToRefs}
            >
              <div className="flex items-start space-x-8">
                <div className="flex-shrink-0 -ml-20 relative">
                  <div
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none relative z-10 px-2"
                    style={{ color: 'hsl(var(--foreground))', backgroundColor: 'hsl(var(--background))' }}
                  >
                    02
                  </div>
                </div>
                <div className="flex-1 mt-3 ml-0 sm:ml-4 experience-item-content-custom">
                  <div className="mb-4">
                    <div className="flex items-center justify-between flex-wrap">
                      <div>
                        <h3 className="text-lg font-semibold text-primary mb-2">Jr Frontend Developer</h3>
                        <h4 className="text-3xl font-bold flex items-center" style={{ color: 'hsl(var(--foreground))' }}>
                          {/* <img src={devstitchLogo} alt="DevStitch Icon" className="w-10 h-10 mr-1" /> */}
                          DevStitch<span className="text-primary text-4xl">.</span>
                        </h4>
                      </div>
                      <div className="flex items-end flex-col experience-item-year-custom">
                        <h2 className="text-sm font-semibold mt-2" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          October 2024
                        </h2>
                        <div
                          className="text-sm mt-2 px-8 py-1 rounded-full font-bold"
                          style={{ backgroundColor: 'hsl(var(--secondary))', color: 'hsl(var(--foreground))' }}
                        >
                          Present
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="leading-10 text-lg" style={{ color: 'hsl(var(--foreground))' }}>
                      Currently working as a <span className="text-primary font-semibold">Junior Frontend Developer</span> at
                      <span className="text-primary font-semibold"> DevStitch</span>, where I specialize in converting complex
                      <span className="text-primary font-semibold"> Figma designs</span> into pixel-perfect, fully responsive web interfaces
                      with a strong emphasis on <span className="text-primary font-semibold">cross-browser</span> and
                      <span className="text-primary font-semibold"> cross-device compatibility</span>.
                      My responsibilities include
                      <span className="text-primary font-semibold"> debugging</span> and refining UI components to ensure seamless user
                      experiences and maintaining visually polished designs that align with professional standards.
                      With a sharp eye for <span className="text-primary font-semibold">design accuracy</span> and
                      <span className="text-primary font-semibold"> attention to detail</span>, I collaborate closely with designers and
                      developers to uphold high-quality <span className="text-primary font-semibold">UI/UX standards</span> across all
                      projects. I also utilize <span className="text-primary font-semibold">modern frontend tools</span> and
                      <span className="text-primary font-semibold"> AI-powered technologies</span> to accelerate development, improve
                      productivity, and deliver <span className="text-primary font-semibold">scalable, maintainable, and performance-optimized solutions</span>. Additionally, I am actively
                      <span className="text-primary font-semibold"> learning JavaScript</span> to strengthen my technical foundation and
                      expand my ability to build <span className="text-primary font-semibold">dynamic, interactive user experiences</span>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}