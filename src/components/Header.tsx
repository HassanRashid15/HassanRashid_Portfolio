"use client";

import { motion } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { useState, useCallback, memo } from "react";
import Link from "next/link";
import { handleSmoothScroll } from "@/lib/smooth-scroll";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#testimonials", label: "Testimonials" },
];

export const Header = memo(function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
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
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith('/#')) {
                    handleSmoothScroll(e, link.href);
                  }
                }}
                className="link link--metis relative text-white/90 hover:text-primary transition-colors duration-300 text-sm font-medium capitalize tracking-wide"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {/* Contact Icon */}
          <Link
            href="/#contact"
            onClick={(e) => handleSmoothScroll(e, '/#contact')}
            className="p-2 rounded-full glass hover:bg-primary/10 transition-colors duration-300"
            aria-label="Contact"
          >
            <Mail className="w-5 h-5 text-white hover:text-primary" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-full glass"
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
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith('/#')) {
                      handleSmoothScroll(e, link.href);
                    }
                    closeMobileMenu();
                  }}
                  className="link link--metis relative text-muted-foreground hover:text-primary transition-colors duration-300 py-2 text-sm font-medium lowercase tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      )}


    </motion.header>
  );
});

Header.displayName = 'Header';