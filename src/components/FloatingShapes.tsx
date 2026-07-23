'use client';

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type ShapeType = "ring" | "dot" | "cross" | "triangle" | "square" | "arc" | "dots-grid";

interface ShapeDef {
  id: string;
  type: ShapeType;
  x: string;
  y: string;
  size: number;
  color: string;
  strokeWidth?: number;
  opacity: number;
  yRange: [number, number];
  xRange?: [number, number];
  rotate?: [number, number];
  scale?: [number, number];
}

type Variant = "hero" | "about" | "projects" | "services" | "experience" | "contact";

const SHAPES: Record<Variant, ShapeDef[]> = {
  hero: [
    { id: "h1", type: "ring",       x: "4%",  y: "18%", size: 90,  color: "rgba(16,185,129,0.18)", strokeWidth: 1.5, opacity: 1, yRange: [-70, 70],   rotate: [0, 60]   },
    { id: "h2", type: "ring",       x: "89%", y: "65%", size: 160, color: "rgba(16,185,129,0.07)", strokeWidth: 1,   opacity: 1, yRange: [-40, 40],   rotate: [0, -40]  },
    { id: "h3", type: "dot",        x: "14%", y: "78%", size: 7,   color: "rgba(16,185,129,0.6)",                   opacity: 1, yRange: [-100, 100]                    },
    { id: "h4", type: "dot",        x: "79%", y: "14%", size: 5,   color: "rgba(255,255,255,0.25)",                 opacity: 1, yRange: [-60, 60],   xRange: [-20, 20] },
    { id: "h5", type: "cross",      x: "86%", y: "32%", size: 22,  color: "rgba(16,185,129,0.35)",                  opacity: 1, yRange: [-80, 80],   rotate: [0, 90]   },
    { id: "h6", type: "triangle",   x: "2%",  y: "52%", size: 28,  color: "rgba(16,185,129,0.13)",                  opacity: 1, yRange: [-70, 70],   rotate: [0, 120]  },
    { id: "h7", type: "ring",       x: "48%", y: "2%",  size: 220, color: "rgba(16,185,129,0.04)", strokeWidth: 1,   opacity: 1, yRange: [-25, 25]                      },
    { id: "h8", type: "square",     x: "70%", y: "84%", size: 16,  color: "rgba(16,185,129,0.22)",                  opacity: 1, yRange: [-90, 90],   rotate: [0, 180]  },
    { id: "h9", type: "dots-grid",  x: "92%", y: "5%",  size: 60,  color: "rgba(255,255,255,0.08)",                 opacity: 1, yRange: [-50, 50]                      },
  ],
  about: [
    { id: "a1", type: "ring",       x: "96%", y: "10%", size: 100, color: "rgba(16,185,129,0.12)", strokeWidth: 1.5, opacity: 1, yRange: [-60, 60],   rotate: [0, 80]   },
    { id: "a2", type: "cross",      x: "3%",  y: "20%", size: 20,  color: "rgba(16,185,129,0.30)",                  opacity: 1, yRange: [-90, 90],   rotate: [0, -90]  },
    { id: "a3", type: "dot",        x: "92%", y: "55%", size: 6,   color: "rgba(16,185,129,0.5)",                   opacity: 1, yRange: [-80, 80]                      },
    { id: "a4", type: "triangle",   x: "94%", y: "78%", size: 24,  color: "rgba(16,185,129,0.14)",                  opacity: 1, yRange: [-60, 60],   rotate: [0, -120] },
    { id: "a5", type: "ring",       x: "2%",  y: "72%", size: 70,  color: "rgba(16,185,129,0.10)", strokeWidth: 1,   opacity: 1, yRange: [-50, 50],   rotate: [0, 45]   },
    { id: "a6", type: "square",     x: "6%",  y: "45%", size: 12,  color: "rgba(255,255,255,0.12)",                 opacity: 1, yRange: [-100, 100], rotate: [0, 90]   },
    { id: "a7", type: "dots-grid",  x: "1%",  y: "5%",  size: 55,  color: "rgba(16,185,129,0.09)",                  opacity: 1, yRange: [-40, 40]                      },
    { id: "a8", type: "arc",        x: "88%", y: "30%", size: 80,  color: "rgba(16,185,129,0.14)", strokeWidth: 1.5, opacity: 1, yRange: [-70, 70],   rotate: [0, 60]   },
  ],
  projects: [
    { id: "p1", type: "ring",       x: "1%",  y: "8%",  size: 120, color: "rgba(16,185,129,0.10)", strokeWidth: 1,   opacity: 1, yRange: [-50, 50],   rotate: [0, -60]  },
    { id: "p2", type: "dot",        x: "97%", y: "15%", size: 7,   color: "rgba(16,185,129,0.55)",                  opacity: 1, yRange: [-90, 90]                      },
    { id: "p3", type: "cross",      x: "5%",  y: "50%", size: 18,  color: "rgba(16,185,129,0.25)",                  opacity: 1, yRange: [-80, 80],   rotate: [45, 135] },
    { id: "p4", type: "triangle",   x: "96%", y: "60%", size: 26,  color: "rgba(16,185,129,0.12)",                  opacity: 1, yRange: [-60, 60],   rotate: [0, 90]   },
    { id: "p5", type: "ring",       x: "93%", y: "82%", size: 80,  color: "rgba(16,185,129,0.08)", strokeWidth: 1,   opacity: 1, yRange: [-40, 40],   rotate: [0, 30]   },
    { id: "p6", type: "square",     x: "3%",  y: "82%", size: 14,  color: "rgba(255,255,255,0.10)",                 opacity: 1, yRange: [-100, 100], rotate: [0, 180]  },
    { id: "p7", type: "dots-grid",  x: "90%", y: "40%", size: 50,  color: "rgba(16,185,129,0.08)",                  opacity: 1, yRange: [-60, 60]                      },
    { id: "p8", type: "arc",        x: "2%",  y: "25%", size: 70,  color: "rgba(16,185,129,0.12)", strokeWidth: 1.5, opacity: 1, yRange: [-70, 70],   rotate: [-30, 30] },
  ],
  services: [
    { id: "s1", type: "ring",       x: "95%", y: "5%",  size: 90,  color: "rgba(16,185,129,0.12)", strokeWidth: 1.5, opacity: 1, yRange: [-60, 60],   rotate: [0, 50]   },
    { id: "s2", type: "dot",        x: "3%",  y: "25%", size: 5,   color: "rgba(16,185,129,0.5)",                   opacity: 1, yRange: [-80, 80]                      },
    { id: "s3", type: "cross",      x: "97%", y: "50%", size: 20,  color: "rgba(16,185,129,0.28)",                  opacity: 1, yRange: [-90, 90],   rotate: [0, -90]  },
    { id: "s4", type: "triangle",   x: "2%",  y: "70%", size: 22,  color: "rgba(16,185,129,0.14)",                  opacity: 1, yRange: [-70, 70],   rotate: [0, 120]  },
    { id: "s5", type: "arc",        x: "5%",  y: "90%", size: 65,  color: "rgba(16,185,129,0.11)", strokeWidth: 1.5, opacity: 1, yRange: [-50, 50],   rotate: [0, -45]  },
    { id: "s6", type: "dots-grid",  x: "88%", y: "75%", size: 55,  color: "rgba(255,255,255,0.06)",                 opacity: 1, yRange: [-40, 40]                      },
    { id: "s7", type: "square",     x: "92%", y: "30%", size: 13,  color: "rgba(16,185,129,0.20)",                  opacity: 1, yRange: [-100, 100], rotate: [0, 90]   },
  ],
  experience: [
    { id: "e1", type: "ring",       x: "2%",  y: "10%", size: 80,  color: "rgba(16,185,129,0.11)", strokeWidth: 1,   opacity: 1, yRange: [-55, 55],   rotate: [0, 60]   },
    { id: "e2", type: "cross",      x: "96%", y: "20%", size: 18,  color: "rgba(16,185,129,0.28)",                  opacity: 1, yRange: [-80, 80],   rotate: [0, 90]   },
    { id: "e3", type: "dot",        x: "6%",  y: "55%", size: 6,   color: "rgba(16,185,129,0.5)",                   opacity: 1, yRange: [-90, 90]                      },
    { id: "e4", type: "triangle",   x: "94%", y: "70%", size: 24,  color: "rgba(16,185,129,0.12)",                  opacity: 1, yRange: [-65, 65],   rotate: [0, -120] },
    { id: "e5", type: "ring",       x: "90%", y: "88%", size: 110, color: "rgba(16,185,129,0.06)", strokeWidth: 1,   opacity: 1, yRange: [-35, 35],   rotate: [0, -40]  },
    { id: "e6", type: "arc",        x: "3%",  y: "80%", size: 60,  color: "rgba(16,185,129,0.13)", strokeWidth: 1.5, opacity: 1, yRange: [-70, 70],   rotate: [-20, 40] },
  ],
  contact: [
    { id: "c1", type: "ring",       x: "5%",  y: "10%", size: 90,  color: "rgba(16,185,129,0.12)", strokeWidth: 1.5, opacity: 1, yRange: [-60, 60],   rotate: [0, 60]   },
    { id: "c2", type: "dot",        x: "92%", y: "20%", size: 6,   color: "rgba(16,185,129,0.5)",                   opacity: 1, yRange: [-90, 90]                      },
    { id: "c3", type: "cross",      x: "3%",  y: "65%", size: 18,  color: "rgba(16,185,129,0.3)",                   opacity: 1, yRange: [-80, 80],   rotate: [0, 90]   },
    { id: "c4", type: "triangle",   x: "95%", y: "75%", size: 22,  color: "rgba(16,185,129,0.13)",                  opacity: 1, yRange: [-65, 65],   rotate: [0, 120]  },
    { id: "c5", type: "dots-grid",  x: "88%", y: "55%", size: 50,  color: "rgba(255,255,255,0.06)",                 opacity: 1, yRange: [-45, 45]                      },
  ],
};

function ShapeSVG({ def }: { def: ShapeDef }) {
  const half = def.size / 2;
  switch (def.type) {
    case "ring":
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <circle cx={half} cy={half} r={half - (def.strokeWidth ?? 1.5)} stroke={def.color} strokeWidth={def.strokeWidth ?? 1.5} />
        </svg>
      );
    case "dot":
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <circle cx={half} cy={half} r={half} fill={def.color} />
        </svg>
      );
    case "cross": {
      const t = def.strokeWidth ?? 2;
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <line x1={half} y1={0} x2={half} y2={def.size} stroke={def.color} strokeWidth={t} strokeLinecap="round" />
          <line x1={0} y1={half} x2={def.size} y2={half} stroke={def.color} strokeWidth={t} strokeLinecap="round" />
        </svg>
      );
    }
    case "triangle": {
      const pts = `${half},2 ${def.size - 2},${def.size - 2} 2,${def.size - 2}`;
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <polygon points={pts} stroke={def.color} strokeWidth={def.strokeWidth ?? 1.5} fill="none" strokeLinejoin="round" />
        </svg>
      );
    }
    case "square": {
      const pad = 1;
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <rect x={pad} y={pad} width={def.size - pad * 2} height={def.size - pad * 2} stroke={def.color} strokeWidth={def.strokeWidth ?? 1.5} fill="none" />
        </svg>
      );
    }
    case "arc": {
      const r = half - (def.strokeWidth ?? 1.5);
      const startX = half - r;
      const endX = half + r;
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none">
          <path d={`M ${startX} ${half} A ${r} ${r} 0 0 1 ${endX} ${half}`} stroke={def.color} strokeWidth={def.strokeWidth ?? 1.5} strokeLinecap="round" fill="none" />
        </svg>
      );
    }
    case "dots-grid": {
      const cols = 4, rows = 4;
      const step = def.size / (cols - 1);
      const dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push(<circle key={`${r}-${c}`} cx={c * step} cy={r * step} r={1.5} fill={def.color} />);
        }
      }
      return (
        <svg width={def.size} height={def.size} viewBox={`0 0 ${def.size} ${def.size}`} fill="none" overflow="visible">
          {dots}
        </svg>
      );
    }
    default:
      return null;
  }
}

function AnimatedShape({ def, progress }: { def: ShapeDef; progress: import("framer-motion").MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], def.yRange);
  const x = def.xRange ? useTransform(progress, [0, 1], def.xRange) : undefined;
  const rotate = def.rotate ? useTransform(progress, [0, 1], def.rotate) : undefined;
  const scale = def.scale ? useTransform(progress, [0, 1], def.scale) : undefined;

  return (
    <motion.div
      style={{
        position: "absolute",
        left: def.x,
        top: def.y,
        y,
        x,
        rotate,
        scale,
        opacity: def.opacity,
        translateX: "-50%",
        translateY: "-50%",
        willChange: "transform",
        pointerEvents: "none",
      }}
    >
      <ShapeSVG def={def} />
    </motion.div>
  );
}

export function FloatingShapes({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const shapes = SHAPES[variant] ?? [];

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
      {shapes.map((def) => (
        <AnimatedShape key={def.id} def={def} progress={scrollYProgress} />
      ))}
    </div>
  );
}
