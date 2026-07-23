'use client';


import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Fragment, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

/** No typographic space before this token (e.g. "Touch" + "." → "Touch.") */
function needsSpaceBeforeWord(word: string, index: number) {
  if (index === 0) return false;
  return !/^[.,;:!?…)\]}'"»”’]/.test(word);
}

export interface ScrollFloatSegment {
  text: string;
  className?: string;
}

interface ScrollFloatTextProps {
  /** Split on whitespace; use with `segments` omitted */
  text?: string;
  /** Ordered chunks (each chunk split on whitespace); word stagger continues across segments */
  segments?: ScrollFloatSegment[];
  className?: string;
}

interface ScrollFloatWordProps {
  word: string;
  index: number;
  scrollYProgress: MotionValue<number>;
  wordClassName?: string;
}

function ScrollFloatWord({ word, index, scrollYProgress, wordClassName }: ScrollFloatWordProps) {
  const start = Math.max(0, index * 0.08);
  const end = Math.min(1, start + 0.3);
  const y = useTransform(scrollYProgress, [start, end], [12, 0]);
  const opacity = useTransform(scrollYProgress, [start, end], [0.35, 1]);

  return (
    <motion.span
      style={{
        y,
        opacity,
      }}
      className={cn("inline-block align-baseline text-start will-change-transform", wordClassName)}
    >
      {word}
    </motion.span>
  );
}

function flattenSegments(segments: ScrollFloatSegment[]) {
  const words: { word: string; wordClassName?: string }[] = [];
  for (const seg of segments) {
    const parts = seg.text.trim().split(/\s+/).filter(Boolean);
    for (const w of parts) {
      words.push({ word: w, wordClassName: seg.className });
    }
  }
  return words;
}

export function ScrollFloatText({ text, segments, className = "" }: ScrollFloatTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = useMemo(() => {
    if (segments?.length) {
      return flattenSegments(segments);
    }
    const t = text ?? "";
    return t
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ word: w, wordClassName: undefined as string | undefined }));
  }, [text, segments]);

  if (!words.length) {
    return null;
  }

  if (shouldReduceMotion) {
    if (segments?.length) {
      return (
        <span className={className}>
          {segments.map((s, i) => (
            <span key={i} className={s.className}>
              {i > 0 ? " " : ""}
              {s.text.trim()}
            </span>
          ))}
        </span>
      );
    }
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={containerRef} className={cn("inline overflow-visible", className)}>
      {words.map(({ word, wordClassName }, index) => (
        <Fragment key={`${word}-${index}`}>
          {needsSpaceBeforeWord(word, index) ? " " : null}
          <ScrollFloatWord
            word={word}
            index={index}
            scrollYProgress={scrollYProgress}
            wordClassName={wordClassName}
          />
        </Fragment>
      ))}
    </span>
  );
}
