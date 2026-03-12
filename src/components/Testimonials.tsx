import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useCallback, memo } from "react";
import { Quote, ExternalLink, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import recommendationsData from "@/data/Recommendations.json";

const recommendations = recommendationsData.recommendations;

export const Testimonials = memo(function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugin = React.useMemo(
    () => Autoplay({ delay: 4000, stopOnInteraction: true }),
    []
  );

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);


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
      className="py-24 px-4 md:px-8 lg:px-16 bg-transparent relative overflow-hidden"
    >
      {/* Background decorations */}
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
        {/* Header */}
        <motion.div className="mb-12 text-center flex justify-center flex-col" variants={itemVariants}>
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Star className="w-4 h-4 text-primary fill-primary" />
            <p className="text-primary font-mono text-sm font-semibold">04. Testimonials</p>
          </motion.div> */}

          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl text-white xl:text-5xl font-bold mb-0 mx-auto text-center"
            variants={itemVariants}
          >
            What People <span className="text-gradient glow-text">Say</span><span>.</span>
          </motion.h2>

          <motion.p className="text-white/90 max-w-2xl mx-auto text-base md:text-lg" variants={itemVariants}>
            Feedback from clients and colleagues I've had the pleasure to work with.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
          />
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          variants={itemVariants}
          className="relative px-0 md:px-8 lg:px-12 mb-12 md:mb-8"
        >
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[plugin]}
          >
            <CarouselContent>
              {recommendations.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    className="testimonial-card glass-card border border-white/10 rounded-2xl p-4 md:p-6 h-full flex flex-col shadow-sm relative overflow-hidden"
                    // whileHover={{ y: -5, scale: 1.02 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {/* Hover gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0"
                    />

                    <div className="relative z-10">
                      {/* Quote Icon */}
                      <motion.div
                        className="mb-4"
                        initial={{ rotate: -10, scale: 0.8 }}
                        animate={isInView ? { rotate: 0, scale: 1 } : {}}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <Quote className="w-8 h-8 text-primary/30" />
                      </motion.div>

                      {/* Testimonial Text */}
                      <div className="flex-grow min-h-[120px] mb-6">
                        <p className="text-white/80 line-clamp-6 leading-relaxed text-sm md:text-base">
                          "{testimonial.text}"
                        </p>
                      </div>

                      {/* Author Info */}
                      <div className="pt-4 border-t border-border mt-auto">
                        <div className="flex items-start gap-4">
                          <motion.div
                            className="flex-shrink-0"
                            whileHover={{ scale: 1.1 }}
                          >
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-semibold border-2 border-primary/20">
                              {testimonial.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
                            </div>
                          </motion.div>

                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-white/90 mb-0 text-base">{testimonial.name}</div>
                            <p className="text-sm text-white/80 font-semibold line-clamp-2">{testimonial.title}</p>
                            <p className="text-xs font-bold text-white mt-1">{testimonial.company}</p>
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
                              <ExternalLink className="w-5 h-5" />
                            </motion.a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90 border-primary" />
            <CarouselNext className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90 border-primary" />
          </Carousel>
          
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === current - 1
                    ? "bg-primary w-6 h-1.5 rounded-sm"
                    : "bg-muted-foreground/40 hover:bg-muted-foreground/60"
                }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
