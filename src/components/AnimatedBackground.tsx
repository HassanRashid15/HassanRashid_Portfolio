import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function AnimatedBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  // Parallax transforms for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large primary blob - travels across screen */}
      <motion.div
        style={{ y: y1, x: x1 }}
        animate={{
          x: [0, 200, -100, 150, 0],
          y: [0, -150, 100, -50, 0],
          scale: [1, 1.3, 0.8, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[5%] left-[5%] w-[600px] h-[600px] bg-primary/15 rounded-full blur-[120px]"
      />

      {/* Accent blob - moves diagonally */}
      <motion.div
        style={{ y: y2, x: x2 }}
        animate={{
          x: [0, -150, 200, -80, 0],
          y: [0, 200, -100, 150, 0],
          scale: [1, 0.7, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-accent/15 rounded-full blur-[100px]"
      />

      {/* Center glow - pulses and moves */}
      <motion.div
        style={{ y: y3 }}
        animate={{
          x: [0, 100, -80, 60, 0],
          y: [0, -80, 120, -40, 0],
          opacity: [0.15, 0.3, 0.15],
          scale: [1, 1.4, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[30%] left-[30%] w-[700px] h-[700px] bg-primary/10 rounded-full blur-[150px]"
      />

      {/* Wandering blob 1 */}
      <motion.div
        animate={{
          x: [0, 300, -200, 400, -100, 0],
          y: [0, -200, 300, -100, 200, 0],
          scale: [1, 1.2, 0.8, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[50%] left-[10%] w-[300px] h-[300px] bg-accent/20 rounded-full blur-[80px]"
      />

      {/* Wandering blob 2 */}
      <motion.div
        animate={{
          x: [0, -250, 350, -150, 200, 0],
          y: [0, 250, -180, 300, -100, 0],
          scale: [1, 0.9, 1.3, 0.7, 1.1, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] right-[15%] w-[350px] h-[350px] bg-primary/18 rounded-full blur-[90px]"
      />

      {/* Wandering blob 3 */}
      <motion.div
        animate={{
          x: [0, 180, -280, 100, -200, 0],
          y: [0, -120, 200, -250, 80, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[70%] right-[30%] w-[250px] h-[250px] bg-accent/15 rounded-full blur-[70px]"
      />

      {/* Wandering blob 4 - new */}
      <motion.div
        animate={{
          x: [0, -300, 200, -150, 350, 0],
          y: [0, 180, -220, 100, -80, 0],
          scale: [1, 1.1, 0.85, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[40%] left-[50%] w-[280px] h-[280px] bg-primary/12 rounded-full blur-[85px]"
      />

      {/* Animated Ring 1 - with parallax */}
      <motion.div
        style={{ rotate: rotate1, y: y1 }}
        animate={{
          scale: [1, 1.08, 1],
          x: [0, 50, -30, 0],
          y: [0, -40, 60, 0],
        }}
        transition={{
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[10%] right-[10%] w-[350px] h-[350px] rounded-full border-2 border-primary/25"
      />

      {/* Animated Ring 2 */}
      <motion.div
        style={{ rotate: rotate2, marginTop: "-35px", marginRight: "-35px" }}
        animate={{
          scale: [1, 0.92, 1],
          x: [0, -60, 40, 0],
          y: [0, 50, -70, 0],
        }}
        transition={{
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 20, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 22, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[10%] right-[10%] w-[420px] h-[420px] rounded-full border border-accent/20"
      />

      {/* Animated Ring 3 - bottom left with parallax */}
      <motion.div
        style={{ y: y2 }}
        animate={{
          rotate: 360,
          x: [0, 80, -60, 0],
          y: [0, -70, 90, 0],
        }}
        transition={{
          rotate: { duration: 45, repeat: Infinity, ease: "linear" },
          x: { duration: 25, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 28, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-[5%] left-[0%] w-[450px] h-[450px] rounded-full border-2 border-primary/15"
      />

      {/* Animated Ring 4 */}
      <motion.div
        animate={{
          rotate: -360,
          opacity: [0.1, 0.25, 0.1],
          x: [0, -100, 80, 0],
          y: [0, 80, -60, 0],
        }}
        transition={{
          rotate: { duration: 50, repeat: Infinity, ease: "linear" },
          opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 30, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 32, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-[5%] left-[0%] w-[520px] h-[520px] rounded-full border border-accent/15"
        style={{ marginBottom: "-35px", marginLeft: "-35px" }}
      />

      {/* Center rings - moves with scroll */}
      <motion.div
        style={{ y: y3 }}
        animate={{
          rotate: 360,
          scale: [0.9, 1.1, 0.9],
          x: [0, 60, -40, 0],
        }}
        transition={{
          rotate: { duration: 70, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 35, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[45%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary/8"
      />

      {/* Pulsing glow orbs - traveling */}
      <motion.div
        animate={{
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.5, 1],
          x: [0, 150, -100, 200, 0],
          y: [0, -100, 150, -50, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[55%] w-10 h-10 bg-primary rounded-full blur-md"
      />

      <motion.div
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.6, 1],
          x: [0, -180, 120, -60, 0],
          y: [0, 120, -180, 80, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[65%] left-[70%] w-8 h-8 bg-accent rounded-full blur-md"
      />

      <motion.div
        animate={{
          opacity: [0.35, 0.7, 0.35],
          scale: [1, 1.4, 1],
          x: [0, 200, -150, 100, 0],
          y: [0, -150, 100, -200, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute top-[40%] left-[10%] w-7 h-7 bg-primary rounded-full blur-md"
      />

      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.7, 1],
          x: [0, -120, 250, -80, 0],
          y: [0, 200, -120, 150, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-[80%] left-[25%] w-6 h-6 bg-accent rounded-full blur-md"
      />

      {/* Additional traveling orbs */}
      <motion.div
        animate={{
          opacity: [0.25, 0.6, 0.25],
          scale: [1, 1.3, 1],
          x: [0, 300, -200, 150, 0],
          y: [0, -180, 250, -100, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
        className="absolute top-[55%] left-[80%] w-9 h-9 bg-primary rounded-full blur-md"
      />

      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.5, 1],
          x: [0, -250, 180, -300, 0],
          y: [0, 150, -200, 100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute top-[30%] left-[40%] w-5 h-5 bg-accent rounded-full blur-sm"
      />

      {/* Corner gradient glows - subtle */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-primary/12 to-transparent blur-[120px]" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-accent/12 to-transparent blur-[120px]" 
      />
      <motion.div 
        style={{ x: x1 }}
        className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-accent/8 to-transparent blur-[100px]" 
      />
      <motion.div 
        style={{ x: x2 }}
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-primary/8 to-transparent blur-[100px]" 
      />

      {/* Floating particles - scattered and traveling */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -200 - i * 30, 0],
            x: [0, (i % 2 === 0 ? 1 : -1) * (100 + i * 20), 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
          className="absolute w-1.5 h-1.5 bg-primary/50 rounded-full"
          style={{
            left: `${5 + i * 8}%`,
            top: `${50 + (i % 4) * 12}%`,
          }}
        />
      ))}

      {/* Additional particle set */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`p2-${i}`}
          animate={{
            y: [0, 150 + i * 25, 0],
            x: [0, (i % 2 === 0 ? -1 : 1) * (80 + i * 15), 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 12 + i * 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.2,
          }}
          className="absolute w-1 h-1 bg-accent/60 rounded-full"
          style={{
            left: `${60 + i * 5}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
        />
      ))}
    </div>
  );
}
