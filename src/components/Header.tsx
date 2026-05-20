import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { memo } from "react";
import Link from "next/link";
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
import StaggeredMenu from "./StaggeredMenu";

const SCROLL_SECTION_IDS = ["about", "projects", "skills", "testimonials", "contact"] as const;

const navLinks = [
  { href: "/#about", label: "About", sectionId: "about" },
  { href: "/#projects", label: "Projects", sectionId: "projects" },
  { href: "/#skills", label: "Skills", sectionId: "skills" },
  { href: "/#testimonials", label: "Testimonials", sectionId: "testimonials" },
] as const;

const mobileMenuItems = [
  { 
    label: 'About', 
    ariaLabel: 'Learn about us', 
    link: '/#about',
    sectionId: 'about'
  },
  { 
    label: 'Projects', 
    ariaLabel: 'View our projects', 
    link: '/#projects',
    sectionId: 'projects'
  },
  { 
    label: 'Skills', 
    ariaLabel: 'View our skills', 
    link: '/#skills',
    sectionId: 'skills'
  },
  { 
    label: 'Testimonials', 
    ariaLabel: 'Read testimonials', 
    link: '/#testimonials',
    sectionId: 'testimonials'
  },
  { 
    label: 'Contact', 
    ariaLabel: 'Get in touch', 
    link: '/#contact',
    sectionId: 'contact'
  }
];

const socialItems = [
  { label: 'GitHub', link: 'https://github.com/HassanRashid15?tab=repositories' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/hassan-rashid-61136823b/' },
  { label: 'Twitter', link: 'https://x.com' },
];

const navLinkClass = (active: boolean) =>
  cn(
    "link link--metis relative text-sm font-medium capitalize tracking-wide transition-colors duration-300",
    active ? "text-primary" : "text-white/90 hover:text-primary"
  );

export const Header = memo(function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const activeSectionId = useScrollSpy(SCROLL_SECTION_IDS);
  const { scrollY } = useScroll();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      smoothScrollToTop();
      window.history.pushState(null, "", "/");
    } else {
      markPendingScrollToTop();
      router.push("/");
    }
  };

  const handleMobileMenuNavigation = (href: string) => {
    if (href.startsWith("/#") || href.startsWith("#")) {
      const targetId = href.replace("/", "");
      if (window.location.pathname === "/") {
        smoothScroll(targetId);
        window.history.pushState(null, "", href);
      } else {
        router.push("/");
        setTimeout(() => smoothScroll(targetId), 100);
      }
      return;
    }
    router.push(href);
  };

  // Continuous scroll-driven values (works both directions in real-time).
  const compactProgress = useTransform(scrollY, [0, 220], [0, 1], { clamp: true });
  const navWidthVw = useTransform(compactProgress, [0, 1], [96, 90]);
  const navMaxWidthPx = useTransform(compactProgress, [0, 1], [1280, 850]);
  const navOffsetY = useTransform(compactProgress, [0, 1], [0, 8]);
  const navPaddingX = useTransform(compactProgress, [0, 1], [24, 16]);
  const navBorderOpacity = useTransform(compactProgress, [0, 1], [0.02, 0.2]);
  const navShadowOpacity = useTransform(compactProgress, [0, 1], [0.05, 0.28]);
  const logoWidth = useTransform(compactProgress, [0, 1], [120, 80]);
  const logoHeight = useTransform(compactProgress, [0, 1], [36, 30]);

  // Keep nav inside viewport on very small devices (e.g. 320px wide).
  const navWidth = useMotionTemplate`min(calc(100vw - 1rem), clamp(260px, ${navWidthVw}vw, ${navMaxWidthPx}px))`;
  const navBorderColor = useTransform(navBorderOpacity, (value) => `rgba(255, 255, 255, ${value})`);
  const navShadow = useTransform(navShadowOpacity, (value) => `0 10px 28px rgba(0, 0, 0, ${value})`);

  // Check if we're on a project-related page to mark Projects nav as active
  const isProjectPage = pathname.startsWith('/project-detail');
  const activeMobileItemIndex = mobileMenuItems.findIndex((item) => {
    if (isProjectPage && item.sectionId === 'projects') return true;
    return item.sectionId === activeSectionId;
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-4 py-4 transition-all duration-300"
    >
      <motion.nav
        style={{
          y: navOffsetY,
          width: navWidth,
          paddingInline: navPaddingX,
          borderColor: navBorderColor,
          boxShadow: navShadow,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
        className={cn(
          "w-full rounded-full mx-auto py-2 md:py-2 border flex items-center justify-between transition-all duration-300 min-h-[48px] md:min-h-[52px] pl-0 md:pl-0"
        )}
      >
        <Link
          href="/"
          className="flex items-center shrink-0 ps-1.5 pe-2 min-w-0"
          aria-label="Go to homepage"
          onClick={handleLogoClick}
        >
          <motion.img
            src="/Assets/projectImage/NavLogo.png"
            alt=""
            style={{ width: logoWidth, height: logoHeight }}
            decoding="async"
            draggable={false}
            className="object-contain object-left block"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSectionId === link.sectionId || 
                            (isProjectPage && link.sectionId === 'projects');
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    if (link.href.startsWith("/#") || link.href.startsWith("#")) {
                      handleSmoothScrollWithRouter(e, link.href, { push: router.push });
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

        <div className="flex items-center gap-2">
          {/* Contact Icon */}
          <a
            href="/#contact"
            aria-current={activeSectionId === "contact" ? "location" : undefined}
            onClick={(e) => handleSmoothScrollWithRouter(e, "/#contact", { push: router.push })}
            className={cn(
              "p-2 rounded-full transition-colors duration-300",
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
          <div className="md:hidden ml-auto">
            <StaggeredMenu
              position="right"
              logoUrl="/Assets/projectImage/NavLogo.png"
              logoHref="/"
              onLogoClick={handleLogoClick}
              items={mobileMenuItems.map(item => ({
                ...item,
                onClick: () => {
                  handleMobileMenuNavigation(item.link!);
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
      </motion.nav>

    </motion.header>
  );
});

Header.displayName = 'Header';
