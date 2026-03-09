import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const experiences = [
  {
    id: "01",
    title: "Jr Frontend Developer",
    company: "CyberNest",
    period: "Oct 2023 — Oct 2024",
    duration: "1 year",
    location: "Sahiwal, Pakistan",
    type: "Full-time",
    description:
      "Began as a Frontend Intern and rapidly promoted to Junior Developer through dedication and continuous growth. Built responsive, visually polished web applications using modern UI frameworks, applied best coding practices, and integrated AI-powered tools to boost efficiency. Developed deep expertise in design accuracy, cross-browser compatibility, and performance optimization under senior mentorship.",
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript", "AI Tools"],
    color: "#c8f542",
  },
  {
    id: "02",
    title: "Jr Frontend Developer",
    company: "DevStitch",
    period: "Oct 2024 — Present",
    duration: "Current",
    location: "Sahiwal, Pakistan",
    type: "Full-time",
    description:
      "Specializing in converting complex Figma designs into pixel-perfect, fully responsive web interfaces. Focused on cross-browser and cross-device compatibility, UI component debugging, and maintaining high-quality visual standards. Collaborate closely with design and development teams while leveraging modern frontend tools and AI-powered technologies to accelerate delivery.",
    skills: ["Figma to Code", "UI/UX", "JavaScript", "Responsive Design", "Optimization"],
    color: "#42c8f5",
  },
];

function MarqueeStrip() {
  const items = ["FRONTEND DEV", "UI/UX", "REACT", "NEXT.JS", "FIGMA TO CODE", "RESPONSIVE"];
  return (
    <div
      style={{
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "14px 0",
        marginBottom: "80px",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: "0", whiteSpace: "nowrap", width: "200%" }}
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: i % 2 === 0 ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.04)",
              padding: "0 32px",
              textTransform: "uppercase",
            }}
          >
            {item} ◆
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ExpCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xLeft = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.4]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      initial={{ y: 60 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;700;800;900&family=Bebas+Neue&display=swap');

        .exp-row {
          position: relative;
          cursor: default;
        }
        .exp-row::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 1px;
          background: rgba(255,255,255,0.06);
          transition: background 0.3s;
        }
        .exp-row:hover::after {
          background: rgba(255,255,255,0.14);
        }
      `}</style>

      <div
        className="exp-row"
        style={{
          padding: "52px 0",
          display: "grid",
          gridTemplateColumns: "64px 1fr",
          gap: "48px",
        }}
      >
        {/* Index column */}
        <div style={{ paddingTop: "6px" }}>
          <motion.div
            style={{ x: xLeft }}
            animate={{ color: hovered ? exp.color : "rgba(255,255,255,0.08)" }}
            transition={{ duration: 0.3 }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "72px",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              {exp.id}
            </div>
          </motion.div>
        </div>

        {/* Main content */}
        <div>
          {/* Header row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "28px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            {/* Left: Title + Company */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    padding: "3px 10px",
                  }}
                >
                  {exp.title}
                </span>
                <AnimatePresence>
                  {exp.duration === "Current" && (
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "8px",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: exp.color,
                        border: `1px solid ${exp.color}`,
                        padding: "3px 10px",
                      }}
                    >
                      ● Live
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <motion.h3
                animate={{ x: hovered ? 6 : 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 900,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: "#f0f0f0",
                }}
              >
                {exp.company}
                <motion.span
                  animate={{ color: hovered ? exp.color : "rgba(255,255,255,0.15)" }}
                  transition={{ duration: 0.3 }}
                >
                  _
                </motion.span>
              </motion.h3>
            </div>

            {/* Right: Meta */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: "8px",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.05em",
                }}
              >
                {exp.period}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.2)",
                  letterSpacing: "0.05em",
                }}
              >
                📍 {exp.location}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.18)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {exp.type}
              </span>
            </div>
          </div>

          {/* Description + skills row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 200px",
              gap: "40px",
              alignItems: "start",
            }}
          >
            <p
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: 1.85,
                color: "rgba(255,255,255,0.38)",
                maxWidth: "640px",
              }}
            >
              {exp.description}
            </p>

            {/* Skills vertical stack */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {exp.skills.map((skill, si) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + si * 0.06, duration: 0.5, ease: "easeOut" }}
                  whileHover={{ x: -4 }}
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.28)",
                    padding: "8px 14px",
                    borderLeft: `2px solid rgba(255,255,255,0.06)`,
                    cursor: "default",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = exp.color;
                    (e.currentTarget as HTMLDivElement).style.color = exp.color;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = "rgba(255,255,255,0.06)";
                    (e.currentTarget as HTMLDivElement).style.color = "rgba(255,255,255,0.28)";
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom accent bar */}
          <motion.div
            animate={{ scaleX: hovered ? 1 : 0, originX: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              marginTop: "36px",
              height: "1px",
              background: `linear-gradient(90deg, ${exp.color}, transparent)`,
              transformOrigin: "left",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      style={{
        background: "#080808",
        fontFamily: "'Syne', sans-serif",
        position: "relative",
        overflow: "hidden",
        paddingBottom: "120px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;700;800;900&family=Bebas+Neue&display=swap');
      `}</style>

      {/* Subtle grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Large bg text */}
      <div
        style={{
          position: "absolute",
          top: "60px",
          right: "-40px",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(120px, 22vw, 280px)",
          color: "rgba(255,255,255,0.018)",
          lineHeight: 1,
          letterSpacing: "-0.04em",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        EXP
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "0 40px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{ paddingTop: "120px", paddingBottom: "60px" }}
        >
          {/* Label row */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(255,255,255,0.3)",
                transformOrigin: "left",
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.35)",
              }}
            >
              Professional Journey
            </span>
          </div>

          {/* Main title */}
          <div style={{ overflow: "hidden" }}>
            <motion.h2
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(72px, 13vw, 160px)",
                fontWeight: 400,
                lineHeight: 0.88,
                letterSpacing: "-0.02em",
                color: "#f0f0f0",
                marginBottom: "0",
              }}
            >
              Work
            </motion.h2>
          </div>
          <div style={{ overflow: "hidden" }}>
            <motion.div
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "flex", alignItems: "flex-end", gap: "20px", flexWrap: "wrap" }}
            >
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "clamp(72px, 13vw, 160px)",
                  fontWeight: 400,
                  lineHeight: 0.88,
                  letterSpacing: "-0.02em",
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(255,255,255,0.3)",
                }}
              >
                History
              </span>
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "13px",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.28)",
                  lineHeight: 1.8,
                  maxWidth: "280px",
                  paddingBottom: "12px",
                }}
              >
                Growing through real-world challenges, building production-grade interfaces, and constantly pushing the craft forward.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Marquee */}
        <MarqueeStrip />

        {/* Experience Cards */}
        <div>
          {experiences.map((exp, index) => (
            <ExpCard key={exp.id} exp={exp} index={index} />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            marginTop: "100px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "32px",
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.15)",
            }}
          >
            {new Date().getFullYear()} — Ongoing
          </span>
          <motion.span
            whileHover={{ x: 6 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              cursor: "default",
            }}
          >
            The story continues →
          </motion.span>
        </motion.div>

      </div>
    </section>
  );
}