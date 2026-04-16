"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useCallback, memo } from "react";
import Link from "next/link";
import { TbMessageCircle } from "react-icons/tb";
import { useRouter } from "next/navigation";
import { handleSmoothScrollWithRouter } from "@/lib/smooth-scroll";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";

const SCROLL_SECTION_IDS = ["about", "projects", "skills", "testimonials", "contact"] as const;

const navLinks = [
  { href: "/#about", label: "About", sectionId: "about" },
  { href: "/#projects", label: "Projects", sectionId: "projects" },
  { href: "/#skills", label: "Skills", sectionId: "skills" },
  { href: "/#testimonials", label: "Testimonials", sectionId: "testimonials" },
] as const;

const navLinkClass = (active: boolean) =>
  cn(
    "link link--metis relative text-sm font-medium capitalize tracking-wide transition-colors duration-300",
    active ? "text-primary" : "text-white/90 hover:text-primary"
  );

export const Header = memo(function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const activeSectionId = useScrollSpy(SCROLL_SECTION_IDS);
  const { scrollY } = useScroll();

  // Continuous scroll-driven values (works both directions in real-time).
  const compactProgress = useTransform(scrollY, [0, 220], [0, 1], { clamp: true });
  const navWidthVw = useTransform(compactProgress, [0, 1], [96, 90]);
  const navMaxWidthPx = useTransform(compactProgress, [0, 1], [1280, 850]);
  const navOffsetY = useTransform(compactProgress, [0, 1], [0, 8]);
  const navPaddingX = useTransform(compactProgress, [0, 1], [24, 16]);
  const navBorderOpacity = useTransform(compactProgress, [0, 1], [0.02, 0.2]);
  const navBackgroundOpacity = useTransform(compactProgress, [0, 1], [0.03, 0.09]);
  const navShadowOpacity = useTransform(compactProgress, [0, 1], [0.05, 0.28]);

  const navWidth = useMotionTemplate`clamp(320px, ${navWidthVw}vw, ${navMaxWidthPx}px)`;
  const navBorderColor = useTransform(navBorderOpacity, (value) => `rgba(255, 255, 255, ${value})`);
  const navBackground = useTransform(navBackgroundOpacity, (value) => `rgba(255, 255, 255, ${value})`);
  const navShadow = useTransform(navShadowOpacity, (value) => `0 10px 28px rgba(0, 0, 0, ${value})`);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 py-4 transition-all duration-300"
    >
      <motion.nav
        style={{
          y: navOffsetY,
          width: navWidth,
          paddingInline: navPaddingX,
          borderColor: navBorderColor,
          // background: navBackground,
          boxShadow: navShadow,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        className={cn(
          "w-full rounded-full mx-auto py-3 md:py-2.5 border flex items-center justify-between transition-all duration-300 min-h-[52px] md:min-h-[56px]"
          
        )}
      >
        <Link
          href="/"
          className="flex items-center shrink-0 ps-1.5 pe-2 min-w-0"
          aria-label="Go to homepage"
        >
          <img
            src="/Assets/projectImage/NavLogo.png"
            alt=""
            width={160}
            height={64}
            decoding="async"
            draggable={false}
            className="h-8 w-auto max-h-9 md:h-9 md:max-h-10 max-w-[7.5rem] md:max-w-[8.5rem] object-contain object-left block"
          />
          {/* <span className="text-lg font-bold text-gradient">Dev</span> */}
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSectionId === link.sectionId;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    if (link.href.startsWith("/#") || link.href.startsWith("#")) {
                      handleSmoothScrollWithRouter(e, link.href, router);
                    }
                  }}
                  className={navLinkClass(isActive)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-0">
          {/* Contact Icon */}
          <Link
            href="/#contact"
            aria-current={activeSectionId === "contact" ? "location" : undefined}
            onClick={(e) => handleSmoothScrollWithRouter(e, "/#contact", router)}
            className={cn(
              "p-2 rounded-full transition-colors duration-300",
              activeSectionId === "contact" && "bg-primary/15 text-primary"
            )}
            aria-label="Contact"
          >
            <TbMessageCircle
              className={cn(
                "w-5 h-5 transition-colors",
                activeSectionId === "contact" ? "text-primary" : "text-white hover:text-primary"
              )}
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-full text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden glass mt-2 rounded-2xl p-4 max-w-5xl mx-auto"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = activeSectionId === link.sectionId;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      if (link.href.startsWith("/#") || link.href.startsWith("#")) {
                        handleSmoothScrollWithRouter(e, link.href, router);
                      }
                      closeMobileMenu();
                    }}
                    className={cn(
                      "link link--metis relative py-2 text-sm font-medium tracking-wide transition-colors duration-300",
                      isActive ? "text-primary" : "text-white hover:text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}


    </motion.header>
  );
});

Header.displayName = 'Header';