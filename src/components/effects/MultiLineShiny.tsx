'use client';

import { useRef, useState, useLayoutEffect } from "react";
import ShinyText from "./ShinyText";

interface MultiLineShinyProps {
  text: string;
  color?: string;
  shineColor?: string;
  speed?: number;
  className?: string;
}

export function MultiLineShiny({
  text,
  color = "#ffffff",
  shineColor = "#10b981",
  speed = 2,
  className = "",
}: MultiLineShinyProps) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[]>([text]);

  useLayoutEffect(() => {
    const measure = measureRef.current;
    if (!measure) return;

    const detect = () => {
      const spans = Array.from(measure.querySelectorAll<HTMLSpanElement>("[data-wi]"));
      if (!spans.length) return;
      const rowMap = new Map<number, string[]>();
      spans.forEach((span) => {
        const top = Math.round(span.getBoundingClientRect().top / 2) * 2;
        const word = span.dataset.wi!;
        if (!rowMap.has(top)) rowMap.set(top, []);
        rowMap.get(top)!.push(word);
      });
      const sorted = Array.from(rowMap.entries())
        .sort(([a], [b]) => a - b)
        .map(([, ws]) => ws.join(" "));
      if (sorted.length > 0) setLines(sorted);
    };

    detect();
    const ro = new ResizeObserver(detect);
    ro.observe(measure);
    return () => ro.disconnect();
  }, [text]);

  return (
    <span className={className} style={{ display: "block", position: "relative" }}>
      {/* Invisible measurement layer */}
      <span
        ref={measureRef}
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          visibility: "hidden",
          pointerEvents: "none",
          whiteSpace: "normal",
          wordBreak: "break-word",
        }}
      >
        {text.split(" ").map((w, i, arr) => (
          <span key={i} data-wi={w}>
            {w}
            {i < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
      {/* Rendered lines — staggered shine row by row */}
      {lines.map((line, i) => (
        <span key={i} style={{ display: "block" }}>
          <ShinyText
            text={line}
            color={color}
            shineColor={shineColor}
            speed={speed}
            initialDelay={i * speed}
            delay={speed * Math.max(0, lines.length - 1)}
            direction="right"
          />
        </span>
      ))}
    </span>
  );
}
