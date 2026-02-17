"use client";

import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { gsap } from 'gsap';
import config from '../data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [theme, setTheme] = useState('light');
  const [showButton, setShowButton] = useState(false);
  const [currentLanguageIndex, setCurrentLanguageIndex] = useState(0);
  const helloRef = useRef(null);
  const buttonRef = useRef(null);
  const screenRef = useRef(null);

  // Set classes on mount
  useEffect(() => {
    // Determine theme immediately on mount
    const savedTheme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);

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
    if (!isVisible || !helloRef.current) return;

    let langIndex = 0;
    let animationFrame: number;

    const animateLanguages = useCallback(() => {
      if (!helloRef.current) return;

      if (langIndex >= config.languages.length) {
        langIndex = 0;
      }

      const isFirstWord = langIndex === 0;
      const language = config.languages[langIndex];

      // Clear and split text into spans for staggered animation
      helloRef.current.innerHTML = language.text
        .split('')
        .map(char => `<span class="welcome-char">${char === ' ' ? '&nbsp;' : char}</span>`)
        .join('');

      const chars = helloRef.current.querySelectorAll('.welcome-char');

      const tl = gsap.timeline({
        onComplete: () => {
          langIndex++;
          animateLanguages();
        }
      });

      if (!isFirstWord) {
        // Staggered enter animation for letters
        tl.fromTo(chars,
          {
            opacity: 0,
            y: 40,
            rotateX: -90,
            scale: 0.8,
            filter: 'blur(10px)'
          },
          {
            duration: 0.8,
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            filter: 'blur(0px)',
            stagger: 0.05,
            ease: "expo.out"
          }
        );
      } else {
        // For first word, ensure letters are visible
        gsap.set(chars, { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' });
      }

      // Staggered exit animation
      tl.to(chars, {
        duration: 0.6,
        opacity: 0,
        y: -40,
        rotateX: 90,
        scale: 1.2,
        filter: 'blur(10px)',
        stagger: 0.03,
        delay: isFirstWord ? 1.5 : 0.8,
        ease: "expo.in"
      });
    }, [helloRef, config.languages]);
    
    // Start animation
    animateLanguages();

    return () => {
      // Cleanup
    };
  }, [isVisible]);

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
            scale: 0.8
          },
          {
            duration: 1,
            opacity: 1,
            y: 0,
            scale: 1,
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
        scale: 1.1,
        filter: "blur(20px)",
        ease: "expo.inOut"
      });

      // Also scale down the content slightly
      tl.to(".welcome-content", {
        duration: 1,
        scale: 0.9,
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
      <div className="welcome-content">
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