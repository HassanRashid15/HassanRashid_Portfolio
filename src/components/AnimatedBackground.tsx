import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function AnimatedBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large primary blob */}
      <motion.div
        style={{ y: y1, willChange: "transform" }}
        animate={{
          x: [0, 150, -80, 0],
          y: [0, -100, 60, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[5%] left-[5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"
      />

      {/* Accent blob */}
      <motion.div
        style={{ y: y2, willChange: "transform" }}
        animate={{
          x: [0, -100, 120, 0],
          y: [0, 150, -80, 0],
          scale: [1, 0.85, 1.1, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[10%] right-[5%] w-[450px] h-[450px] bg-accent/18 rounded-full blur-[90px]"
      />

      {/* Center glow */}
      <motion.div
        style={{ y: y3, willChange: "transform" }}
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -60, 80, 0],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[30%] left-[30%] w-[600px] h-[600px] bg-primary/12 rounded-full blur-[120px]"
      />

      {/* Wandering blob 1 */}
      <motion.div
        style={{ willChange: "transform" }}
        animate={{
          x: [0, 200, -150, 100, 0],
          y: [0, -120, 180, -60, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[50%] left-[15%] w-[280px] h-[280px] bg-accent/15 rounded-full blur-[70px]"
      />

      {/* Wandering blob 2 */}
      <motion.div
        style={{ willChange: "transform" }}
        animate={{
          x: [0, -180, 220, -100, 0],
          y: [0, 160, -120, 200, 0],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[20%] right-[20%] w-[320px] h-[320px] bg-primary/15 rounded-full blur-[80px]"
      />

      {/* Wandering blob 3 */}
      <motion.div
        style={{ willChange: "transform" }}
        animate={{
          x: [0, 120, -200, 80, 0],
          y: [0, -80, 140, -160, 0],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[65%] right-[35%] w-[240px] h-[240px] bg-accent/12 rounded-full blur-[65px]"
      />

      {/* Pulsing orbs */}
      <motion.div
        style={{ willChange: "transform, opacity" }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.3, 1],
          x: [0, 100, -80, 0],
          y: [0, -80, 100, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[25%] left-[60%] w-8 h-8 bg-primary rounded-full blur-md"
      />

      <motion.div
        style={{ willChange: "transform, opacity" }}
        animate={{
          opacity: [0.25, 0.55, 0.25],
          scale: [1, 1.4, 1],
          x: [0, -120, 80, 0],
          y: [0, 100, -120, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
          delay: 2,
        }}
        className="absolute top-[60%] left-[75%] w-6 h-6 bg-accent rounded-full blur-md"
      />

      <motion.div
        style={{ willChange: "transform, opacity" }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.2, 1],
          x: [0, 140, -100, 0],
          y: [0, -100, 80, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          delay: 4,
        }}
        className="absolute top-[45%] left-[12%] w-5 h-5 bg-primary rounded-full blur-sm"
      />

      {/* Corner gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-primary/10 to-transparent blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-accent/10 to-transparent blur-[100px]" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{ 
            willChange: "transform, opacity",
            left: `${10 + i * 15}%`,
            top: `${55 + (i % 3) * 10}%`,
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * 60, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "linear",
            delay: i * 1.5,
          }}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
        />
      ))}
    </div>
  );
}
