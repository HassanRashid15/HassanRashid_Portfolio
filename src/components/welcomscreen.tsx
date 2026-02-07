"use client";

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import config from '../data/welcomescreen.json';
import './WelcomeScreen.css';

const WelcomeScreen = ({ onDismiss }) => {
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

  // Language animation - GSAP version matching your vanilla JS
  useEffect(() => {
    if (!isVisible || !helloRef.current) return;

    let langIndex = 0;

    const animateLanguages = () => {
      if (!helloRef.current) return;

      if (langIndex >= config.languages.length) {
        langIndex = 0;
      }

      // If we are at the first word, we want to skip the 'show' animation phase 
      // since it's already visible from the static HTML / initial state
      const isFirstWord = langIndex === 0;
      const language = config.languages[langIndex];
      helloRef.current.innerText = language.text;

      const tl = gsap.timeline({
        onComplete: () => {
          langIndex++;
          animateLanguages();
        }
      });

      if (!isFirstWord) {
        // Normal enter animation for subsequent words
        tl.to(helloRef.current, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out"
        });
      } else {
        // For first word, ensure it's visible without animation
        gsap.set(helloRef.current, { opacity: 1, y: 0 });
      }

      // Both cases need the exit animation
      tl.to(helloRef.current, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        delay: isFirstWord ? 0.8 : 0.25, // Slightly longer delay for the first word
        ease: "power2.in"
      });
    };

    // Start animation
    animateLanguages();

    return () => {
      // Cleanup will be handled by GSAP timeline completion
    };
  }, [isVisible]);

  // Show button after 3 seconds - GSAP version
  useEffect(() => {
    if (!isVisible || !buttonRef.current) return;

    const buttonTimer = setTimeout(() => {
      if (buttonRef.current) {
        buttonRef.current.style.visibility = 'visible';
        gsap.to(buttonRef.current, {
          duration: 0.8,
          opacity: 1,
          y: 0,
          ease: "power3.out"
        });
      }
    }, 3000);

    return () => clearTimeout(buttonTimer);
  }, [isVisible]);

  const handleDismiss = () => {
    if (screenRef.current) {
      gsap.to(screenRef.current, {
        duration: 1.2,
        opacity: 0,
        ease: "power4.inOut",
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
};

export default WelcomeScreen;