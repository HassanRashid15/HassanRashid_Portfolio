import { motion } from "framer-motion";

interface BlurTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  blurAmount?: number;
}

export function BlurText({ 
  children, 
  className = "", 
  delay = 0,
  duration = 0.6,
  blurAmount = 8
}: BlurTextProps) {
  return (
    <motion.span
      initial={{ 
        opacity: 0, 
        filter: `blur(${blurAmount}px)`,
        y: 10
      }}
      animate={{ 
        opacity: 1, 
        filter: "blur(0px)",
        y: 0
      }}
      transition={{
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
