"use client";

import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { gsap } from 'gsap';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/ThemeProvider';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

const FloatingLines = dynamic(() => import('@/components/FloatingLines').then(mod => ({ default: mod.default })), {
  ssr: false,
  loading: () => <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" />
}) as any;

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const [currentLanguageIndex, setCurrentLanguageIndex] = useState(0);
  const helloRef = useRef(null);
  const buttonRef = useRef(null);
  const screenRef = useRef(null);

  const animateLanguages = useCallback(() => {
    if (!helloRef.current) return;

    let langIndex = 0;

    const runAnimation = () => {
      if (!helloRef.current) return;

      if (langIndex >= config.languages.length) {
        langIndex = 0;
      }

      const language = config.languages[langIndex] as { text: string; lang?: string; code?: string; direction?: string };

      // Apply RTL from config when present (e.g. Arabic, Urdu)
      const dir = language.direction ?? 'ltr';
      helloRef.current.setAttribute('dir', dir);

      // Clear and split text into spans for staggered animation
      helloRef.current.innerHTML = language.text
        .split('')
        .map(char => `<span class="welcome-char">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');

      const chars = helloRef.current.querySelectorAll('.welcome-char');

      const tl = gsap.timeline({
        onComplete: () => {
          langIndex++;
          runAnimation();
        }
      });

      // Always use staggered enter so loop from last → first is smooth
      tl.fromTo(chars,
        {
          opacity: 0,
          y: 30,
          rotateX: -80,
          transform: "scale(0.9)",
          filter: 'blur(10px)'
        },
        {
          duration: 0.7,
          opacity: 1,
          y: 0,
          rotateX: 0,
          transform: "scale(1)",
          filter: 'blur(0px)',
          stagger: 0.04,
          ease: "expo.out"
        }
      );

      // Staggered exit animation, then next word starts via onComplete
      tl.to(chars, {
        duration: 0.5,
        opacity: 0,
        y: -20,
        rotateX: 90,
        transform: "scale(1.1)",
        filter: 'blur(10px)',
        stagger: 0.01,
        delay: 1.4,
        ease: "expo.in"
      });
    };

    runAnimation();
  }, []);

  // Set classes on mount
  useEffect(() => {
    // Theme is now forced to light

    document.documentElement.classList.add(config.settings.classes.active);
    document.body.classList.add(config.settings.classes.active);

    // Small delay to ensure React has rendered the interactive screen before hiding the static one
    const timer = setTimeout(() => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('welcome-loading');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Language animation - GSAP version with enhanced smoothness
  useEffect(() => {
    if (!isVisible) return;

    animateLanguages();
  }, [isVisible, animateLanguages]);

  // Show button with a more elegant entrance
  useEffect(() => {
    if (!isVisible || !buttonRef.current) return;

    const buttonTimer = setTimeout(() => {
      if (buttonRef.current) {
        buttonRef.current.style.visibility = 'visible';
        gsap.fromTo(buttonRef.current,
          {
            opacity: 0,
            y: 30,
            transform: "translateY(20px)"
          },
          {
            duration: 1,
            opacity: 1,
            y: 0,
            transform: "translateY(0px)",
            ease: "elastic.out(1, 0.75)"
          }
        );
      }
    }, 2500); // Slightly earlier than 3s

    return () => clearTimeout(buttonTimer);
  }, [isVisible]);

  const handleDismiss = () => {
    if (screenRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          document.documentElement.classList.remove(config.settings.classes.active);
          document.body.classList.remove(config.settings.classes.active);
          localStorage.setItem(config.settings.localStorageKey, 'true');
          document.documentElement.classList.add(config.settings.classes.hidden);

          if (onDismiss) {
            onDismiss();
          }
        }
      });

      // Dramatic exit: scale up, fade out, and blur increase
      tl.to(screenRef.current, {
        duration: 1.5,
        opacity: 0,
        transform: "scale(1.1)",
        filter: "blur(20px)",
        ease: "expo.inOut"
      });

      // Also scale down the content slightly
      tl.to(".welcome-content", {
        duration: 1,
        transform: "scale(0.9)",
        opacity: 0,
        ease: "power2.inOut"
      }, 0);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={screenRef}
      id="welcome-screen"
      className={`welcome-screen ${theme === 'dark' ? 'dark' : ''}`}
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <FloatingLines 
          linesGradient={theme === 'dark' ? ['#6e06f2', '#e947f5', '#2f4ba2'] : ['#6e06f2', '#e947f5', '#2f4ba2']}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[8, 6, 4]}
          animationSpeed={0.5}
          interactive={true}
          mixBlendMode="screen"
        />
      </div>

      <div className="welcome-content relative z-10">
        <div className="welcome-hello-container">
          <div className="welcome-hello-wrapper">
            <div
              ref={helloRef}
              className="welcome-hello"
              style={{
                opacity: 1,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {config.languages[0].text}
            </div>
          </div>
        </div>

        <button
          ref={buttonRef}
          id="welcome-continue-btn"
          className="welcome-continue-btn"
          onClick={handleDismiss}
          style={{
            visibility: 'hidden',
            opacity: 0,
            transform: 'translateY(20px)'
          }}
        >
          {config.texts.continueButton}
        </button>
      </div>
    </div>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';

export default WelcomeScreen;