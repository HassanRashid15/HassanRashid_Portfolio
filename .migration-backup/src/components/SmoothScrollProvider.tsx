"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { registerLenis } from "@/lib/smooth-scroll";
import { runWhenIdle } from "@/lib/defer-idle";

const ScrollContext = createContext<{ lenis: any }>({ lenis: null });

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);
  const [lenisInstance, setLenisInstance] = useState<any>(null);
  const [gsapModules, setGsapModules] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Prevent server-side or double execution
    if (typeof window === "undefined") return;

    let mounted = true;

    // Dynamic import for better code splitting
    const initScroll = async () => {
      try {
        const [Lenis, { default: gsap }, { default: ScrollTrigger }] = await Promise.all([
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger')
        ]);

        if (!mounted) return;

        // Register ScrollTrigger globally
        (gsap as any).registerPlugin(ScrollTrigger);

        setGsapModules({ gsap, ScrollTrigger });

        // 1. Initialize Lenis (Premium damping scroll kinetics)
        const lenis = new Lenis.default({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // organic ease-out decay curve
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1.0,
          prevent: (node: any) =>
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
        lenis.on("scroll", (ScrollTrigger as any).update);

        // 3. Connect GSAP Ticker to Lenis animation loop
        const updateLoop = (time: number) => {
          lenis.raf(time * 1000);
        };
        (gsap as any).ticker.add(updateLoop);

        // Disable standard lag smoothing since Lenis handles smooth interpolation
        (gsap as any).ticker.lagSmoothing(0);

        // Store cleanup function
        lenisRef.current.cleanup = () => {
          lenis.destroy();
          registerLenis(null);
          (gsap as any).ticker.remove(updateLoop);
          lenisRef.current = null;
          setLenisInstance(null);
        };
      } catch (error) {
        console.error('Failed to initialize smooth scroll:', error);
      }
    };

    runWhenIdle(() => {
      if (mounted) initScroll();
    });

    return () => {
      mounted = false;
      if (lenisRef.current?.cleanup) {
        lenisRef.current.cleanup();
      }
    };
  }, []);

  // 4. Reset scroll state on route transition
  useEffect(() => {
    if (!lenisRef.current || !gsapModules) return;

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
      (gsapModules.ScrollTrigger as any).refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, gsapModules]);

  return (
    <ScrollContext.Provider value={{ lenis: lenisInstance }}>
      {children}
    </ScrollContext.Provider>
  );
}

export const useScrollContext = () => useContext(ScrollContext);
