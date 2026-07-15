"use client";

import { useEffect, useState, type RefObject } from "react";

export function useInViewOnce<T extends Element>(
  ref: RefObject<T | null>,
  options?: { amount?: number; rootMargin?: string },
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const threshold = options?.amount ?? 0.1;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: options?.rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, options?.amount, options?.rootMargin, ref]);

  return inView;
}
