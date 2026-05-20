"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { registerLenis } from "@/lib/smooth-scroll";

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

const ScrollContext = createContext<{ lenis: Lenis | null }>({ lenis: null });

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Prevent server-side or double execution
    if (typeof window === "undefined") return;

    // 1. Initialize Lenis (Premium damping scroll kinetics)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // organic ease-out decay curve
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      prevent: (node) =>
        node instanceof Element &&
        Boolean(
          node.closest(
            "[data-lenis-prevent], [data-lenis-prevent-wheel], .chatbot-scroll, .about-skills-scroll",
          ),
        ),
    });

    lenisRef.current = lenis;
    registerLenis(lenis);
    setLenisInstance(lenis);

    // 2. Sync Lenis scroll ticks directly with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // 3. Connect GSAP Ticker to Lenis animation loop
    const updateLoop = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLoop);

    // Disable standard lag smoothing since Lenis handles smooth interpolation
    gsap.ticker.lagSmoothing(0);

    console.log("Lenis Smooth Scroll + GSAP ScrollTrigger successfully initialized.");

    return () => {
      lenis.destroy();
      registerLenis(null);
      gsap.ticker.remove(updateLoop);
      lenisRef.current = null;
      setLenisInstance(null);
      console.log("Lenis Smooth Scroll + GSAP ScrollTrigger cleaned up.");
    };
  }, []);

  // 4. Reset scroll state on route transition
  useEffect(() => {
    if (!lenisRef.current) return;

    const pendingSmoothTop =
      typeof window !== "undefined" && sessionStorage.getItem("pendingScrollTop") === "1";

    if (pendingSmoothTop) {
      sessionStorage.removeItem("pendingScrollTop");
    }

    const timer = setTimeout(() => {
      lenisRef.current?.scrollTo(0, {
        immediate: !pendingSmoothTop,
        duration: pendingSmoothTop ? 1.2 : undefined,
      });
      ScrollTrigger.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <ScrollContext.Provider value={{ lenis: lenisInstance }}>
      {children}
    </ScrollContext.Provider>
  );
}

export const useScrollContext = () => useContext(ScrollContext);
