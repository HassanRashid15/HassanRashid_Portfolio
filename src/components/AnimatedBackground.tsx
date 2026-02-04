import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large primary blob - top left */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px]"
      />

      {/* Accent blob - bottom right */}
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 80, -60, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px]"
      />

      {/* Center glow */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -50, 80, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[40%] left-[40%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
      />

      {/* Small floating blob 1 */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[60%] left-[20%] w-[200px] h-[200px] bg-accent/30 rounded-full blur-[60px]"
      />

      {/* Small floating blob 2 */}
      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[30%] right-[20%] w-[250px] h-[250px] bg-primary/25 rounded-full blur-[80px]"
      />

      {/* Small floating blob 3 */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[80%] right-[40%] w-[180px] h-[180px] bg-accent/20 rounded-full blur-[70px]"
      />

      {/* Animated Ring 1 */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[15%] right-[15%] w-[300px] h-[300px] rounded-full border border-primary/20"
      />

      {/* Animated Ring 2 */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 0.95, 1],
        }}
        transition={{
          rotate: { duration: 40, repeat: Infinity, ease: "linear" },
          scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[15%] right-[15%] w-[350px] h-[350px] rounded-full border border-accent/15"
        style={{ marginTop: "-25px", marginRight: "-25px" }}
      />

      {/* Animated Ring 3 - bottom left */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full border border-primary/10"
      />

      {/* Animated Ring 4 */}
      <motion.div
        animate={{
          rotate: -360,
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-[10%] left-[5%] w-[450px] h-[450px] rounded-full border border-accent/10"
        style={{ marginBottom: "-25px", marginLeft: "-25px" }}
      />

      {/* Center rings */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [0.95, 1.05, 0.95],
        }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: "linear" },
          scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/5"
      />

      {/* Pulsing glow orbs */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[25%] left-[60%] w-8 h-8 bg-primary rounded-full blur-sm"
      />

      <motion.div
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-[70%] left-[75%] w-6 h-6 bg-accent rounded-full blur-sm"
      />

      <motion.div
        animate={{
          opacity: [0.25, 0.5, 0.25],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[45%] left-[15%] w-5 h-5 bg-primary rounded-full blur-sm"
      />

      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
        className="absolute top-[85%] left-[30%] w-4 h-4 bg-accent rounded-full blur-sm"
      />

      {/* Corner gradient glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-primary/15 to-transparent blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-accent/15 to-transparent blur-[100px]" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-gradient-to-br from-accent/10 to-transparent blur-[80px]" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-gradient-to-tl from-primary/10 to-transparent blur-[80px]" />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
          style={{
            left: `${15 + i * 15}%`,
            top: `${60 + (i % 3) * 10}%`,
          }}
        />
      ))}
    </div>
  );
}
