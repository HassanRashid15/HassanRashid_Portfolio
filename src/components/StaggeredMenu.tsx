"use client";

import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Menu, X, Home, User, Project, Mail, Settings } from 'lucide-react';

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
}

interface StaggeredMenuProps {
  items: MenuItem[];
  className?: string;
  menuButtonClassName?: string;
  itemClassName?: string;
  staggerDelay?: number;
  animationDuration?: number;
}

const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items,
  className = "",
  menuButtonClassName = "",
  itemClassName = "",
  staggerDelay = 0.1,
  animationDuration = 0.3
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | HTMLAnchorElement)[]>([]);

  // Toggle menu with staggered animation
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Handle menu item click
  const handleItemClick = (item: MenuItem, index: number) => {
    // Animate item click
    gsap.to(itemsRef.current[index], {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
      onComplete: () => {
        // Close menu after click animation
        setIsOpen(false);
        
        // Execute item action
        if (item.onClick) {
          item.onClick();
        } else if (item.href) {
          window.location.href = item.href;
        }
      }
    });
  };

  // Animate menu items when open/close state changes
  useEffect(() => {
    if (!menuRef.current || itemsRef.current.length === 0) return;

    const tl = gsap.timeline();

    if (isOpen) {
      // Show menu with staggered entrance
      tl.set(menuRef.current, { display: 'flex' })
        .fromTo(
          menuRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: animationDuration, ease: "back.out(1.7)" }
        )
        .fromTo(
          itemsRef.current,
          { 
            opacity: 0, 
            y: 30, 
            scale: 0.8,
            rotationX: -45
          },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            rotationX: 0,
            duration: animationDuration,
            stagger: staggerDelay,
            ease: "back.out(1.7)"
          },
          "-=0.2"
        );
    } else {
      // Hide menu with staggered exit
      tl.to(itemsRef.current, {
        opacity: 0,
        y: -30,
        scale: 0.8,
        rotationX: 45,
        duration: animationDuration * 0.7,
        stagger: staggerDelay * 0.5,
        ease: "back.in(1.7)"
      })
      .to(menuRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: animationDuration * 0.7,
        ease: "back.in(1.7)",
        onComplete: () => {
          if (menuRef.current) {
            gsap.set(menuRef.current, { display: 'none' });
          }
        }
      }, "-=0.2");
    }

    return () => {
      tl.kill();
    };
  }, [isOpen, animationDuration, staggerDelay]);

  return (
    <div className={`staggered-menu-container ${className}`}>
      {/* Menu Toggle Button */}
      <button
        onClick={toggleMenu}
        className={`staggered-menu-toggle ${menuButtonClassName}`}
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Staggered Menu Items */}
      <div
        ref={menuRef}
        className="staggered-menu-items"
        style={{ display: 'none' }}
      >
        {items.map((item, index) => {
          const Component = item.href ? 'a' : 'button';
          return (
            <Component
              key={index}
              ref={el => {
                if (el) itemsRef.current[index] = el;
              }}
              href={item.href}
              onClick={() => handleItemClick(item, index)}
              className={`staggered-menu-item ${itemClassName}`}
              {...(item.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className="menu-item-icon">{item.icon}</span>
              <span className="menu-item-label">{item.label}</span>
            </Component>
          );
        })}
      </div>

      <style jsx>{`
        .staggered-menu-container {
          position: relative;
          display: inline-block;
        }

        .staggered-menu-toggle {
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1000;
        }

        .staggered-menu-toggle:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }

        .staggered-menu-items {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(20px);
          border-radius: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          min-width: 200px;
          z-index: 999;
        }

        .staggered-menu-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 0.5rem;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .staggered-menu-item:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateX(4px);
        }

        .menu-item-icon {
          width: 1.25rem;
          height: 1.25rem;
          flex-shrink: 0;
        }

        .menu-item-label {
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default StaggeredMenu;
