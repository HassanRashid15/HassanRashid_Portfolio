'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import type { gsap } from 'gsap';
import { Github, Linkedin, type LucideIcon } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import './StaggeredMenu.css';
import { useScrollContext } from '@/components/SmoothScrollProvider';

const getSocialIcon = (label: string): LucideIcon | IconType | null => {
  const key = label.toLowerCase();
  if (key.includes('github')) return Github;
  if (key.includes('linkedin')) return Linkedin;
  if (key.includes('twitter') || key === 'x') return FaXTwitter;
  return null;
};

interface MenuItem {
  label: string;
  ariaLabel?: string;
  link?: string;
  onClick?: () => void;
}

interface SocialItem {
  label: string;
  link: string;
}

interface StaggeredMenuProps {
  items: MenuItem[];
  socialItems?: SocialItem[];
  position?: 'left' | 'right';
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  colors?: string[];
  logoUrl?: string;
  logoHref?: string;
  onLogoClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  accentColor?: string;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  activeItemIndex?: number | null;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  className?: string;
  menuButtonClassName?: string;
  itemClassName?: string;
  staggerDelay?: number;
  animationDuration?: number;
}

const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items,
  socialItems = [],
  position = 'right',
  displaySocials = false,
  displayItemNumbering = false,
  menuButtonColor = '#e9e9ef',
  openMenuButtonColor = '#e9e9ef',
  changeMenuColorOnOpen = false,
  colors = ['#B497CF', '#5227FF'],
  logoUrl,
  logoHref,
  onLogoClick,
  accentColor = '#5227ff',
  isFixed = false,
  closeOnClickAway = true,
  activeItemIndex = null,
  onMenuOpen,
  onMenuClose,
  className = "",
  menuButtonClassName = "",
  itemClassName = "",
  staggerDelay = 0.1,
  animationDuration = 0.6
}) => {
  const CONNECT_PHRASES = useMemo(() => ['Connect', "Let's talk", 'Find me', 'Say hello', 'Reach out'], []);
  const [connectIdx, setConnectIdx] = useState(0);
  const [connectVisible, setConnectVisible] = useState(true);

  const [isOpen, setIsOpen] = useState(false);
  const openRef = useRef(false);
  const busyRef = useRef(false);
  const [textLines, setTextLines] = useState(['', '']);
  const [activeLinePosition, setActiveLinePosition] = useState<number | null>(null);
  const [isLineVisible, setIsLineVisible] = useState(false);
  const [hoverLinePosition, setHoverLinePosition] = useState<number | null>(null);
  const [isHoverLineVisible, setIsHoverLineVisible] = useState(false);
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);

  // Cycle the bottom label while the menu is open
  useEffect(() => {
    if (!isOpen) { setConnectIdx(0); setConnectVisible(true); return; }
    const cycle = setInterval(() => {
      setConnectVisible(false);
      setTimeout(() => {
        setConnectIdx(i => (i + 1) % CONNECT_PHRASES.length);
        setConnectVisible(true);
      }, 280);
    }, 2400);
    return () => clearInterval(cycle);
  }, [isOpen, CONNECT_PHRASES.length]);
  const { lenis } = useScrollContext();
  const lockedScrollY = useRef(0);
  
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const textInnerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prelayerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const hoverIndicatorRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | HTMLButtonElement)[]>([]);
  const socialRefs = useRef<(HTMLAnchorElement)[]>([]);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hoverDelayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const gsapRef = useRef<typeof gsap | null>(null);
  const [gsapReady, setGsapReady] = useState(false);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);
  const iconTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textTweenRef = useRef<gsap.core.Tween | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    import('gsap').then((mod) => {
      gsapRef.current = mod.gsap;
      setGsapReady(true);
    });
  }, []);

  const animateIcon = useCallback((opening: boolean) => {
    const gsap = gsapRef.current;
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    const line3 = line3Ref.current;
    if (!gsap || !line1 || !line2 || !line3) return;

    iconTweenRef.current?.kill();
    iconTweenRef.current = gsap.timeline({ defaults: { ease: opening ? "power4.out" : "power3.inOut" } });
    
    if (opening) {
      // Animate to X (close icon)
      iconTweenRef.current
        .to(line1, { rotate: 45, y: 5, left: 0, width: '100%', right: 'auto', duration: 0.5 }, 0)
        .to(line2, { opacity: 0, duration: 0.25 }, 0)
        .to(line3, { rotate: -45, y: -5, left: 0, width: '100%', right: 'auto', duration: 0.5 }, 0);
    } else {
      // Animate back to hamburger
      iconTweenRef.current
        .to(line1, { rotate: 0, y: 0, duration: 0.35 }, 0)
        .to(line2, { opacity: 1, duration: 0.25 }, 0)
        .to(line3, { rotate: 0, y: 0, duration: 0.35 }, 0);
      
      // Reset middle line width and position after closing
      gsap.set(line2, { width: '50%', right: 0, left: 'auto' });
    }
  }, []);

  const animateToggleText = useCallback((opening: boolean) => {
    const gsap = gsapRef.current;
    const textInner = textInnerRef.current;
    if (!gsap || !textInner) return;

    textTweenRef.current?.kill();
    const currentLabel = opening ? "" : "";
    const targetLabel = opening ? "" : "";
    const cycles = 3;
    const sequence: string[] = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i += 1) {
      last = last === "" ? "" : "";
      sequence.push(last);
    }
    if (last !== targetLabel) sequence.push(targetLabel);
    sequence.push(targetLabel);

    setTextLines(sequence);
    gsap.set(textInner, { yPercent: 0 });

    const finalShift = ((sequence.length - 1) / sequence.length) * 100;
    textTweenRef.current = gsap.to(textInner, {
      yPercent: -finalShift,
      duration: 0.5 + sequence.length * 0.07,
      ease: "power4.out"
    });
  }, []);

  const animateToggleColor = useCallback((opening: boolean) => {
    const gsap = gsapRef.current;
    if (!gsap || !toggleBtnRef.current) return;
    colorTweenRef.current?.kill();
    if (changeMenuColorOnOpen) {
      colorTweenRef.current = gsap.to(toggleBtnRef.current, {
        color: opening ? openMenuButtonColor : menuButtonColor,
        delay: 0.18,
        duration: 0.3,
        ease: "power2.out"
      });
    } else {
      gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setIsOpen(false);
    onMenuClose?.();
    animateIcon(false);
    animateToggleText(false);
    animateToggleColor(false);
  }, [animateIcon, animateToggleColor, animateToggleText, onMenuClose]);

  const toggleMenu = useCallback(() => {
    if (busyRef.current) return;
    const newState = !openRef.current;
    openRef.current = newState;
    setIsOpen(newState);
    if (newState) {
      onMenuOpen?.();
    } else {
      onMenuClose?.();
    }
    animateIcon(newState);
    animateToggleText(newState);
    animateToggleColor(newState);
  }, [animateIcon, animateToggleColor, animateToggleText, onMenuClose, onMenuOpen]);

  // Handle menu item click
  const handleItemClick = (item: MenuItem, index: number) => {
    const gsap = gsapRef.current;
    if (!gsap) return;
    const tl = gsap.timeline();
    
    // Animate item click
    tl.to(itemRefs.current[index], {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        // Close menu after click animation
        closeMenu();
        
        // Execute item action
        if (item.onClick) {
          item.onClick();
        } else if (item.link) {
          if (item.link.startsWith('#')) {
            // Handle hash navigation
            window.location.hash = item.link;
          } else {
            window.location.href = item.link;
          }
        }
      }
    });
  };

  // Update line position based on element
  const updateLinePosition = useCallback((el: HTMLElement) => {
    if (!el || !panelRef.current) return null;
    const panelRect = panelRef.current.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    return elRect.top - panelRect.top + elRect.height / 2;
  }, []);

  // Handle item hover
  const handleItemEnter = useCallback((index: number) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (hoverDelayTimeoutRef.current) clearTimeout(hoverDelayTimeoutRef.current);

    const targetElement = itemRefs.current[index];
    if (targetElement) {
      const pos = updateLinePosition(targetElement);
      if (pos !== null) {
        setHoverLinePosition(pos);
      }
    }

    hoverDelayTimeoutRef.current = setTimeout(() => {
      setIsHoverLineVisible(true);
    }, 200);
  }, [updateLinePosition]);

  // Handle item leave
  const handleItemLeave = useCallback(() => {
    if (hoverDelayTimeoutRef.current) clearTimeout(hoverDelayTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHoverLineVisible(false);
    }, 150);
  }, []);

  // Handle social link click
  const handleSocialClick = (social: SocialItem, index: number) => {
    const gsap = gsapRef.current;
    if (!gsap) return;
    const tl = gsap.timeline();
    
    tl.to(socialRefs.current[index], {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        window.open(social.link, '_blank', 'noopener,noreferrer');
      }
    });
  };

  // Animate menu open/close
  useEffect(() => {
    const gsap = gsapRef.current;
    if (!gsap || !wrapperRef.current || !panelRef.current || !prelayerRef.current) return;

    const tl = gsap.timeline();
    const isLeft = position === 'left';
    closeTweenRef.current?.kill();

    if (isOpen) {
      // Add active classes immediately when opening
      wrapperRef.current.classList.add('sm-wrapper-active');

      // Animate prelayers sequentially for a breathtaking cascading wave
      const prelayerChildren = prelayerRef.current.querySelectorAll('.sm-prelayer');
      tl.set(prelayerRef.current, { opacity: 1, x: '0%' })
        .fromTo(prelayerChildren, 
          { x: isLeft ? '-100%' : '100%' },
          { 
            x: '0%', 
            duration: animationDuration, 
            stagger: 0.08, 
            ease: "power3.inOut" 
          }
        )
        
        // Animate panel following the cascading colors
        .fromTo(panelRef.current, 
          { x: isLeft ? '-100%' : '100%', opacity: 0 },
          { x: '0%', opacity: 1, duration: animationDuration, ease: "power3.inOut" },
          "-=0.4"
        )
        
        // Animate menu items with stagger
        .fromTo(itemRefs.current,
          { y: 30, opacity: 0, rotationX: -15, scale: 0.95 },
          { 
            y: 0, 
            opacity: 1, 
            rotationX: 0,
            scale: 1,
            duration: animationDuration * 0.6,
            stagger: {
              each: staggerDelay,
              from: position === 'left' ? 'end' : 'start'
            },
            ease: "power3.out"
          },
          "-=0.2"
        );
        
      // Animate social items if present
      if (displaySocials && socialItems.length > 0) {
        tl.fromTo(socialRefs.current,
          { y: 20, opacity: 0 },
          { 
            y: 0, 
            opacity: 1,
            duration: animationDuration * 0.6,
            stagger: staggerDelay * 0.5,
            ease: "power2.out"
          },
          "-=0.2"
        );
      }
    } else {
      // Ensure the wrapper stays active during exit so coordinates don't snap
      wrapperRef.current.classList.add('sm-wrapper-active');

      // Reverse-like exit animation (faster than open)
      tl.to(itemRefs.current, {
        y: 30,
        opacity: 0,
        rotationX: -12,
        scale: 0.96,
        duration: animationDuration * 0.255,
        stagger: {
          each: staggerDelay * 0.3,
          from: position === 'left' ? 'start' : 'end'
        },
        ease: "power4.in"
      });
      
      // Animate social items out if present
      if (displaySocials && socialItems.length > 0) {
        tl.to(socialRefs.current, {
          y: 18,
          opacity: 0,
          duration: animationDuration * 0.21,
          stagger: staggerDelay * 0.17,
          ease: "power3.in"
        }, "<");
      }
      
      // Slide panel + layers out together
      tl.to(
        [panelRef.current, prelayerRef.current],
        {
          x: isLeft ? '-100%' : '100%',
          opacity: 0,
          duration: animationDuration * 0.36,
          ease: "power4.in"
        },
        "-=0.05"
      );

      // Clean up the active class ONLY when the exit animation fully completes!
      tl.call(() => {
        wrapperRef.current?.classList.remove('sm-wrapper-active');
      });
    }

    return () => {
      tl.kill();
    };
  }, [gsapReady, isOpen, position, animationDuration, staggerDelay, displaySocials, socialItems.length, className]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    lockedScrollY.current = lenis ? lenis.scroll : window.scrollY;

    const savedStyles = {
      htmlOverflow: htmlEl.style.overflow,
      bodyOverflow: bodyEl.style.overflow,
      bodyPosition: bodyEl.style.position,
      bodyTop: bodyEl.style.top,
      bodyWidth: bodyEl.style.width,
      bodyTouchAction: bodyEl.style.touchAction,
    };

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';
    bodyEl.style.touchAction = 'none';
    htmlEl.classList.add('sm-menu-open');
    bodyEl.classList.add('sm-menu-open');

    if (lenis) {
      lenis.stop();
    } else {
      bodyEl.style.position = 'fixed';
      bodyEl.style.top = `-${lockedScrollY.current}px`;
      bodyEl.style.width = '100%';
    }

    return () => {
      htmlEl.style.overflow = savedStyles.htmlOverflow;
      bodyEl.style.overflow = savedStyles.bodyOverflow;
      bodyEl.style.position = savedStyles.bodyPosition;
      bodyEl.style.top = savedStyles.bodyTop;
      bodyEl.style.width = savedStyles.bodyWidth;
      bodyEl.style.touchAction = savedStyles.bodyTouchAction;
      htmlEl.classList.remove('sm-menu-open');
      bodyEl.classList.remove('sm-menu-open');

      const scrollY = lockedScrollY.current;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(scrollY, { immediate: true });
      } else {
        window.scrollTo(0, scrollY);
      }
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!closeOnClickAway || !isOpen) return undefined;
    const handleClickOutside = (event: Event) => {
      const panel = panelRef.current;
      const toggle = toggleBtnRef.current;
      if (!panel || !toggle) return;
      const target = event.target as Node | null;
      if (!target) return;
      if (!panel.contains(target) && !toggle.contains(target)) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [closeMenu, closeOnClickAway, isOpen]);

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (hoverDelayTimeoutRef.current) clearTimeout(hoverDelayTimeoutRef.current);
    };
  }, []);

  // Scroll handling
  useEffect(() => {
    const panelElement = panelRef.current;
    if (!panelElement) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = panelElement;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;
      setIsScrolledToBottom(isAtBottom);
    };

    panelElement.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => panelElement.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen || activeItemIndex === null || activeItemIndex < 0) {
      setIsLineVisible(false);
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      const targetElement = itemRefs.current[activeItemIndex];
      if (!targetElement) {
        setIsLineVisible(false);
        return;
      }
      const pos = updateLinePosition(targetElement);
      if (pos !== null) {
        setActiveLinePosition(pos);
        setIsLineVisible(true);
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [activeItemIndex, isOpen, updateLinePosition]);

  return (
    <div 
      ref={wrapperRef}
      className={`staggered-menu-wrapper ${isFixed ? 'fixed-wrapper' : ''} ${className}`}
      data-position={position}
      data-open={isOpen}
      style={{ '--sm-accent': accentColor } as React.CSSProperties}
    >
      {/* Header with logo and toggle */}
      <div className="staggered-menu-header">
        {/* Logo */}
        <div className="sm-logo">
          {logoUrl &&
            (logoHref ? (
              <a
                href={logoHref}
                className="sm-logo-link"
                aria-label="Go to homepage"
                onClick={(e) => {
                  onLogoClick?.(e);
                  closeMenu();
                }}
              >
                <img src={logoUrl} alt="" className="sm-logo-img" />
              </a>
            ) : (
              <img src={logoUrl} alt="" className="sm-logo-img" />
            ))}
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          ref={toggleBtnRef}
          onClick={toggleMenu}
          className={`sm-toggle ${menuButtonClassName}`}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="staggered-menu-panel"
          style={{
            color: changeMenuColorOnOpen && isOpen ? openMenuButtonColor : menuButtonColor,
          }}
        >
          <div className="sm-icon sm-hamburger">
            <div ref={line1Ref} className="sm-hamburger-line"></div>
            <div ref={line2Ref} className="sm-hamburger-line"></div>
            <div ref={line3Ref} className="sm-hamburger-line"></div>
          </div>
          
          <div className="sm-toggle-textWrap">
            <div ref={textInnerRef} className="sm-toggle-textInner">
              {textLines.map((line, index) => (
                <span key={`${line}-${index}`} className="sm-toggle-line">{line}</span>
              ))}
            </div>
          </div>
        </button>
      </div>



      {/* Solid backdrop — full viewport, blocks page/scrollbar peek-through */}
      <div
        className="sm-menu-backdrop"
        aria-hidden={!isOpen}
        onClick={closeMenu}
      />

      {/* Prelayer (background overlay) */}
      <div ref={prelayerRef} className="sm-prelayers">
        {colors.slice(0, 4).map((color, index) => (
          <div
            key={`${color}-${index}`}
            className="sm-prelayer"
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>

      {/* Main Panel */}
      <div
        id="staggered-menu-panel"
        ref={panelRef}
        className={`staggered-menu-panel ${isScrolledToBottom ? 'staggered-menu-panel--no-fade' : ''}`}
        aria-hidden={!isOpen}
      >
        {/* Line Indicators */}
        <div 
          ref={indicatorRef}
          className="sm-active-indicator"
          style={{
            transform: activeLinePosition !== null ? `translateY(${activeLinePosition - 8}px)` : 'translateY(-100px)',
            opacity: isLineVisible ? 1 : 0
          }}
        />
        <div 
          ref={hoverIndicatorRef}
          className="sm-hover-indicator"
          style={{
            transform: hoverLinePosition !== null ? `translateY(${hoverLinePosition - 8}px)` : 'translateY(-100px)',
            opacity: isHoverLineVisible ? 1 : 0
          }}
        />
        
        <div className="sm-panel-inner">
          {/* Menu Items */}
          <ul 
            className="sm-panel-list"
            data-numbering={displayItemNumbering}
            style={{ '--sm-num-opacity': displayItemNumbering ? 1 : 0 } as React.CSSProperties}
          >
            {items.map((item, index) => (
              <li key={index}>
                <a
                  ref={el => {
                    if (el) itemRefs.current[index] = el;
                  }}
                  href={item.link}
                  onClick={(e) => {
                    e.preventDefault();
                    handleItemClick(item, index);
                  }}
                  className={`sm-panel-item ${itemClassName} ${activeItemIndex === index ? 'sm-panel-item--active' : ''}`}
                  aria-label={item.ariaLabel}
                  onMouseEnter={() => handleItemEnter(index)}
                  onMouseLeave={handleItemLeave}
                >
                  <span className="sm-panel-itemWrap">
                    <span className="sm-panel-itemLabel">{item.label}</span>
                    {displayItemNumbering && (
                      <span className="sm-panel-itemNum">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Social Links */}
          {displaySocials && socialItems.length > 0 && (
            <div className="sm-socials">
              <h3
                className="sm-socials-title"
                style={{
                  transition: 'opacity 0.28s ease, transform 0.28s ease',
                  opacity: connectVisible ? 1 : 0,
                  transform: connectVisible ? 'translateY(0)' : 'translateY(6px)',
                }}
              >
                {CONNECT_PHRASES[connectIdx]}
              </h3>
              <ul className="sm-socials-list">
                {socialItems.map((social, index) => {
                  const Icon = getSocialIcon(social.label);
                  return (
                    <li key={index}>
                      <a
                        ref={el => {
                          if (el) socialRefs.current[index] = el;
                        }}
                        href={social.link}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSocialClick(social, index);
                        }}
                        className="sm-socials-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                      >
                        {Icon ? (
                          <Icon className="sm-socials-icon" aria-hidden />
                        ) : (
                          social.label
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaggeredMenu;
