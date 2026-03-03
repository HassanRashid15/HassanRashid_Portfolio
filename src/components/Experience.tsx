import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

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
  },
];

function ParallaxNumber({ children }: { children: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  return (
    <motion.div ref={ref} style={{ y }} className="select-none pointer-events-none">
      {children}
    </motion.div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-32 overflow-hidden"
      style={{
        background: "#0a0a0a",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Import fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,300&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');

        .exp-card {
          position: relative;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 2px;
          overflow: hidden;
          transition: border-color 0.4s ease;
        }
        .exp-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 60%);
          pointer-events: none;
        }
        .exp-card:hover {
          border-color: rgba(255,220,100,0.25);
        }
        .exp-card:hover .card-accent-line {
          width: 100%;
        }
        .card-accent-line {
          position: absolute;
          top: 0; left: 0;
          height: 1px;
          width: 0%;
          background: linear-gradient(90deg, #ffdc64, transparent);
          transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .skill-tag {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 10px;
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.4);
          transition: all 0.2s;
        }
        .skill-tag:hover {
          border-color: #ffdc64;
          color: #ffdc64;
        }
        .section-label {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,220,100,0.8);
        }
      `}</style>

      {/* Noise overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.5,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24"
        >
          <p className="section-label mb-6">Professional Journey</p>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(52px, 8vw, 96px)",
                fontWeight: 900,
                lineHeight: 0.9,
                color: "#f5f5f5",
                letterSpacing: "-0.02em",
              }}
            >
              Work{" "}
              <span style={{ color: "#ffdc64", fontStyle: "italic" }}>
                History
              </span>
              .
            </h2>
            <p
              style={{
                maxWidth: "360px",
                color: "rgba(255,255,255,0.35)",
                fontSize: "14px",
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              Growing through real-world challenges, building production-grade
              interfaces, and constantly pushing the craft forward.
            </p>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: "1px",
              background: "linear-gradient(90deg, rgba(255,220,100,0.5), rgba(255,255,255,0.05) 60%, transparent)",
              transformOrigin: "left",
              marginTop: "40px",
            }}
          />
        </motion.div>

        {/* Experience List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="exp-card"
            >
              <div className="card-accent-line" />

              <div className="grid" style={{ gridTemplateColumns: "1fr", padding: "40px" }}>

                {/* Top row */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr auto",
                    gap: "32px",
                    alignItems: "start",
                    marginBottom: "32px",
                  }}
                >
                  {/* Large number */}
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(48px, 6vw, 80px)",
                      fontWeight: 900,
                      lineHeight: 1,
                      color: "rgba(255,255,255,0.04)",
                      letterSpacing: "-0.04em",
                      marginTop: "-8px",
                      minWidth: "80px",
                    }}
                  >
                    <ParallaxNumber>{exp.id}</ParallaxNumber>
                  </div>

                  {/* Company + Title */}
                  <div>
                    <div className="section-label" style={{ marginBottom: "8px" }}>
                      {exp.title}
                    </div>
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(28px, 4vw, 42px)",
                        fontWeight: 700,
                        color: "#f5f5f5",
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {exp.company}
                      <span style={{ color: "#ffdc64" }}>.</span>
                    </h3>
                  </div>

                  {/* Meta */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "8px",
                      textAlign: "right",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 12px",
                        background: exp.duration === "Current" ? "rgba(255,220,100,0.12)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${exp.duration === "Current" ? "rgba(255,220,100,0.3)" : "rgba(255,255,255,0.08)"}`,
                        color: exp.duration === "Current" ? "#ffdc64" : "rgba(255,255,255,0.4)",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {exp.duration}
                    </span>
                    <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)", fontWeight: 300 }}>
                      {exp.period}
                    </span>
                    <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", fontWeight: 300 }}>
                      📍 {exp.location}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "rgba(255,255,255,0.05)", marginBottom: "28px" }} />

                {/* Description + Skills row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "48px", alignItems: "start" }}>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.45)",
                      fontSize: "14px",
                      lineHeight: 1.8,
                      fontWeight: 300,
                      maxWidth: "620px",
                    }}
                  >
                    {exp.description}
                  </p>

                  {/* Skills */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end", flexShrink: 0 }}>
                    {exp.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            marginTop: "80px",
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.05)" }} />
          <span className="section-label" style={{ opacity: 0.5 }}>
            And the story continues →
          </span>
        </motion.div>
      </div>
    </section>
  );
}