'use client';

import { useRef, ReactNode, Children, cloneElement, isValidElement, ReactElement } from "react";
import { motion, useInView, Variants } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.1,
  once = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, margin: "0px 0px -50px 0px" });

  if (typeof children !== "string") {
    return (
      <motion.span
        ref={ref}
        className={className}
        initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
        animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    );
  }

  const words = (children as string).trim().split(/\s+/);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.span
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{ display: "inline" }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          style={{ display: "inline-block" }}
        >
          {word}{i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}

function processChildrenForWords(
  children: ReactNode,
  wordIndex: { current: number }
): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      const words = child.trim().split(/\s+/);
      if (words.length === 0 || (words.length === 1 && words[0] === "")) {
        return child;
      }
      return words.map((word, i) => {
        const key = wordIndex.current++;
        return (
          <motion.span
            key={key}
            variants={wordVariants}
            style={{ display: "inline-block" }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      });
    }

    if (isValidElement(child)) {
      const element = child as ReactElement<{ children?: ReactNode; className?: string }>;
      return cloneElement(element, {
        ...element.props,
        children: processChildrenForWords(element.props.children, wordIndex),
      });
    }

    return child;
  });
}

export function ScrollRevealBlock({
  children,
  className = "",
  delay = 0,
  stagger = 0.1,
  once = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "0px 0px -50px 0px" });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordIndex = { current: 0 };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {processChildrenForWords(children, wordIndex)}
    </motion.div>
  );
}
