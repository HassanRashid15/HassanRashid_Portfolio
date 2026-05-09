
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { AnimatedLines } from "./AnimatedLines";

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 48, filter: "blur(8px)", scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <section
      id="experience"
      className="py-20 md:py-24 relative overflow-hidden"
    >
      <AnimatedLines variant="experience" speed={0.8} />
      {/* Background — aligned with Projects / Contact */}
      {/* <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br from-primary/12 via-purple-500/8 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-accent/10 via-primary/8 to-transparent rounded-full blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(110,6,242,0.06),transparent)]" />
      </div> */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section header — same pattern as About / Projects */}
          <div className="text-center mb-14 md:mb-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-primary font-mono text-sm font-semibold tracking-wider uppercase mb-3"
            >
              Professional journey
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.65,
                delay: 0.1,
                type: "spring",
                stiffness: 80,
                damping: 14,
              }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white"
            >
              Work <span className="text-primary glow-text">History</span>
              <span className="text-white">.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 max-w-2xl mx-auto text-center text-base md:text-lg leading-relaxed"
            >
              Growing through real-world challenges, building production-grade
              interfaces, and pushing the craft forward.
            </motion.p>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3, type: "spring", stiffness: 50, damping: 18 }}
              className="mt-8 mx-auto h-1 w-24 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full relative overflow-hidden"
            >
              <motion.div
                animate={{ x: [-80, 80] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Timeline + cards */}
        <motion.div
          className="max-w-4xl mx-auto relative"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Vertical line */}
          <div
            className="absolute left-0 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden sm:block"
            aria-hidden
          />

          <div className="space-y-8 md:space-y-10">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                variants={itemVariants}
                className="relative sm:pl-14 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-6 top-8 -translate-x-1/2 hidden sm:flex items-center justify-center">
                  <span className="w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_rgba(110,6,242,0.6)] ring-4 ring-background" />
                </div>

                <motion.div
                  className="rounded-xl sm:rounded-2xl border border-gray-700/80 bg-card/40 backdrop-blur-sm overflow-hidden"
                  whileHover={{
                    y: -6,
                    scale: 1.015,
                    borderColor: "rgba(16,185,129,0.4)",
                    boxShadow: "0 20px 48px rgba(16,185,129,0.10)",
                  }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Top accent — matches skill cards in About */}
                  <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-transparent" />

                  <div className="p-5 sm:p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-xs font-medium text-primary">
                            <Briefcase className="w-3.5 h-3.5" />
                            {exp.title}
                          </span>
                          {exp.duration === "Current" && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                          {exp.company}
                          <span className="text-primary">.</span>
                        </h3>
                      </div>
                      <div className="flex flex-col gap-1.5 text-sm text-white/55 shrink-0">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary/80" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary/80" />
                          {exp.location}
                        </span>
                        <span className="text-xs uppercase tracking-wider text-white/40">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-block px-3 py-1 rounded-full text-xs font-medium
                          bg-primary/10 border border-primary/25 text-white/90
                          hover:bg-primary/20 hover:border-primary/40 transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>

          {/* Footer line — subtle, matches site tone */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs font-mono uppercase tracking-widest"
          >
            <span>{new Date().getFullYear()} — Ongoing</span>
            <span className="text-white/30">The story continues</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
