import { motion, useInView } from "framer-motion";
import { useRef, useMemo, memo } from "react";
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import { FaGithub } from "react-icons/fa";
import { Heart, ArrowUp } from "lucide-react";

export const Footer = memo(function Footer() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  // ✅ Properly typed social links
  const socialLinks: {
    icon: IconType;
    href: string;
    label: string;
  }[] = [
    { icon: FaGithub, href: "https://github.com/HassanRashid15?tab=repositories", label: "GitHub" },
    { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/hassan-rashid-61136823b/", label: "LinkedIn" },
    { icon: FaXTwitter, href: "https://x.com", label: "X" },
  ];

  return (
    <motion.footer
      ref={ref}
      className="py-8 pb-4 px-3 md:px-0"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          variants={itemVariants}
        >
          {/* Social Links */}
          <motion.div
            className="flex items-center gap-2"
            variants={itemVariants}
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg transition-colors"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Icon className="w-5 h-5 text-white hover:text-primary transition-colors" />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Copyright */}
          <motion.div className="text-center w-full" variants={itemVariants}>
            <motion.p
              className="font-medium text-white text-sm flex items-center gap-2 justify-center"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              &copy; {currentYear} All Rights Reserved. Made with
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-destructive fill-destructive" />
              </motion.span>
              by{" "}
              <span className="text-primary font-bold text-lg">
                HRTECH.
              </span>
            </motion.p>
          </motion.div>

          {/* Back to top */}
          {/* <motion.button
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-base hover:bg-primary/20 transition-colors flex items-center gap-2"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            variants={itemVariants}
          >
            Back to Top <ArrowUp className="w-4 h-4" />
          </motion.button> */}
        </motion.div>
      </div>
    </motion.footer>
  );
});

Footer.displayName = "Footer";