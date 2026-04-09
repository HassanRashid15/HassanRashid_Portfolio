"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Highlights the section whose top has passed (scrollY + headerOffsetPx).
 * Pass section ids in page order. Caller should pass a stable `sectionIds` array (e.g. module-level const).
 */
export function useScrollSpy(sectionIds: readonly string[], headerOffsetPx = 96) {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsRef = useRef(sectionIds);
  idsRef.current = sectionIds;
  const rafRef = useRef<number | null>(null);

  const compute = useCallback(() => {
    if (typeof window === "undefined") return;
    if (pathname !== "/") {
      setActiveId(null);
      return;
    }

    const y = window.scrollY + headerOffsetPx;
    let current: string | null = null;
    for (const id of idsRef.current) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= y) current = id;
    }
    setActiveId((prev) => (prev === current ? prev : current));
  }, [pathname, headerOffsetPx]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveId(null);
      return;
    }

    compute();

    const onScroll = () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(compute);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute);

    const delayed = [50, 150, 400, 1000, 2500].map((ms) => window.setTimeout(compute, ms));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
      delayed.forEach(clearTimeout);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [pathname, compute]);

  return activeId;
}
