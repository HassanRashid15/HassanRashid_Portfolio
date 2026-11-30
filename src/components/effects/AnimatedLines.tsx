'use client';

/**
 * AnimatedLines – scroll-driven SVG line-drawing decorations.
 *
 * Two-layer effect:
 *  1. pathLength 0→1 animation triggered by useInView (lines draw as section enters)
 *  2. SVG container parallax Y drift via useScroll (lines move as you scroll through)
 */
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion";

type Variant = "hero" | "about" | "projects" | "services" | "experience" | "contact";
type AnimatedLinesProps = {
  variant: Variant;
  speed?: number;
};

interface PathDef {
  d: string;
  stroke: string;
  strokeWidth: number;
  delay: number;
  duration: number;
  opacity: number;
  glow?: string;
  glowStrength?: number;
}

/* ─── viewBox 0 0 1440 900 ──────────────────────────────────────────────── */
const PATHS: Record<Variant, PathDef[]> = {
  hero: [
    { d: "M -80 0 L 880 900",                               stroke: "rgba(16,185,129,0.20)", strokeWidth: 1,   delay: 0,    duration: 1.6, opacity: 1 },
    { d: "M 1520 0 L 560 900",                              stroke: "rgba(16,185,129,0.13)", strokeWidth: 1,   delay: 0.3,  duration: 1.6, opacity: 1 },
    { d: "M 0 820 C 360 600 1080 340 1440 120",             stroke: "rgba(16,185,129,0.11)", strokeWidth: 1,   delay: 0.6,  duration: 2.0, opacity: 1 },
    { d: "M 0 60 L 500 60",                                 stroke: "rgba(16,185,129,0.25)", strokeWidth: 1,   delay: 0.1,  duration: 1.0, opacity: 1 },
    { d: "M 1400 0 L 1400 200",                             stroke: "rgba(255,255,255,0.11)", strokeWidth: 1,  delay: 0.4,  duration: 1.0, opacity: 1 },
    { d: "M 1200 0 Q 1440 0 1440 200",                     stroke: "rgba(16,185,129,0.18)", strokeWidth: 1,   delay: 0.2,  duration: 1.2, opacity: 1 },
  ],
  about: [
    { d: "M 0 200 C 360 100 1080 800 1440 700",            stroke: "rgba(16,185,129,0.16)", strokeWidth: 1,   delay: 0,    duration: 2.0, opacity: 1 },
    { d: "M 0 350 C 400 200 1040 750 1440 580",            stroke: "rgba(16,185,129,0.09)", strokeWidth: 1,   delay: 0.35, duration: 2.0, opacity: 1 },
    { d: "M 60 0 L 60 900",                                stroke: "rgba(16,185,129,0.12)", strokeWidth: 1,   delay: 0.1,  duration: 1.4, opacity: 1 },
    { d: "M 1380 900 L 1380 0",                            stroke: "rgba(16,185,129,0.09)", strokeWidth: 1,   delay: 0.2,  duration: 1.4, opacity: 1 },
    { d: "M 200 30 L 1240 30",                             stroke: "rgba(255,255,255,0.07)", strokeWidth: 1,  delay: 0.5,  duration: 1.2, opacity: 1 },
    { d: "M 1240 870 L 200 870",                           stroke: "rgba(16,185,129,0.10)", strokeWidth: 1,   delay: 0.65, duration: 1.2, opacity: 1 },
    { d: "M 1440 0 L 1100 360",                            stroke: "rgba(16,185,129,0.15)", strokeWidth: 1,   delay: 0.15, duration: 1.3, opacity: 1 },
  ],
  projects: [
    { d: "M -100 450 Q 300 -80 720 450 Q 1140 980 1540 450", stroke: "rgba(16,185,129,0.13)", strokeWidth: 1, delay: 0,   duration: 2.2, opacity: 1 },
    { d: "M 0 0 L 1440 900",                               stroke: "rgba(16,185,129,0.09)", strokeWidth: 1,   delay: 0.3,  duration: 1.8, opacity: 1 },
    { d: "M 200 0 L 1440 700",                             stroke: "rgba(16,185,129,0.06)", strokeWidth: 1,   delay: 0.5,  duration: 1.8, opacity: 1 },
    { d: "M 0 450 L 420 450",                              stroke: "rgba(16,185,129,0.20)", strokeWidth: 1,   delay: 0.2,  duration: 1.0, opacity: 1 },
    { d: "M 1440 450 L 1020 450",                          stroke: "rgba(16,185,129,0.20)", strokeWidth: 1,   delay: 0.2,  duration: 1.0, opacity: 1 },
    { d: "M 0 120 L 80 120 L 80 0",                        stroke: "rgba(16,185,129,0.25)", strokeWidth: 1,   delay: 0,    duration: 0.8, opacity: 1 },
    { d: "M 1440 780 L 1360 780 L 1360 900",               stroke: "rgba(16,185,129,0.25)", strokeWidth: 1,   delay: 0.4,  duration: 0.8, opacity: 1 },
  ],
  services: [
    { d: "M 0 96 C 300 72 1080 72 1440 118",                stroke: "rgba(16,185,129,0.20)", strokeWidth: 1.1, delay: 0.05, duration: 1.5, opacity: 1, glow: "rgba(16,185,129,0.72)", glowStrength: 5 },
    { d: "M 0 792 C 420 846 1040 812 1440 748",             stroke: "rgba(16,185,129,0.17)", strokeWidth: 1.1, delay: 0.2,  duration: 1.5, opacity: 1, glow: "rgba(16,185,129,0.65)", glowStrength: 5 },
    { d: "M 180 0 L 180 450 C 230 520 260 570 320 640",     stroke: "rgba(16,185,129,0.16)", strokeWidth: 1,   delay: 0.15, duration: 1.6, opacity: 1, glow: "rgba(16,185,129,0.58)", glowStrength: 4 },
    { d: "M 1260 900 L 1260 560 C 1215 500 1180 440 1110 360", stroke: "rgba(16,185,129,0.15)", strokeWidth: 1, delay: 0.35, duration: 1.6, opacity: 1, glow: "rgba(16,185,129,0.58)", glowStrength: 4 },
    { d: "M 0 560 C 360 430 820 520 1120 400 C 1250 352 1340 305 1440 235", stroke: "rgba(16,185,129,0.18)", strokeWidth: 1.1, delay: 0.45, duration: 2.0, opacity: 1, glow: "rgba(16,185,129,0.72)", glowStrength: 6 },
    { d: "M 50 250 L 270 250 L 270 330",                    stroke: "rgba(16,185,129,0.24)", strokeWidth: 1.2, delay: 0.08, duration: 0.9, opacity: 1, glow: "rgba(16,185,129,0.80)", glowStrength: 6 },
    { d: "M 1390 640 L 1165 640 L 1165 730",                stroke: "rgba(16,185,129,0.24)", strokeWidth: 1.2, delay: 0.58, duration: 0.9, opacity: 1, glow: "rgba(16,185,129,0.80)", glowStrength: 6 },
  ],
  experience: [
    { d: "M 0 150 C 480 320 960 80 1440 250",              stroke: "rgba(16,185,129,0.16)", strokeWidth: 1,   delay: 0,    duration: 2.0, opacity: 1 },
    { d: "M 0 400 C 360 260 1080 620 1440 480",            stroke: "rgba(16,185,129,0.11)", strokeWidth: 1,   delay: 0.3,  duration: 2.0, opacity: 1 },
    { d: "M 1440 700 C 1080 560 360 800 0 660",            stroke: "rgba(16,185,129,0.08)", strokeWidth: 1,   delay: 0.6,  duration: 2.0, opacity: 1 },
    { d: "M 40 0 L 40 900",                                stroke: "rgba(16,185,129,0.13)", strokeWidth: 1,   delay: 0.1,  duration: 1.4, opacity: 1 },
    { d: "M 1400 900 L 1400 0",                            stroke: "rgba(16,185,129,0.10)", strokeWidth: 1,   delay: 0.2,  duration: 1.4, opacity: 1 },
  ],
  contact: [
    { d: "M 0 0 L 720 450",                                stroke: "rgba(16,185,129,0.16)", strokeWidth: 1,   delay: 0,    duration: 1.4, opacity: 1 },
    { d: "M 1440 0 L 720 450",                             stroke: "rgba(16,185,129,0.16)", strokeWidth: 1,   delay: 0.15, duration: 1.4, opacity: 1 },
    { d: "M 0 900 L 720 450",                              stroke: "rgba(16,185,129,0.11)", strokeWidth: 1,   delay: 0.4,  duration: 1.4, opacity: 1 },
    { d: "M 1440 900 L 720 450",                           stroke: "rgba(16,185,129,0.11)", strokeWidth: 1,   delay: 0.55, duration: 1.4, opacity: 1 },
    { d: "M 300 40 L 1140 40",                             stroke: "rgba(16,185,129,0.18)", strokeWidth: 1,   delay: 0.2,  duration: 1.1, opacity: 1 },
    { d: "M 1140 860 L 300 860",                           stroke: "rgba(16,185,129,0.13)", strokeWidth: 1,   delay: 0.7,  duration: 1.1, opacity: 1 },
  ],
};

/* ─── single path ───────────────────────────────────────────────────────── */
function AnimatedPath({ def, isInView }: { def: PathDef; isInView: boolean }) {
  return (
    <motion.path
      d={def.d}
      stroke={def.stroke}
      strokeWidth={def.strokeWidth}
      fill="none"
      strokeLinecap="round"
      style={{
        filter: `drop-shadow(0 0 ${def.glowStrength ?? 6}px rgba(16,185,129,0.8))`,
      }}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={
        isInView
          ? { pathLength: 1, opacity: def.opacity }
          : { pathLength: 0, opacity: 0 }
      }
      transition={{
        pathLength: {
          duration: def.duration,
          delay: def.delay,
          ease: [0.4, 0, 0.2, 1],
        },
        opacity: {
          duration: 0.35,
          delay: isInView ? def.delay * 0.5 : 0,
        },
      }}
    />
  );
}

/* ─── public component ──────────────────────────────────────────────────── */
export function AnimatedLines({ variant, speed }: AnimatedLinesProps) {
  const ref = useRef<HTMLDivElement>(null);

  /* draw trigger */
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  /* scroll-coupled parallax with spring smoothing for fluid motion */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const variantSpeed = {
    hero: 0.85,
    about: 0.65,
    projects: 0.9,
    services: 0.7,
    experience: 0.8,
    contact: 0.75,
  }[variant];
  const speedFactor = Math.max(0, speed ?? variantSpeed);

  const yAmplitude = 70 * speedFactor;
  const xAmplitude = 12 * speedFactor;

  const rawY = useTransform(scrollYProgress, [0, 1], [yAmplitude, -yAmplitude]);
  const rawX = useTransform(scrollYProgress, [0, 1], [-xAmplitude, xAmplitude]);
  const svgY = useSpring(rawY, {
    stiffness: 90,
    damping: 24,
    mass: 0.9,
  });
  const svgX = useSpring(rawX, {
    stiffness: 80,
    damping: 26,
    mass: 1,
  });

  const paths = PATHS[variant] ?? [];

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          width: "100%",
          height: "116%",
          display: "block",
          marginTop: "-8%",
          x: svgX,
          y: svgY,
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((def, i) => (
          <AnimatedPath key={i} def={def} isInView={isInView} />
        ))}
      </motion.svg>
    </div>
  );
}
