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
          {/* Primary wandering blobs - reduced blur and optimized */}
          <motion.div
            className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/30 rounded-full blur-[80px] md:blur-[100px]"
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
            className="absolute w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-accent/25 rounded-full blur-[70px] md:blur-[90px]"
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
            className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-primary/25 rounded-full blur-[75px] md:blur-[95px]"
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

          {/* Secondary orbiting blobs - simplified */}
          <motion.div
            className="absolute w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-accent/20 rounded-full blur-[60px] md:blur-[80px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["20vw", "70vw", "50vw", "10vw", "20vw"],
              y: ["10vh", "40vh", "80vh", "50vh", "10vh"],
              scale: [1, 1.05, 0.98, 1.02, 1],
            }}
            transition={{
              duration: 40,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute w-[200px] md:w:[300px] h-[200px] md:h-[300px] bg-primary/20 rounded-full blur-[50px] md:blur-[70px]"
            style={{ willChange: 'transform' }}
            animate={{
              x: ["60vw", "10vw", "40vw", "80vw", "60vw"],
              y: ["70vh", "20vh", "50vh", "10vh", "70vh"],
              scale: [1.02, 0.98, 1.05, 1, 1.02],
            }}
            transition={{
              duration: 35,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Pulsing glow points - reduced opacity */}
          <motion.div
            className="absolute w-[150px] md:w-[200px] h-[150px] md:h-[200px] bg-primary/30 rounded-full blur-[40px] md:blur-[60px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: ["25vw", "45vw", "15vw", "55vw", "25vw"],
              y: ["25vh", "55vh", "75vh", "35vh", "25vh"],
              opacity: [0.3, 0.4, 0.35, 0.45, 0.3],
              scale: [1, 1.05, 0.98, 1.02, 1],
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          {/* Corner gradients - simplified */}
          <motion.div
            className="absolute top-0 right-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-gradient-to-bl from-primary/15 to-transparent blur-[80px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -25, 20, 0],
              opacity: [0.15, 0.2, 0.18, 0.15],
            }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-gradient-to-tr from-accent/12 to-transparent blur-[80px]"
            style={{ willChange: 'transform, opacity' }}
            animate={{
              x: [0, -30, 20, 0],
              y: [0, 25, -20, 0],
              opacity: [0.12, 0.18, 0.15, 0.12],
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
