import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Quote, ExternalLink } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import recommendationsData from "@/data/Recommendations.json";

const recommendations = recommendationsData.recommendations;

// Custom Arrow Components
interface ArrowProps {
  onClick?: () => void;
}

function NextArrow(props: ArrowProps) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:bg-primary/90 transition-all duration-300 hidden md:flex items-center justify-center"
      aria-label="Next testimonial"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>
  );
}

function PrevArrow(props: ArrowProps) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:bg-primary/90 transition-all duration-300 hidden md:flex items-center justify-center"
      aria-label="Previous testimonial"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
  );
}

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [maxHeight, setMaxHeight] = useState(0);

  // This effect would need to be adjusted based on your actual implementation
  // For now, we'll use CSS Grid approach which is more reliable
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1280, // xl breakpoint
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024, // lg breakpoint
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640, // sm breakpoint
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
        },
      },
    ],
    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-muted-foreground/30 hover:bg-muted-foreground/50 transition-all duration-300"></div>
    ),
    dotsClass: "slick-dots !bottom-[-40px]",
  };

  // Function to ensure all cards have equal height
  const equalizeCardHeights = () => {
    if (typeof window !== "undefined") {
      const cards = document.querySelectorAll(".testimonial-card");
      let maxCardHeight = 0;

      // Reset heights first
      cards.forEach(card => {
        (card as HTMLElement).style.height = "auto";
      });

      // Find the maximum height
      cards.forEach(card => {
        const cardHeight = (card as HTMLElement).offsetHeight;
        if (cardHeight > maxCardHeight) {
          maxCardHeight = cardHeight;
        }
      });

      // Apply the maximum height to all cards
      cards.forEach(card => {
        (card as HTMLElement).style.height = `${maxCardHeight}px`;
      });
    }
  };

  // Use effect to equalize heights on mount and window resize
  useEffect(() => {
    // Initial equalization
    equalizeCardHeights();

    // Re-equalize on window resize
    window.addEventListener("resize", equalizeCardHeights);

    // Re-equalize when slider changes (with a delay for animation)
    const handleSlideChange = () => {
      setTimeout(equalizeCardHeights, 100);
    };

    const slider = document.querySelector(".slick-slider");
    if (slider) {
      slider.addEventListener("transitionend", handleSlideChange);
    }

    return () => {
      window.removeEventListener("resize", equalizeCardHeights);
      if (slider) {
        slider.removeEventListener("transitionend", handleSlideChange);
      }
    };
  }, []);

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-20 px-4 md:px-8 lg:px-16 bg-background"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-primary font-semibold mb-2"
          >
            04. Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Recommendations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Feedback from clients and colleagues I've had the pleasure to work
            with.
          </motion.p>
        </div>

        {/* Testimonials Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative px-8 md:px-12"
        >
          <Slider {...settings}>
            {recommendations.map((testimonial, index) => (
              <div key={index} className="px-3 h-full">
                <div className="testimonial-card bg-card border border-border rounded-lg p-6 h-full flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-primary/20" />
                  </div>

                  {/* Testimonial Text - Fixed height with flex-grow */}
                  <div className="flex-grow min-h-[120px] mb-6">
                    <p className="text-muted-foreground line-clamp-6">
                      "{testimonial.text}"
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="pt-4 border-t border-border mt-auto">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </div>
                      </div>

                      {/* Name and Title */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-foreground mb-1">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {testimonial.title}
                        </p>
                        <p className="text-sm text-muted-foreground/70">
                          {testimonial.company}
                        </p>
                      </div>

                      {/* LinkedIn Link */}
                      {testimonial.linkedInUrl && (
                        <a
                          href={testimonial.linkedInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-shrink-0 text-primary hover:text-primary/80 transition-colors"
                          aria-label={`View ${testimonial.name}'s LinkedIn profile`}
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </motion.div>

        {/* Custom Styles for Slick Dots */}
        <style>{`
          .slick-dots li button:before {
            display: none;
          }
          .slick-dots li.slick-active div {
            background-color: hsl(var(--primary));
            width: 1.2rem;
          }
          .slick-dots li {
            margin: 0 4px;
          }
          
          /* Ensure all slides have the same height */
          .slick-slide {
            height: auto;
          }
          .slick-slide > div {
            height: 100%;
          }
          .slick-track {
            display: flex !important;
            align-items: stretch;
          }
          .slick-track .slick-slide {
            display: flex !important;
            height: auto !important;
          }
        `}</style>
      </motion.div>
    </section>
  );
}