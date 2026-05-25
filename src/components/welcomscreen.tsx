
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import type { gsap } from 'gsap';
import { useTheme } from '@/components/ThemeProvider';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const helloRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<typeof gsap | null>(null);
  const [gsapReady, setGsapReady] = useState(false);

  useEffect(() => {
    import('gsap').then((mod) => {
      gsapRef.current = mod.gsap;
      setGsapReady(true);
    });
  }, []);

  const animateLanguages = useCallback(() => {
    const gsap = gsapRef.current;
    if (!gsap || !helloRef.current) return;

    let langIndex = 0;

    const runAnimation = () => {
      if (!gsapRef.current || !helloRef.current) return;

      if (langIndex >= config.languages.length) {
        langIndex = 0;
      }

      const language = config.languages[langIndex] as { text: string; lang?: string; code?: string; direction?: string };

      const dir = language.direction ?? 'ltr';
      helloRef.current.setAttribute('dir', dir);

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

  useEffect(() => {
    document.documentElement.classList.add(config.settings.classes.active);
    document.body.classList.add(config.settings.classes.active);

    const timer = setTimeout(() => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('welcome-loading');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible || !gsapReady) return;
    animateLanguages();
  }, [isVisible, gsapReady, animateLanguages]);

  useEffect(() => {
    const gsap = gsapRef.current;
    if (!isVisible || !gsapReady || !gsap || !buttonRef.current) return;

    const buttonTimer = setTimeout(() => {
      if (buttonRef.current && gsapRef.current) {
        buttonRef.current.style.visibility = 'visible';
        gsapRef.current.fromTo(buttonRef.current,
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
    }, 2500);

    return () => clearTimeout(buttonTimer);
  }, [isVisible, gsapReady]);

  const handleDismiss = () => {
    const gsap = gsapRef.current;
    if (!gsap || !screenRef.current) {
      setIsVisible(false);
      onDismiss?.();
      return;
    }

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

    tl.to(screenRef.current, {
      duration: 1.5,
      opacity: 0,
      transform: "scale(1.1)",
      filter: "blur(20px)",
      ease: "expo.inOut"
    });

    tl.to(".welcome-content", {
      duration: 1,
      transform: "scale(0.9)",
      opacity: 0,
      ease: "power2.inOut"
    }, 0);
  };

  if (!isVisible) return null;

  return (
    <div
      ref={screenRef}
      id="welcome-screen"
      className={`welcome-screen ${theme === 'dark' ? 'dark' : ''}`}
    >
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
