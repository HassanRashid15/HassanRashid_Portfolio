"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { smoothScrollToTop } from "@/lib/smooth-scroll";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hasModalOpen, setHasModalOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Detect modal open state
  useEffect(() => {
    if (!isMounted) return;
    
    const checkForModal = () => {
      const modalElements = document.querySelectorAll('[class*="z-["]');
      const hasHighZIndex = Array.from(modalElements).some(el => {
        const classes = el.className;
        return classes.includes('z-[10000]') || classes.includes('z-[9999]') || classes.includes('z-[1000]');
      });
      setHasModalOpen(hasHighZIndex);
    };

    // Check immediately and then periodically
    checkForModal();
    const interval = setInterval(checkForModal, 100);
    
    return () => clearInterval(interval);
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [isMounted]);

  const scrollToTop = () => {
    if (!isMounted) return;
    smoothScrollToTop();
  };

  if (!isMounted) {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            duration: 0.3
          }}
          onClick={scrollToTop}
          className={`site-floating-control fixed left-8 bottom-8 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all duration-300 group ${hasModalOpen ? '' : 'z-50'}`}
          aria-label="Back to top"
        >
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
