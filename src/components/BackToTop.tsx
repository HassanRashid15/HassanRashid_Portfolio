'use client';

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollToTop } from "@/lib/smooth-scroll";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isWelcomeScreenActive, setIsWelcomeScreenActive] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Check if welcome screen is active
  useEffect(() => {
    const checkWelcomeScreen = () => {
      const isActive = document.body.classList.contains('welcome-screen-active') ||
                       document.documentElement.classList.contains('welcome-screen-active');
      setIsWelcomeScreenActive(isActive);
    };

    checkWelcomeScreen();

    // Use MutationObserver to detect class changes
    const observer = new MutationObserver(checkWelcomeScreen);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, [isMounted]);

  const scrollToTop = () => {
    if (!isMounted) return;
    smoothScrollToTop();
  };

  if (!isMounted) {
    return null;
  }

  if (!isVisible || isWelcomeScreenActive) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="site-floating-control flex fixed left-8 bottom-8 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all duration-300 group z-50"
      aria-label="Back to top"
    >
      <span className="inline-flex items-center justify-center">
        <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
      </span>
    </button>
  );
}
