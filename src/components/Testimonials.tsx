'use client';

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, memo } from "react";
import { Quote, ExternalLink } from "lucide-react";
import recommendationsData from "@/data/Recommendations.json";
import { cn } from "@/lib/utils";
import { ScrollFloatText } from "@/components/effects/ScrollFloatText";
import { ScrollReveal } from "@/components/effects/ScrollReveal";
import BorderGlow from "@/components/effects/BorderGlow";
import "./Testimonials.css";

const recommendations = recommendationsData.recommendations;

// Function to extract concise quotes from longer testimonials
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
    "Abdul Saboor Khan": "Reliable and consistent team member with solid understanding of frontend technologies."
  };

  return quotes[name] || fullText.length > 120 ? fullText.substring(0, 120) + "..." : fullText;
};

type Recommendation = (typeof recommendations)[number];

const TestimonialMarqueeGroup = memo(function TestimonialMarqueeGroup({
  items,
  groupId,
  reverse = false,
}: {
  items: Recommendation[];
  groupId: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 gap-6 pr-6 testimonials-marquee-group",
        reverse ? "animate-testimonials-marquee-reverse" : "animate-testimonials-marquee"
      )}
    >
      {items.map((testimonial) => (
        <motion.div
          key={`${groupId}-${testimonial.name}`}
          className="testimonial-card w-[min(100vw-2rem,320px)] shrink-0"
          whileHover={{ y: -5, scale: 1.02 }}
        >
          <BorderGlow
            edgeSensitivity={0}
            glowColor="120 100 40"
            backgroundColor="#120F17"
            borderRadius={16}
            glowRadius={20}
            glowIntensity={1}
            coneSpread={25}
            animated={false}
            colors={['#12b76a', '#12b76a99', '#12b76a55']}
            className="h-full flex flex-col"
          >
            <div className="p-6 flex flex-col flex-1 min-h-0">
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
                    <motion.a
                      href={testimonial.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 text-primary hover:text-primary/80 transition-colors"
                      aria-label={`View ${testimonial.name}'s LinkedIn profile`}
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  )}
                </div>
              </div>
            </div>
          </BorderGlow>
        </motion.div>
      ))}
    </div>
  );
});

TestimonialMarqueeGroup.displayName = "TestimonialMarqueeGroup";

export const Testimonials = memo(function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-transparent relative overflow-hidden"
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

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto"
      >
        <motion.div className="mb-12 text-center flex justify-center flex-col" variants={itemVariants}>
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl text-white xl:text-5xl font-bold mb-0 mx-auto text-center flex flex-wrap items-center justify-center gap-x-2"
            variants={itemVariants}
          >
            <ScrollFloatText
              segments={[
                { text: "What People" },
                { text: "Can Say", className: "text-gradient glow-text" },
                { text: ".", className: "text-white" },
              ]}
            />
          </motion.h2>

          <motion.p className="text-white/90 max-w-2xl mx-auto text-sm sm:text-base md:text-lg" variants={itemVariants}>
            <ScrollReveal delay={0.15}>
              What colleagues and clients say about working with me.
            </ScrollReveal>
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="relative mb-12 md:mb-8 space-y-8 sm:space-y-10"
        >
          <div className="relative w-full overflow-hidden testimonials-mask">
            <div className="flex w-full min-w-0 md:w-max md:min-w-full py-3 testimonials-marquee-track testimonials-marquee-outer">
              <TestimonialMarqueeGroup items={recommendations} groupId="a" />
              <TestimonialMarqueeGroup items={recommendations} groupId="b" />
            </div>
          </div>
          <div className="relative w-full overflow-hidden testimonials-mask">
            <div className="flex w-full min-w-0 md:w-max md:min-w-full py-3 testimonials-marquee-track testimonials-marquee-outer">
              <TestimonialMarqueeGroup items={recommendations} groupId="c" reverse />
              <TestimonialMarqueeGroup items={recommendations} groupId="d" reverse />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
});

Testimonials.displayName = "Testimonials";
