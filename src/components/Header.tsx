"use client";

import { memo, useEffect, useState, type MouseEvent } from "react";
import Link from 'next/link';
import { usePathname, useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import {
  handleSmoothScrollWithRouter,
  markPendingScrollToTop,
  smoothScroll,
  smoothScrollToTop,
} from "@/lib/smooth-scroll";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";

import StaggeredMenu from './StaggeredMenu';

const SCROLL_SECTION_IDS = ["trusted-by", "about", "services", "projects", "skills", "testimonials", "contact"] as const;

const navItems = [
  { href: "/#about", label: "About", sectionId: "about", ariaLabel: "Learn about Hassan" },
  { href: "/#services", label: "Services", sectionId: "services", ariaLabel: "View services" },
  { href: "/#projects", label: "Projects", sectionId: "projects", ariaLabel: "View projects" },
  { href: "/#skills", label: "Skills", sectionId: "skills", ariaLabel: "View skills" },
  { href: "/#contact", label: "Contact", sectionId: "contact", ariaLabel: "Get in touch" },
] as const;

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/HassanRashid15?tab=repositories' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/hassan-rashid-61136823b/' },
  { label: 'X', link: 'https://x.com' },
];

const navLinkClass = (active: boolean) =>
  cn(
    "link link--metis relative text-sm font-medium capitalize tracking-wide transition-colors duration-300 cursor-pointer",
    active ? "text-primary" : "text-white/90 hover:text-primary"
  );

export const Header = memo(function Header() {
  const pathname = usePathname() || "";
  const router = useRouter();
  const navigate = router.push;
  const activeSectionId = useScrollSpy(SCROLL_SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      smoothScrollToTop();
      window.history.pushState(null, "", "/");
    } else {
      markPendingScrollToTop();
      navigate("/");
    }
  };

  const handleMobileMenuNavigation = (href: string) => {
    if (href.startsWith("/#") || href.startsWith("#")) {
      const targetId = href.replace("/", "");
      if (window.location.pathname === "/") {
        smoothScroll(targetId);
        window.history.pushState(null, "", href);
      } else {
        navigate("/");
        setTimeout(() => smoothScroll(targetId), 100);
      }
      return;
    }
    navigate(href);
  };

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 48);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  const navStyle = {
    width: "min(calc(100vw - 1rem), clamp(260px, 96vw, 1280px))",
    maxWidth: scrolled ? 850 : 1280,
    transform: scrolled ? "translateY(8px)" : "translateY(0)",
    paddingInline: scrolled ? 16 : 24,
    borderColor: scrolled ? "rgba(255, 255, 255, 0.2)" : "rgba(255, 255, 255, 0.02)",
    boxShadow: scrolled ? "0 10px 28px rgba(0, 0, 0, 0.28)" : "0 10px 28px rgba(0, 0, 0, 0.05)",
    transition: "all 240ms ease",
  };

  const logoSize = {
    width: scrolled ? 80 : 120,
    height: scrolled ? 30 : 36,
    transition: "all 240ms ease",
  };

  // Check if we're on a project-related page to mark Projects nav as active
  const isProjectPage = pathname.startsWith('/project-detail');
  const activeMobileItemIndex = navItems.filter(item => item.sectionId !== 'contact').findIndex((item) => {
    if (isProjectPage && item.sectionId === 'projects') return true;
    return item.sectionId === activeSectionId;
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4 py-4 transition-all duration-300">
      <nav
        style={{
          ...navStyle,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        className={cn(
          "rounded-full mx-auto py-2 md:py-2 border flex items-center justify-between min-h-[48px] md:min-h-[52px] bg-background/70",
        )}
      >
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="Go to homepage"
          onClick={handleLogoClick}
        >
          <img
            src="/Assets/projectImage/NavLogo.png"
            alt=""
            style={logoSize}
            decoding="async"
            draggable={false}
            className="object-contain object-left block"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.filter(item => item.sectionId !== 'contact').map((link, i) => {
            const isActive = activeSectionId === link.sectionId ||
                            (isProjectPage && link.sectionId === 'projects');
            return (
              <li key={link.href} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-white/20 text-xs select-none px-1.5"></span>
                )}
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    if (link.href.startsWith("/#") || link.href.startsWith("#")) {
                      handleSmoothScrollWithRouter(e, link.href, { push: navigate });
                    }
                  }}
                  className={navLinkClass(isActive)}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Contact Icon - Desktop only */}
        <a
          href="/#contact"
          aria-current={activeSectionId === "contact" ? "location" : undefined}
          onClick={(e) => handleSmoothScrollWithRouter(e, "/#contact", { push: navigate })}
          className={cn(
            "hidden md:block p-2 rounded-full transition-colors duration-300 cursor-pointer",
            activeSectionId === "contact" && "bg-primary/15 text-primary"
          )}
          aria-label="Contact"
        >
          <MessageCircle
            className={cn(
              "w-5 h-5 transition-colors",
              activeSectionId === "contact" ? "text-primary" : "text-white hover:text-primary"
            )}
          />
        </a>

        {/* Mobile Right Section */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Contact Icon - Mobile only */}
          <a
            href="/#contact"
            aria-current={activeSectionId === "contact" ? "location" : undefined}
            onClick={(e) => handleSmoothScrollWithRouter(e, "/#contact", { push: navigate })}
            className={cn(
              "p-2 rounded-full transition-colors duration-300 cursor-pointer",
              activeSectionId === "contact" && "bg-primary/15 text-primary"
            )}
            aria-label="Contact"
          >
            <MessageCircle
              className={cn(
                "w-5 h-5 transition-colors",
                activeSectionId === "contact" ? "text-primary" : "text-white hover:text-primary"
              )}
            />
          </a>

          {/* Mobile Staggered Menu */}
          <div>
          <StaggeredMenu
            position="right"
            logoUrl="/Assets/projectImage/NavLogo.png"
            logoHref="/"
            onLogoClick={handleLogoClick}
            items={navItems.filter(item => item.sectionId !== 'contact').map(item => ({
              label: item.label,
              ariaLabel: item.ariaLabel,
              link: item.href,
              sectionId: item.sectionId,
              onClick: () => {
                handleMobileMenuNavigation(item.href);
              }
            }))}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#ffffff"
            openMenuButtonColor="#111111"
            changeMenuColorOnOpen={true}
            colors={['#9BE7C4', '#12B76A']}
            activeItemIndex={activeMobileItemIndex >= 0 ? activeMobileItemIndex : null}
            accentColor="#12B76A"
            isFixed={false}
            onMenuOpen={() => {}}
            onMenuClose={() => {}}
          />
          </div>
        </div>
      </nav>

    </header>
  );
});

Header.displayName = 'Header';