/**
 * AnimatedLines – scroll-driven SVG line-drawing decorations.
 *
 * Each section gets a full-bleed SVG whose paths draw themselves as the
 * section scrolls into (and back out of) the viewport.
 * Technique: framer-motion `pathLength` 0→1 driven by `useScroll` +
 * `useTransform`, combined with a complementary `opacity` fade.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

type Variant = "hero" | "about" | "projects" | "services" | "experience" | "contact";

interface PathDef {
  d: string;
  stroke: string;
  strokeWidth: number;
  /** scroll progress window [start, end] over which pathLength goes 0→1 */
  window: [number, number];
  /** optional: reverse draw direction (1→0) */
  reverse?: boolean;
  opacity?: number;
}

/* ─── per-section path definitions (viewBox 0 0 1440 900) ─────────────── */
const PATHS: Record<Variant, PathDef[]> = {
  hero: [
    // long diagonal sweep top-left → bottom-right
    {
      d: "M -80 0 L 880 900",
      stroke: "rgba(16,185,129,0.18)",
      strokeWidth: 1,
      window: [0.05, 0.55],
    },
    // counter diagonal top-right → bottom-left
    {
      d: "M 1520 0 L 560 900",
      stroke: "rgba(16,185,129,0.12)",
      strokeWidth: 1,
      window: [0.15, 0.65],
    },
    // gentle curve bottom-left → mid-right
    {
      d: "M 0 820 C 360 600 1080 340 1440 120",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.0, 0.5],
    },
    // top-edge horizontal accent
    {
      d: "M 0 60 L 500 60",
      stroke: "rgba(16,185,129,0.22)",
      strokeWidth: 1,
      window: [0.1, 0.4],
    },
    // right-side short vertical tick
    {
      d: "M 1400 0 L 1400 200",
      stroke: "rgba(255,255,255,0.10)",
      strokeWidth: 1,
      window: [0.2, 0.5],
    },
    // small corner arc top-right
    {
      d: "M 1200 0 Q 1440 0 1440 200",
      stroke: "rgba(16,185,129,0.15)",
      strokeWidth: 1,
      window: [0.05, 0.35],
    },
  ],

  about: [
    // wide S-curve across whole section
    {
      d: "M 0 200 C 360 100 1080 800 1440 700",
      stroke: "rgba(16,185,129,0.14)",
      strokeWidth: 1,
      window: [0.1, 0.6],
    },
    // parallel offset S-curve
    {
      d: "M 0 350 C 400 200 1040 750 1440 580",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.2, 0.7],
    },
    // left vertical rule
    {
      d: "M 60 0 L 60 900",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.0, 0.5],
    },
    // right vertical rule (reverse)
    {
      d: "M 1380 900 L 1380 0",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.05, 0.55],
      reverse: true,
    },
    // top horizontal accent
    {
      d: "M 200 30 L 1240 30",
      stroke: "rgba(255,255,255,0.07)",
      strokeWidth: 1,
      window: [0.15, 0.45],
    },
    // bottom horizontal accent (reverse)
    {
      d: "M 1240 870 L 200 870",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.3, 0.65],
      reverse: true,
    },
    // diagonal accent top-right corner
    {
      d: "M 1440 0 L 1100 360",
      stroke: "rgba(16,185,129,0.13)",
      strokeWidth: 1,
      window: [0.05, 0.4],
    },
  ],

  projects: [
    // big sweeping arc left
    {
      d: "M -100 450 Q 300 -80 720 450 Q 1140 980 1540 450",
      stroke: "rgba(16,185,129,0.12)",
      strokeWidth: 1,
      window: [0.05, 0.6],
    },
    // diagonal grid line 1
    {
      d: "M 0 0 L 1440 900",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.1, 0.55],
    },
    // diagonal grid line 2 (parallel offset)
    {
      d: "M 200 0 L 1440 700",
      stroke: "rgba(16,185,129,0.06)",
      strokeWidth: 1,
      window: [0.2, 0.65],
    },
    // horizontal mid-rule
    {
      d: "M 0 450 L 420 450",
      stroke: "rgba(16,185,129,0.18)",
      strokeWidth: 1,
      window: [0.15, 0.45],
    },
    // horizontal mid-rule right (reverse)
    {
      d: "M 1440 450 L 1020 450",
      stroke: "rgba(16,185,129,0.18)",
      strokeWidth: 1,
      window: [0.15, 0.45],
      reverse: true,
    },
    // corner bracket top-left
    {
      d: "M 0 120 L 80 120 L 80 0",
      stroke: "rgba(16,185,129,0.22)",
      strokeWidth: 1,
      window: [0.0, 0.3],
    },
    // corner bracket bottom-right
    {
      d: "M 1440 780 L 1360 780 L 1360 900",
      stroke: "rgba(16,185,129,0.22)",
      strokeWidth: 1,
      window: [0.3, 0.6],
    },
  ],

  services: [
    // crossing diagonals (X pattern)
    {
      d: "M 0 0 L 1440 900",
      stroke: "rgba(16,185,129,0.09)",
      strokeWidth: 1,
      window: [0.05, 0.55],
    },
    {
      d: "M 1440 0 L 0 900",
      stroke: "rgba(16,185,129,0.07)",
      strokeWidth: 1,
      window: [0.1, 0.6],
      reverse: true,
    },
    // top rule
    {
      d: "M 0 80 L 1440 80",
      stroke: "rgba(16,185,129,0.12)",
      strokeWidth: 1,
      window: [0.0, 0.4],
    },
    // bottom rule (reverse)
    {
      d: "M 1440 820 L 0 820",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.3, 0.7],
      reverse: true,
    },
    // mid vertical left
    {
      d: "M 180 0 L 180 900",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.1, 0.5],
    },
    // mid vertical right (reverse)
    {
      d: "M 1260 900 L 1260 0",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.15, 0.55],
      reverse: true,
    },
    // gentle curve through centre
    {
      d: "M 0 600 C 480 400 960 500 1440 300",
      stroke: "rgba(16,185,129,0.11)",
      strokeWidth: 1,
      window: [0.2, 0.65],
    },
  ],

  experience: [
    // flowing river curve
    {
      d: "M 0 150 C 480 320 960 80 1440 250",
      stroke: "rgba(16,185,129,0.14)",
      strokeWidth: 1,
      window: [0.05, 0.55],
    },
    // second wave below
    {
      d: "M 0 400 C 360 260 1080 620 1440 480",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.15, 0.65],
    },
    // third wave (reverse)
    {
      d: "M 1440 700 C 1080 560 360 800 0 660",
      stroke: "rgba(16,185,129,0.08)",
      strokeWidth: 1,
      window: [0.25, 0.75],
      reverse: true,
    },
    // left edge accent
    {
      d: "M 40 0 L 40 900",
      stroke: "rgba(16,185,129,0.12)",
      strokeWidth: 1,
      window: [0.0, 0.45],
    },
    // right edge accent (reverse)
    {
      d: "M 1400 900 L 1400 0",
      stroke: "rgba(16,185,129,0.09)",
      strokeWidth: 1,
      window: [0.1, 0.55],
      reverse: true,
    },
  ],

  contact: [
    // converging lines → centre
    {
      d: "M 0 0 L 720 450",
      stroke: "rgba(16,185,129,0.14)",
      strokeWidth: 1,
      window: [0.05, 0.5],
    },
    {
      d: "M 1440 0 L 720 450",
      stroke: "rgba(16,185,129,0.14)",
      strokeWidth: 1,
      window: [0.05, 0.5],
      reverse: true,
    },
    {
      d: "M 0 900 L 720 450",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.2, 0.65],
    },
    {
      d: "M 1440 900 L 720 450",
      stroke: "rgba(16,185,129,0.10)",
      strokeWidth: 1,
      window: [0.2, 0.65],
      reverse: true,
    },
    // top border accent
    {
      d: "M 300 40 L 1140 40",
      stroke: "rgba(16,185,129,0.16)",
      strokeWidth: 1,
      window: [0.0, 0.35],
    },
    // bottom border accent (reverse)
    {
      d: "M 1140 860 L 300 860",
      stroke: "rgba(16,185,129,0.12)",
      strokeWidth: 1,
      window: [0.35, 0.7],
      reverse: true,
    },
  ],
};

/* ─── single animated path ─────────────────────────────────────────────── */
function AnimatedPath({
  def,
  scrollYProgress,
}: {
  def: PathDef;
  scrollYProgress: MotionValue<number>;
}) {
  const [wStart, wEnd] = def.window;
  const from: [number, number] = def.reverse ? [1, 0] : [0, 1];
  const pathLength = useTransform(scrollYProgress, [wStart, wEnd], from);
  const opacity = useTransform(
    scrollYProgress,
    [
      Math.max(0, wStart - 0.08),
      wStart + 0.04,
      wEnd - 0.04,
      Math.min(1, wEnd + 0.08),
    ],
    [0, def.opacity ?? 1, def.opacity ?? 1, 0],
  );

  return (
    <motion.path
      d={def.d}
      stroke={def.stroke}
      strokeWidth={def.strokeWidth}
      fill="none"
      strokeLinecap="round"
      style={{ pathLength, opacity }}
    />
  );
}

/* ─── public component ──────────────────────────────────────────────────── */
export function AnimatedLines({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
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
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: "100%", height: "100%", display: "block" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((def, i) => (
          <AnimatedPath key={i} def={def} scrollYProgress={scrollYProgress} />
        ))}
      </svg>
    </div>
  );
}
