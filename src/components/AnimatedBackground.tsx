"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary wandering blobs - continuous movement */}
      <motion.div
        className="absolute w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-primary/40 rounded-full blur-[120px] md:blur-[150px]"
        animate={{
          x: ["-10vw", "60vw", "40vw", "-5vw", "-10vw"],
          y: ["-10vh", "30vh", "70vh", "50vh", "-10vh"],
        }}
        transition={{
          duration: 45,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute w-[450px] md:w-[700px] h-[450px] md:h-[700px] bg-accent/35 rounded-full blur-[100px] md:blur-[130px]"
        animate={{
          x: ["80vw", "20vw", "-5vw", "50vw", "80vw"],
          y: ["60vh", "80vh", "30vh", "-5vh", "60vh"],
        }}
        transition={{
          duration: 55,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-primary/35 rounded-full blur-[110px] md:blur-[140px]"
        animate={{
          x: ["30vw", "70vw", "90vw", "10vw", "30vw"],
          y: ["80vh", "20vh", "60vh", "40vh", "80vh"],
        }}
        transition={{
          duration: 50,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />

      {/* Secondary orbiting blobs */}
      <motion.div
        className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-accent/30 rounded-full blur-[80px] md:blur-[100px]"
        animate={{
          x: ["20vw", "70vw", "50vw", "10vw", "20vw"],
          y: ["10vh", "40vh", "80vh", "50vh", "10vh"],
          scale: [1, 1.2, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 40,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-primary/30 rounded-full blur-[70px] md:blur-[90px]"
        animate={{
          x: ["60vw", "10vw", "40vw", "80vw", "60vw"],
          y: ["70vh", "20vh", "50vh", "10vh", "70vh"],
          scale: [1.1, 0.9, 1.2, 1, 1.1],
        }}
        transition={{
          duration: 35,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />

      {/* Pulsing glow points */}
      <motion.div
        className="absolute w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-primary/50 rounded-full blur-[60px] md:blur-[80px]"
        animate={{
          x: ["25vw", "45vw", "15vw", "55vw", "25vw"],
          y: ["25vh", "55vh", "75vh", "35vh", "25vh"],
          opacity: [0.4, 0.7, 0.5, 0.8, 0.4],
          scale: [1, 1.3, 0.9, 1.2, 1],
        }}
        transition={{
          duration: 30,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute w-[180px] md:w-[280px] h-[180px] md:h-[280px] bg-accent/45 rounded-full blur-[50px] md:blur-[70px]"
        animate={{
          x: ["65vw", "35vw", "75vw", "25vw", "65vw"],
          y: ["65vh", "25vh", "45vh", "85vh", "65vh"],
          opacity: [0.35, 0.65, 0.45, 0.7, 0.35],
          scale: [1.1, 0.9, 1.2, 1, 1.1],
        }}
        transition={{
          duration: 25,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />

      {/* Extra floating particles */}
      <motion.div
        className="absolute w-[150px] md:w-[200px] h-[150px] md:h-[200px] bg-primary/25 rounded-full blur-[40px] md:blur-[60px]"
        animate={{
          x: ["10vw", "80vw", "30vw", "60vw", "10vw"],
          y: ["40vh", "10vh", "70vh", "30vh", "40vh"],
          opacity: [0.3, 0.5, 0.4, 0.6, 0.3],
        }}
        transition={{
          duration: 20,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />

      {/* Corner gradients - subtle movement */}
      <motion.div
        className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-bl from-primary/20 to-transparent blur-[100px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          opacity: [0.2, 0.3, 0.25, 0.2],
        }}
        transition={{
          duration: 20,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-tr from-accent/18 to-transparent blur-[100px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -30, 0],
          opacity: [0.18, 0.28, 0.22, 0.18],
        }}
        transition={{
          duration: 25,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      />
    </div>
  );
}
