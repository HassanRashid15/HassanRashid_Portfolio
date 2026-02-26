"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";

interface FlipWordsProps {
  words: string[];
  duration?: number;
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function FlipWords({
  words,
  duration = 1000,
  className = "",
  typingSpeed = 30,
  deletingSpeed = 20,
  pauseDuration = 200
}: FlipWordsProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const scopeRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(scopeRef, { once: false, amount: 0.5 });

  const currentWord = words[currentWordIndex];

  useEffect(() => {
    if (!isInView) return;

    let timeout: NodeJS.Timeout;

    // Start typing after a delay when first coming into view
    if (!hasStarted) {
      timeout = setTimeout(() => {
        setHasStarted(true);
        setIsTyping(true);
      }, 500);
      return () => clearTimeout(timeout);
    }

    if (isTyping && !isDeleting) {
      if (displayedText.length < currentWord.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else if (isDeleting) {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, isDeleting, currentWord, typingSpeed, deletingSpeed, pauseDuration, words.length, isInView, hasStarted]);

  return (
    <div ref={scopeRef} className={`inline-block ${className}`}>
      {/* Screen reader only text for accessibility */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {currentWord}
      </span>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentWord}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block tracking-tighter"
        >
          {currentWord.split("").map((char, index) => {
            const charPosition = index + 1;
            const isDisplayed = charPosition <= displayedText.length;
            
            return (
              <motion.span
                key={`${char}-${index}`}
                initial={{ filter: "blur(4px)", opacity: 0 }}
                animate={{ 
                  filter: (isTyping && !isDeleting && isDisplayed) || (!isTyping && !isDeleting) ? "blur(0px)" : "blur(4px)",
                  opacity: (isTyping && !isDeleting && isDisplayed) || (!isTyping && !isDeleting) ? 1 : 0
                }}
                transition={{ 
                  duration: 0.3, 
                  delay: isTyping && !isDeleting ? index * 0.05 : isDeleting ? (currentWord.length - index - 1) * 0.05 : 0,
                  ease: "easeOut"
                }}
                className="inline-block"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
