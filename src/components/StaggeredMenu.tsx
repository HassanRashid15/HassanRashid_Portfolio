
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';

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
  const [isOpen, setIsOpen] = useState(false);
  const openRef = useRef(false);
  const busyRef = useRef(false);
  const [textLines, setTextLines] = useState(['Menu', 'Close']);
  const [activeLinePosition, setActiveLinePosition] = useState<number | null>(null);
  const [isLineVisible, setIsLineVisible] = useState(false);
  const [hoverLinePosition, setHoverLinePosition] = useState<number | null>(null);
  const [isHoverLineVisible, setIsHoverLineVisible] = useState(false);
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);
  
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const textInnerRef = useRef<HTMLDivElement>(null);
  const plusHRef = useRef<HTMLDivElement>(null);
  const plusVRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prelayerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const hoverIndicatorRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | HTMLButtonElement)[]>([]);
  const socialRefs = useRef<(HTMLAnchorElement)[]>([]);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hoverDelayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);
  const iconTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textTweenRef = useRef<gsap.core.Tween | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);

  const animateIcon = useCallback((opening: boolean) => {
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!h || !v) return;

    iconTweenRef.current?.kill();
    iconTweenRef.current = gsap.timeline({ defaults: { ease: opening ? "power4.out" : "power3.inOut" } });
    iconTweenRef.current
      .to(h, { rotate: opening ? 45 : 0, duration: opening ? 0.5 : 0.35 }, 0)
      .to(v, { rotate: opening ? -45 : 90, duration: opening ? 0.5 : 0.35 }, 0);
  }, []);

  const animateToggleText = useCallback((opening: boolean) => {
    const textInner = textInnerRef.current;
    if (!textInner) return;

    textTweenRef.current?.kill();
    const currentLabel = opening ? "Menu" : "Close";
    const targetLabel = opening ? "Close" : "Menu";
    const cycles = 3;
    const sequence: string[] = [currentLabel];
    let last = currentLabel;
    for (let i = 0; i < cycles; i += 1) {
      last = last === "Menu" ? "Close" : "Menu";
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
    if (!toggleBtnRef.current) return;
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
    if (!wrapperRef.current || !panelRef.current || !prelayerRef.current) return;

    const tl = gsap.timeline();
    const isLeft = position === 'left';
    closeTweenRef.current?.kill();

    if (isOpen) {
      // Animate prelayer
      tl.set(prelayerRef.current, { opacity: 1 })
        .fromTo(prelayerRef.current, 
          { x: isLeft ? '-100%' : '100%' },
          { x: '0%', duration: animationDuration, ease: "power3.inOut" }
        )
        
        // Animate panel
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
    }

    return () => {
      tl.kill();
    };
  }, [isOpen, position, animationDuration, staggerDelay, displaySocials, socialItems.length, className]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const previousHtmlOverflow = htmlEl.style.overflow;
    const previousBodyOverflow = bodyEl.style.overflow;
    const previousBodyTouchAction = bodyEl.style.touchAction;

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';
    bodyEl.style.touchAction = 'none';

    return () => {
      htmlEl.style.overflow = previousHtmlOverflow;
      bodyEl.style.overflow = previousBodyOverflow;
      bodyEl.style.touchAction = previousBodyTouchAction;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!closeOnClickAway || !isOpen) return undefined;
    const handleClickOutside = (event: MouseEvent) => {
      const panel = panelRef.current;
      const toggle = toggleBtnRef.current;
      if (!panel || !toggle) return;
      const target = event.target as Node;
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
          {logoUrl && (
            <img 
              src={logoUrl} 
              alt="Logo" 
              className="sm-logo-img"
            />
          )}
        </div>

        {/* Toggle Button */}
        <button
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
          <div className="sm-icon">
            <div ref={plusHRef} className="sm-icon-line"></div>
            <div ref={plusVRef} className="sm-icon-line sm-icon-line--vertical"></div>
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
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Social Links */}
          {displaySocials && socialItems.length > 0 && (
            <div className="sm-socials">
              <h3 className="sm-socials-title">Connect</h3>
              <ul className="sm-socials-list">
                {socialItems.map((social, index) => (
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
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .staggered-menu-wrapper {
          position: relative;
          width: auto;
          height: auto;
          display: inline-flex;
          align-items: center;
          justify-content: flex-end;
          z-index: 40;
          pointer-events: auto;
          overflow: visible;
        }

        .staggered-menu-wrapper.fixed-wrapper {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 40;
          overflow: hidden;
          display: block;
          margin: 0;
          padding: 0;
        }

        .staggered-menu-header {
          position: relative;
          top: auto;
          left: auto;
          width: auto;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0;
          background: transparent;
          pointer-events: auto;
          z-index: 30;
        }

        .staggered-menu-wrapper.fixed-wrapper .staggered-menu-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          padding: 1rem;
          justify-content: space-between;
        }

        .sm-logo {
          display: none;
          align-items: center;
          user-select: none;
        }

        .sm-logo-img {
          display: block;
          height: 32px;
          width: auto;
          object-fit: contain;
        }

        .staggered-menu-wrapper.fixed-wrapper .sm-logo {
          display: flex;
        }

        .sm-toggle {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #e9e9ef;
          font-weight: 500;
          line-height: 1;
          overflow: visible;
          z-index: 30;
        }

        .sm-toggle:focus-visible {
          outline: 2px solid #ffffffaa;
          outline-offset: 4px;
          border-radius: 4px;
        }

        .sm-line:last-of-type {
          margin-top: 6px;
        }

        .sm-toggle-textWrap {
          position: relative;
          display: inline-block;
          height: 1em;
          overflow: hidden;
          white-space: nowrap;
          width: var(--sm-toggle-width, auto);
          min-width: var(--sm-toggle-width, auto);
        }

        .sm-toggle-textInner {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .sm-toggle-line {
          display: block;
          height: 1em;
          line-height: 1;
        }

        .sm-icon {
          position: relative;
          width: 14px;
          height: 14px;
          flex: 0 0 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          will-change: transform;
        }

        .sm-panel-itemWrap {
          position: relative;
          overflow: hidden;
          line-height: 1;
        }

        .sm-icon-line {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 100%;
          height: 2px;
          background: currentColor;
          border-radius: 2px;
          transform: translate(-50%, -50%);
          will-change: transform;
        }

        .sm-icon-line--vertical {
          transform: translate(-50%, -50%) rotate(90deg);
        }

        .sm-line {
          display: none !important;
        }

        .staggered-menu-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: clamp(260px, 38vw, 420px);
          height: 100dvh;
          background: white;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          flex-direction: column;
          padding: 6em 2em 2em 2em;
          overflow-y: auto;
          z-index: 10;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
        }

        [data-position='left'] .staggered-menu-panel {
          right: auto;
          left: 0;
        }

        .sm-prelayers {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: clamp(260px, 38vw, 420px);
          height: 100dvh;
          pointer-events: none;
          z-index: 5;
          opacity: 0;
          visibility: hidden;
        }

        .staggered-menu-wrapper[data-open='true'] .staggered-menu-panel {
          pointer-events: auto;
          visibility: visible;
        }

        .staggered-menu-wrapper[data-open='true'] .sm-prelayers {
          visibility: visible;
        }

        [data-position='left'] .sm-prelayers {
          right: auto;
          left: 0;
        }

        .sm-prelayer {
          position: absolute;
          top: 0;
          right: 0;
          height: 100%;
          width: 100%;
          transform: translateX(0);
          opacity: 1;
        }

        .sm-panel-inner {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .sm-socials {
          margin-top: auto;
          padding-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .sm-socials-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 500;
          color: var(--sm-accent, #ff0000);
        }

        .sm-socials-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .sm-socials-list .sm-socials-link {
          opacity: 1;
        }

        .sm-socials-list:hover .sm-socials-link {
          opacity: 0.35;
        }

        .sm-socials-list:hover .sm-socials-link:hover {
          opacity: 1;
        }

        .sm-socials-link:focus-visible {
          outline: 2px solid var(--sm-accent, #ff0000);
          outline-offset: 3px;
        }

        .sm-socials-list:focus-within .sm-socials-link {
          opacity: 0.35;
        }

        .sm-socials-list:focus-within .sm-socials-link:focus-visible {
          opacity: 1;
        }

        .sm-socials-link {
          font-size: 1.2rem;
          font-weight: 500;
          color: #111;
          text-decoration: none;
          position: relative;
          padding: 2px 0;
          display: inline-block;
          transition:
            color 0.3s ease,
            opacity 0.3s ease;
        }

        .sm-socials-link:hover {
          color: var(--sm-accent, #ff0000);
        }

        .sm-panel-title {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: #fff;
          text-transform: uppercase;
        }

        .sm-panel-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .sm-panel-item {
          position: relative;
          color: #000;
          font-weight: 600;
          font-size: 3.5rem;
          cursor: pointer;
          line-height: 1;
          letter-spacing: -2px;
          text-transform: uppercase;
          transition:
            background 0.25s,
            color 0.25s;
          display: inline-block;
          text-decoration: none;
          padding-right: 1.4em;
        }

        .staggered-menu-panel .sm-socials-list .sm-socials-link {
          opacity: 1;
          transition: opacity 0.3s ease;
        }

        .staggered-menu-panel .sm-socials-list:hover .sm-socials-link:not(:hover) {
          opacity: 0.35;
        }

        .staggered-menu-panel .sm-socials-list:focus-within .sm-socials-link:not(:focus-visible) {
          opacity: 0.35;
        }

        .staggered-menu-panel .sm-socials-list .sm-socials-link:hover,
        .staggered-menu-panel .sm-socials-list .sm-socials-link:focus-visible {
          opacity: 1;
        }

        .sm-panel-itemLabel {
          display: inline-block;
          will-change: transform;
          transform-origin: 50% 100%;
        }

        .sm-panel-item:hover {
          color: var(--sm-accent, #5227ff);
        }

        .sm-panel-item--active {
          color: var(--sm-accent, #5227ff);
        }

        .sm-active-indicator,
        .sm-hover-indicator {
          display: none;
        }

        .staggered-menu-panel {
          position: absolute;
          top: 0;
          right: 0;
          width: clamp(260px, 38vw, 420px);
          height: 100%;
          background: white;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          flex-direction: column;
          padding: 6em 2em 2em 2em;
          overflow-y: auto;
          z-index: 10;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
        }

        .staggered-menu-panel::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3em;
          background: linear-gradient(to bottom, transparent, white);
          pointer-events: none;
          opacity: 1;
          transition: opacity 0.3s ease;
        }

        .staggered-menu-panel--no-fade::after {
          opacity: 0;
        }

        .sm-panel-list[data-numbering] {
          counter-reset: smItem;
        }

        .sm-panel-list[data-numbering] .sm-panel-item::after {
          counter-increment: smItem;
          content: counter(smItem, decimal-leading-zero);
          position: absolute;
          top: 0.1em;
          right: 2.8em;
          font-size: 18px;
          font-weight: 400;
          color: var(--sm-accent, #5227ff);
          letter-spacing: 0;
          pointer-events: none;
          user-select: none;
          opacity: var(--sm-num-opacity, 0);
        }

        @media (max-width: 1024px) {
          .staggered-menu-wrapper.fixed-wrapper .staggered-menu-header {
            padding: 1rem 1rem 0.75rem 1rem;
          }

          .staggered-menu-panel {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            padding: 6.25rem 1rem 1.25rem 1rem;
          }

          .sm-prelayers {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
          }

          .sm-panel-item {
            font-size: clamp(2.2rem, 9vw, 3rem);
            letter-spacing: -1px;
            padding-right: 1.2em;
          }

          .sm-panel-list[data-numbering] .sm-panel-item::after {
            right: 2.4em;
            font-size: 15px;
          }

          .staggered-menu-wrapper[data-open='true'] .sm-logo-img {
            filter: invert(100%);
          }

          .staggered-menu-wrapper[data-open='true'] .sm-toggle {
            color: #111 !important;
          }
        }

        @media (max-width: 640px) {
          .staggered-menu-wrapper.fixed-wrapper .staggered-menu-header {
            padding: 0.9rem 0.85rem 0.7rem 0.85rem;
          }

          .staggered-menu-panel {
            width: 100%;
            left: 0;
            right: 0;
            padding: 5.7rem 0.85rem 1rem 0.85rem;
          }

          .sm-panel-list {
            gap: 0.35rem;
          }

          .sm-panel-item {
            font-size: clamp(2rem, 11.2vw, 2.7rem);
            line-height: 0.95;
          }

          .sm-panel-list[data-numbering] .sm-panel-item::after {
            right: 2.05em;
            font-size: 13px;
          }

          .sm-socials {
            padding-top: 1rem;
            gap: 0.5rem;
          }

          .sm-socials-link {
            font-size: 1rem;
          }

          

          .staggered-menu-wrapper[data-open='true'] .sm-logo-img {
            filter: invert(100%);
          }

          .staggered-menu-wrapper[data-open='true'] .sm-toggle {
            color: #111 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default StaggeredMenu;
