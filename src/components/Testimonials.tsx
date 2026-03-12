import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useCallback, memo } from "react";
import { Quote, ExternalLink, Star } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import recommendationsData from "@/data/Recommendations.json";

const recommendations = recommendationsData.recommendations;

interface ArrowProps {
  onClick?: () => void;
}

function NextArrow(props: ArrowProps) {
  const { onClick } = props;
  return (
    <motion.button
      onClick={onClick}
      className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:bg-primary/90 transition-all duration-300 hidden md:flex items-center justify-center"
      aria-label="Next testimonial"
      // whileHover={{ scale: 1.1, x: 3 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </motion.button>
  );
}

function PrevArrow(props: ArrowProps) {
  const { onClick } = props;
  return (
    <motion.button
      onClick={onClick}
      className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:bg-primary/90 hidden md:flex items-center justify-center"
      aria-label="Previous testimonial"
      // whileHover={{ scale: 1.1, x: -3 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </motion.button>
  );
}

export const Testimonials = memo(function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1, arrows: true, dots: true } },
      { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1, arrows: false, dots: true, centerMode: true, centerPadding: '20px' } },
    ],
    customPaging: () => (
      <div className="w-2 h-2 rounded-full bg-muted-foreground/40 hover:bg-muted-foreground/60 transition-all duration-300"></div>
    ),
    dotsClass: "slick-dots !bottom-[-50px] md:!bottom-[-40px]",
  };

  const equalizeCardHeights = useCallback(() => {
    if (typeof window !== "undefined") {
      const cards = document.querySelectorAll(".testimonial-card");
      let maxCardHeight = 0;
      
      // Reset heights first
      cards.forEach(card => {
        (card as HTMLElement).style.height = "auto";
      });
      
      // Find max height
      cards.forEach(card => {
        const cardHeight = (card as HTMLElement).scrollHeight;
        if (cardHeight > maxCardHeight) maxCardHeight = cardHeight;
      });
      
      // Apply max height
      if (maxCardHeight > 0) {
        cards.forEach(card => {
          (card as HTMLElement).style.height = `${maxCardHeight}px`;
        });
      }
    }
  }, []);

  useEffect(() => {
    equalizeCardHeights();
    window.addEventListener("resize", equalizeCardHeights, { passive: true });
    const handleSlideChange = () => setTimeout(equalizeCardHeights, 100);
    const slider = document.querySelector(".slick-slider");
    if (slider) slider.addEventListener("transitionend", handleSlideChange, { passive: true });
    return () => {
      window.removeEventListener("resize", equalizeCardHeights);
      if (slider) slider.removeEventListener("transitionend", handleSlideChange);
    };
  }, [equalizeCardHeights]);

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
    <section ref={ref} id="testimonials" className="py-24 px-4 md:px-8 lg:px-16 bg-transparent relative overflow-hidden">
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

        {/* Testimonials Slider */}
        <motion.div
          variants={itemVariants}
          className="relative px-0 md:px-8 lg:px-12 mb-12 md:mb-8"
        >
          <Slider {...settings}>
            {recommendations.map((testimonial, index) => (
              <div key={index} className="px-1 md:px-3 h-full">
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
              </div>
            ))}
          </Slider>
        </motion.div>

        {/* Custom Styles */}
        <style>{`
          .slick-dots li button:before { display: none; }
          .slick-dots li.slick-active div { 
            background-color: hsl(var(--primary)); 
            width: 1.5rem;
            height: 6px;
            border-radius:3px;
          }
          .slick-dots li { margin: 0 3px; }
          .slick-dots { 
            display: flex !important;
            justify-content: center;
            align-items: center;
            gap: 6px;
          }
          .slick-slide { height: auto; }
          .slick-slide > div { height: 100%; }
          .slick-track { display: flex !important; align-items: stretch; }
          .slick-track .slick-slide { display: flex !important; height: auto !important; }
          
          /* Mobile specific styles */
          @media (max-width: 768px) {
            .slick-dots {
              bottom: -30px !important;
            }
            .slick-dots li div {
              width: 8px !important;
              height: 8px !important;
            }
            .slick-dots li.slick-active div {
              width: 20px !important;
              height: 6px !important;
            }
            .slick-slide {
              padding: 0 4px !important;
            }
            .testimonial-card {
              min-height: 300px !important;
              padding: 1rem !important;
              margin: 0 4px !important;
            }
            .testimonial-card .flex-grow {
              min-height: 100px !important;
            }
          }
          
          /* Small mobile */
          @media (max-width: 640px) {
            .slick-dots {
              bottom: -20px !important;
            }
            .slick-slide {
              padding: 0 8px !important;
            }
            .testimonial-card {
              min-height: 350px !important;
              padding: 1.25rem !important;
              margin: 0 8px !important;
            }
            .testimonial-card .text-white\\/80 {
              font-size: 0.875rem !important;
              line-height: 1.4 !important;
              margin-bottom: 0.75rem !important;
            }
            .testimonial-card .border-t {
              margin-top: 0.5rem !important;
              padding-top: 0.75rem !important;
            }
          }
        `}</style>
      </motion.div>
    </section>
  );
});

Testimonials.displayName = 'Testimonials';
