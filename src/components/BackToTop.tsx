"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollToTop } from "@/lib/smooth-scroll";

const DEFAULT_BOTTOM_PX = 32; // bottom-8
const FOOTER_DOCK_BOTTOM_PX = 50; // desktop only — parks just above footer
const DESKTOP_MQ = "(min-width: 768px)";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isWelcomeScreenActive, setIsWelcomeScreenActive] = useState(false);
  const [bottomPx, setBottomPx] = useState(DEFAULT_BOTTOM_PX);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const checkWelcomeScreen = () => {
      const isActive =
        document.body.classList.contains("welcome-screen-active") ||
        document.documentElement.classList.contains("welcome-screen-active");
      setIsWelcomeScreenActive(isActive);
    };

    checkWelcomeScreen();

    const observer = new MutationObserver(checkWelcomeScreen);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const update = () => {
      setIsVisible(window.scrollY > 400);

      // Footer dodge only on desktop
      if (!window.matchMedia(DESKTOP_MQ).matches) {
        setBottomPx(DEFAULT_BOTTOM_PX);
        return;
      }

      const footer = document.getElementById("site-footer");
      if (!footer) {
        setBottomPx(DEFAULT_BOTTOM_PX);
        return;
      }

      const footerTop = footer.getBoundingClientRect().top;
      const viewportH = window.innerHeight;
      const overlap = viewportH - footerTop;

      // Slide from default → 50px when the footer enters view (desktop)
      if (overlap > DEFAULT_BOTTOM_PX) {
        setBottomPx(FOOTER_DOCK_BOTTOM_PX);
      } else {
        setBottomPx(DEFAULT_BOTTOM_PX);
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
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
      className="site-floating-control flex fixed left-8 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 hover:shadow-xl transition-[bottom,box-shadow,background-color,transform] duration-300 ease-out group z-50 md:left-8 max-md:left-4 max-md:bottom-8"
      style={{ bottom: bottomPx }}
      aria-label="Back to top"
    >
      <span className="inline-flex items-center justify-center">
        <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
      </span>
    </button>
  );
}
