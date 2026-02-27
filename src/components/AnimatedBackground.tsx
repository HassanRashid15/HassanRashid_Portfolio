"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function AnimatedBackground() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Delay background animation to prioritize main content
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observerRef.current.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timer);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  if (!isLoaded) {
    return <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0" />;
  }

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {isVisible && (
        <>
          {/* Primary wandering blobs - reduced opacity and blur for softer look */}
          <motion.div
            className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/20 rounded-full blur-[120px] md:blur-[140px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["-10vw", "60vw", "40vw", "-5vw", "-10vw"],
              y: ["-10vh", "30vh", "70vh", "50vh", "-10vh"],
            }}
            transition={{
              duration: 45,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-accent/15 rounded-full blur-[110px] md:blur-[130px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["80vw", "20vw", "-5vw", "50vw", "80vw"],
              y: ["60vh", "80vh", "30vh", "-5vh", "60vh"],
            }}
            transition={{
              duration: 55,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-primary/18 rounded-full blur-[115px] md:blur-[135px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["30vw", "70vw", "90vw", "10vw", "30vw"],
              y: ["80vh", "20vh", "60vh", "40vh", "80vh"],
            }}
            transition={{
              duration: 50,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Secondary orbiting blobs - softer and more subtle */}
          <motion.div
            className="absolute w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-accent/12 rounded-full blur-[100px] md:blur-[120px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["20vw", "70vw", "50vw", "10vw", "20vw"],
              y: ["10vh", "40vh", "80vh", "50vh", "10vh"],
              scale: [1, 1.02, 0.99, 1.01, 1],
            }}
            transition={{
              duration: 40,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute w-[200px] md:w:[300px] h-[200px] md:h:[300px] bg-primary/12 rounded-full blur-[90px] md:blur-[110px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["60vw", "10vw", "40vw", "80vw", "60vw"],
              y: ["70vh", "20vh", "50vh", "10vh", "70vh"],
              scale: [1.01, 0.99, 1.02, 1, 1.01],
            }}
            transition={{
              duration: 35,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Pulsing glow points - much more subtle */}
          <motion.div
            className="absolute w-[150px] md:w-[200px] h-[150px] md:h-[200px] bg-primary/15 rounded-full blur-[80px] md:blur-[100px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: ["25vw", "45vw", "15vw", "55vw", "25vw"],
              y: ["25vh", "55vh", "75vh", "35vh", "25vh"],
              opacity: [0.15, 0.2, 0.18, 0.22, 0.15],
              scale: [1, 1.02, 0.99, 1.01, 1],
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Corner gradients - very subtle */}
          <motion.div
            className="absolute top-0 right-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-gradient-to-bl from-primary/8 to-transparent blur-[120px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: [0, 20, -15, 0],
              y: [0, -15, 12, 0],
              opacity: [0.08, 0.12, 0.1, 0.08],
            }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-gradient-to-tr from-accent/6 to-transparent blur-[120px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: [0, -20, 15, 0],
              y: [0, 20, -15, 0],
              opacity: [0.06, 0.1, 0.08, 0.06],
            }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
        </>
      )}
    </div>
  );
}
