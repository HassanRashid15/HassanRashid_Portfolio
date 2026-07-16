import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import BlurTextAnimator from '@/components/BlurText';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

// Delay between each letter (ms)
const LETTER_DELAY_MS = 70;
// How long one letter's blur-in transition takes (s)
const LETTER_DURATION_S = 0.45;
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
    const prevOverflow = document.body.style.overflow;
    const prevPosition = document.body.style.position;
    document.body.style.overflow           = 'hidden';
    document.body.style.position           = 'fixed';
    document.body.style.width              = '100%';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('wheel',     prevent,     { passive: false });
    window.addEventListener('touchmove', prevent,     { passive: false });
    window.addEventListener('keydown',   preventKeys);
    return () => {
      document.body.style.overflow            = prevOverflow;
      document.body.style.position            = prevPosition;
      document.body.style.width               = '';
      document.documentElement.style.overflow  = '';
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

  // Show button after 3 greetings
  useEffect(() => {
    if (langIndex >= 3 && !showButton) setShowButton(true);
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

        {/* ── Progress dots ── */}
        <div className="welcome-dots" aria-hidden="true">
          {config.languages.map((_, i) => (
            <motion.span
              key={i}
              className="welcome-dot"
              animate={{
                scale:           i === langIndex ? 1.2 : 0.7,
                opacity:         i === langIndex ? 1 : i < langIndex ? 0.4 : 0.2,
                backgroundColor: i === langIndex ? '#12b76a' : i < langIndex ? '#12b76a66' : '#ffffff22',
              }}
              transition={{ duration: 0.25 }}
            />
          ))}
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
