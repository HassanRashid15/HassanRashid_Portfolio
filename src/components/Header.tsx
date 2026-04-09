"use client";

import { motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { useState, useCallback, memo } from "react";
import Link from "next/link";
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
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <nav className="glass rounded-full max-w-7xl mx-auto px-6 py-3 md:py-0 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Go to homepage"
        >
          <img 
            src="/Assets/projectImage/weblogo.png" 
            alt="Logo" 
            className="w-20 h-12 rounded-lg"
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

        <div className="flex items-center gap-3">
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
            <Mail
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
      </nav>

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