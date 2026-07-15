import React, { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, ExternalLink } from "lucide-react";
import recommendationsData from "@/data/Recommendations.json";
import { ScrollFloatText } from "@/components/ScrollFloatText";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LogoLoop } from "@/components/LogoLoop";
import type { LogoItem } from "@/components/LogoLoop";

const recommendations = recommendationsData.recommendations;

const getConciseQuote = (fullText: string, name: string): string => {
  const quotes: { [key: string]: string } = {
    "Mohsin Rashid": "Really impressed by his growth as a front-end developer with a real talent for learning new skills quickly.",
    "Muhammad Awais": "Highly dependable frontend developer who creates functional, visually appealing, and responsive user interfaces.",
    "Abdul Qadir": "Exceptional frontend developer with impressive expertise in HTML, CSS, JavaScript, React, and UI/UX design.",
    "Noman Rashid": "Talented frontend developer with strong expertise in JavaScript and React who made a significant impact on our projects.",
    "Hamza Mujahid": "Dedicated, hard working and one of the most skilled people in his respective area.",
    "Zain Ul Abideen": "Consistently delivered quality work, met deadlines, and communicated effectively with the team.",
    "Junaid Arshad": "Talented Frontend Developer with strong command of modern web technologies and keen eye for design.",
    "Asad Ul haq": "Excellent Frontend Developer & UI/UX Designer who delivers clean, responsive, and pixel-perfect interfaces.",
    "Abdul Saboor Khan": "Reliable and consistent team member with solid understanding of frontend technologies.",
  };
  return quotes[name] || (fullText.length > 120 ? fullText.substring(0, 120) + "..." : fullText);
};

type Recommendation = (typeof recommendations)[number];

function TestimonialCard({ testimonial }: { testimonial: Recommendation }) {
  return (
    <div className="group/card relative w-[min(100vw-2rem,320px)] shrink-0 border border-white/10 rounded-2xl p-6 flex flex-col shadow-sm overflow-hidden bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 hover:-translate-y-1 cursor-default">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="relative z-10 flex flex-col flex-1 min-h-0">
        <div className="mb-4">
          <Quote className="w-8 h-8 text-primary/40" />
        </div>

        <div className="flex-grow min-h-[100px] mb-6">
          <p className="text-white/90 leading-relaxed text-sm md:text-base font-medium">
            &ldquo;{getConciseQuote(testimonial.text, testimonial.name)}&rdquo;
          </p>
        </div>

        <div className="pt-4 border-t border-white/20 mt-auto">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-semibold border-2 border-primary/20 text-sm">
                {testimonial.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-white/90 text-sm">{testimonial.name}</div>
              <p className="text-xs text-white/70 line-clamp-1">{testimonial.title}</p>
              <p className="text-xs font-semibold text-white/60 mt-1">{testimonial.company}</p>
            </div>
            {testimonial.linkedInUrl && (
              <a
                href={testimonial.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 text-primary hover:text-primary/80 transition-colors hover:scale-110 inline-block"
                aria-label={`View ${testimonial.name}'s LinkedIn profile`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export const Testimonials = memo(function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  const logos: LogoItem[] = useMemo(
    () => recommendations.map(t => ({ node: <TestimonialCard testimonial={t} /> })),
    []
  );

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-16 sm:py-24 bg-transparent relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 mb-12 text-center">
        <motion.div
          className="flex justify-center flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-white xl:text-5xl font-bold mb-0 mx-auto text-center flex flex-wrap items-center justify-center gap-x-2">
            <ScrollFloatText
              segments={[
                { text: "What People" },
                { text: "Can Say", className: "text-gradient glow-text" },
                { text: ".", className: "text-white" },
              ]}
            />
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base md:text-lg mt-4">
            <ScrollReveal delay={0.15}>
              What colleagues and clients say about working with me.
            </ScrollReveal>
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
          />
        </motion.div>
      </div>

      <motion.div
        className="space-y-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <LogoLoop
          logos={logos}
          speed={50}
          direction="left"
          logoHeight={220}
          gap={24}
          pauseOnHover
          fadeOut
          fadeOutColor="#0a0a0a"
          ariaLabel="Testimonials row 1"
          className="py-3"
        />
        <LogoLoop
          logos={logos}
          speed={50}
          direction="right"
          logoHeight={220}
          gap={24}
          pauseOnHover
          fadeOut
          fadeOutColor="#0a0a0a"
          ariaLabel="Testimonials row 2"
          className="py-3"
        />
      </motion.div>
    </section>
  );
});

Testimonials.displayName = "Testimonials";
