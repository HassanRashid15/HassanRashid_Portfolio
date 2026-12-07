'use client';

import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import BlurTextAnimator from '@/components/effects/BlurText';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

// Delay between each letter (ms)
const LETTER_DELAY_MS = 55;
// How long one letter's blur-in transition takes (s)
const LETTER_DURATION_S = 0.6;
// How long the greeting is held fully visible before exiting (ms)
const HOLD_MS = 900;
// Exit fade duration (ms)
const EXIT_MS = 380;

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const [isVisible, setIsVisible]     = useState(true);
  const [isExiting, setIsExiting]     = useState(false);
  const [showButton, setShowButton]   = useState(false);
  const [langIndex, setLangIndex]     = useState(0);
  const [cycleKey, setCycleKey]       = useState(0); // remounts BlurTextAnimator cleanly
  const [wordExiting, setWordExiting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => { if (timerRef.current) clearTimeout(timerRef.current); };

  const language = config.languages[langIndex] as { text: string; direction?: string };
  // Total time for all letters to animate in
  const letterCount  = language.text.replace(/\s/g, '').length;
  const enterTotalMs = (letterCount - 1) * LETTER_DELAY_MS + LETTER_DURATION_S * 1000 + 80;

  // ── Scroll lock ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isVisible) return;
    const prevent     = (e: Event) => e.preventDefault();
    const preventKeys = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))
        e.preventDefault();
    };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow            = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    // Add welcome-screen-active class to hide floating elements
    document.documentElement.classList.add(config.settings.classes.active);
    document.body.classList.add(config.settings.classes.active);
    window.addEventListener('wheel',     prevent,     { passive: false });
    window.addEventListener('touchmove', prevent,     { passive: false });
    window.addEventListener('keydown',   preventKeys);
    return () => {
      document.body.style.overflow            = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('wheel',     prevent);
      window.removeEventListener('touchmove', prevent);
      window.removeEventListener('keydown',   preventKeys);
    };
  }, [isVisible]);

  // ── Skip check ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (shouldSkipWelcomeScreen()) onDismiss?.();
  }, [onDismiss]);

  // ── Cycle a greeting: enter → hold → exit → next ─────────────────────────
  const runCycle = useCallback((idx: number, key: number) => {
    const lang      = config.languages[idx] as { text: string; direction?: string };
    const letters   = lang.text.replace(/\s/g, '').length;
    const enterMs   = (letters - 1) * LETTER_DELAY_MS + LETTER_DURATION_S * 1000 + 80;

    // hold after letters finish
    timerRef.current = setTimeout(() => {
      setWordExiting(true);
      // exit animation
      timerRef.current = setTimeout(() => {
        const next = (idx + 1) % config.languages.length;
        setWordExiting(false);
        setLangIndex(next);
        setCycleKey(key + 1);
      }, EXIT_MS);
    }, enterMs + HOLD_MS);
  }, []);

  // Start a cycle whenever langIndex / cycleKey change
  useEffect(() => {
    if (!isVisible) return;
    clear();
    runCycle(langIndex, cycleKey);
    return clear;
  }, [langIndex, cycleKey, isVisible, runCycle]);

  // Show button after 4 greetings
  useEffect(() => {
    if (langIndex >= 4 && !showButton) setShowButton(true);
  }, [langIndex, showButton]);

  // ── Dismiss ───────────────────────────────────────────────────────────────
  const handleDismiss = useCallback(() => {
    clear();
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      document.documentElement.classList.remove(config.settings.classes.active);
      document.body.classList.remove(config.settings.classes.active);
      localStorage.setItem(config.settings.localStorageKey, 'true');
      document.documentElement.classList.add(config.settings.classes.hidden);
      onDismiss?.();
    }, 800);
  }, [onDismiss]);

  if (!isVisible) return null;

  return (
    <div
      id="welcome-screen"
      className={`welcome-screen dark ${isExiting ? 'welcome-screen--exit' : ''}`}
    >
      <div className="welcome-ambient" aria-hidden="true" />

      {/* Neon shapes */}
      <div className="welcome-neon-shape welcome-neon-shape--top-left" aria-hidden="true">
        <svg viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="circle-inside-tl">
              <path d="M 0 0 L 140 0 A 140 140 0 0 1 0 140 Z" />
            </clipPath>
            <radialGradient id="inner-shadow-tl" cx="0" cy="0" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="82%" stopColor="#000000" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <filter id="inset-blur-tl" x="-20%" y="-20%" width="140%" height="140%" filterUnits="objectBoundingBox">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          {/* Shadow clipped strictly inside the circle */}
          <g clipPath="url(#circle-inside-tl)">
            <path d="M 0 0 L 140 0 A 140 140 0 0 1 0 140 Z" fill="url(#inner-shadow-tl)" className="neon-inner-shadow" />
            <path d="M 125 0 A 125 125 0 0 1 0 125" stroke="#000000" strokeWidth="16" fill="none" className="neon-inset-shadow" strokeLinecap="round" filter="url(#inset-blur-tl)" />
          </g>
          <path d="M 175 0 A 175 175 0 0 1 0 175" stroke="#12b76a" strokeWidth="1.5" fill="none" className="neon-path-outer" strokeLinecap="round" />
          {/* Neon tube: soft bloom + sharp bright core */}
          <path d="M 140 0 A 140 140 0 0 1 0 140" stroke="#12b76a" strokeWidth="8" fill="none" className="neon-path-bloom" strokeLinecap="round" />
          <path d="M 140 0 A 140 140 0 0 1 0 140" stroke="#12b76a" strokeWidth="3.5" fill="none" className="neon-path" strokeLinecap="round" />
          <path d="M 140 0 A 140 140 0 0 1 0 140" stroke="#b8ffd4" strokeWidth="1.25" fill="none" className="neon-path-inner" strokeLinecap="round" />
        </svg>
      </div>
      <div className="welcome-neon-shape welcome-neon-shape--bottom-right" aria-hidden="true">
        <svg viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="circle-inside-br">
              <path d="M 350 350 L 210 350 A 140 140 0 0 1 350 210 Z" />
            </clipPath>
            <radialGradient id="inner-shadow-br" cx="350" cy="350" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="82%" stopColor="#000000" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <filter id="inset-blur-br" x="-20%" y="-20%" width="140%" height="140%" filterUnits="objectBoundingBox">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          {/* Shadow clipped strictly inside the circle */}
          <g clipPath="url(#circle-inside-br)">
            <path d="M 350 350 L 210 350 A 140 140 0 0 1 350 210 Z" fill="url(#inner-shadow-br)" className="neon-inner-shadow" />
            <path d="M 225 350 A 125 125 0 0 1 350 225" stroke="#000000" strokeWidth="16" fill="none" className="neon-inset-shadow" strokeLinecap="round" filter="url(#inset-blur-br)" />
          </g>
          <path d="M 175 350 A 175 175 0 0 1 350 175" stroke="#12b76a" strokeWidth="1.5" fill="none" className="neon-path-outer" strokeLinecap="round" />
          {/* Neon tube: soft bloom + sharp bright core */}
          <path d="M 210 350 A 140 140 0 0 1 350 210" stroke="#12b76a" strokeWidth="8" fill="none" className="neon-path-bloom" strokeLinecap="round" />
          <path d="M 210 350 A 140 140 0 0 1 350 210" stroke="#12b76a" strokeWidth="3.5" fill="none" className="neon-path" strokeLinecap="round" />
          <path d="M 210 350 A 140 140 0 0 1 350 210" stroke="#b8ffd4" strokeWidth="1.25" fill="none" className="neon-path-inner" strokeLinecap="round" />
        </svg>
      </div>

      <div className="welcome-content relative z-10">

        {/* ── Greeting letters ── */}
        <div className="welcome-hello-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={cycleKey}
              className="welcome-hello-wrapper"
              initial={{ opacity: 1 }}
              animate={{ opacity: wordExiting ? 0 : 1, filter: wordExiting ? 'blur(10px)' : 'blur(0px)', y: wordExiting ? -18 : 0 }}
              transition={{ duration: EXIT_MS / 1000, ease: 'easeInOut' }}
              dir={language.direction ?? 'ltr'}
            >
              <BlurTextAnimator
                text={language.text}
                animateBy="letters"
                direction="bottom"
                delay={LETTER_DELAY_MS}
                stepDuration={LETTER_DURATION_S}
                autoPlay
                className="welcome-hello"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Continue button ── */}
        <AnimatePresence>
          {showButton && (
            <motion.button
              key="btn"
              id="welcome-continue-btn"
              className="welcome-continue-btn welcome-continue-btn--ready"
              onClick={handleDismiss}
              type="button"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              {config.texts.continueButton}
              <span className="welcome-btn-arrow" aria-hidden="true">→</span>
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';
export default WelcomeScreen;
