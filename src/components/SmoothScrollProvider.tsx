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
    if (typeof window === "undefined") return;

    let mounted = true;

    const initScroll = async () => {
      try {
        const [Lenis, { default: gsap }, { default: ScrollTrigger }] = await Promise.all([
          import('lenis'),
          import('gsap'),
          import('gsap/ScrollTrigger')
        ]);

        if (!mounted) return;

        (gsap as any).registerPlugin(ScrollTrigger);

        const lenis = new (Lenis as any).default({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 2,
        });

        registerLenis(lenis);
        // Make lenis available globally for hash scrolling
        (window as any).lenisInstance = lenis;
        lenisRef.current = { lenis, ScrollTrigger, cleanup: null };
        setLenisInstance(lenis);
        setGsapModules({ gsap, ScrollTrigger });

        function raf(time: number) {
          lenis.raf(time);
          (ScrollTrigger as any).update();
          requestAnimationFrame(raf);
        }

        const rafId = requestAnimationFrame(raf);

        lenisRef.current.cleanup = () => {
          cancelAnimationFrame(rafId);
          lenis.destroy();
          (window as any).lenisInstance = null;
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

  useEffect(() => {
    if (!lenisRef.current || !gsapModules) return;

    const pendingSmoothTop =
      typeof window !== "undefined" && sessionStorage.getItem("pendingScrollTop") === "1";

    if (pendingSmoothTop) {
      sessionStorage.removeItem("pendingScrollTop");
    }

    const timer = setTimeout(() => {
      lenisRef.current?.lenis?.scrollTo(0, {
        immediate: !pendingSmoothTop,
        duration: pendingSmoothTop ? 1.2 : undefined,
      });
      (gsapModules.ScrollTrigger as any).refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, gsapModules]);

  // Handle hash scrolling when navigating to home with a hash
  useEffect(() => {
    if (!lenisRef.current) return;

    const pendingScrollHash = typeof window !== "undefined" && sessionStorage.getItem("pendingScrollHash");

    if (pendingScrollHash && pathname === "/") {
      sessionStorage.removeItem("pendingScrollHash");

      const attemptScroll = (retries = 0) => {
        const element = document.getElementById(pendingScrollHash);
        if (element && lenisRef.current?.lenis) {
          lenisRef.current.lenis.scrollTo(element, { offset: -88, duration: 1.2 });
        } else if (retries < 10) {
          setTimeout(() => attemptScroll(retries + 1), 200);
        }
      };

      setTimeout(() => attemptScroll(), 300);
    }
  }, [pathname]);

  return (
    <ScrollContext.Provider value={{ lenis: lenisInstance }}>
      {children}
    </ScrollContext.Provider>
  );
}

export const useScrollContext = () => useContext(ScrollContext);
