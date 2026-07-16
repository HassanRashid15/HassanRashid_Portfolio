import React, { useState, useEffect, useCallback, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import BlurText from '@/components/BlurText';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

// How long each greeting is fully visible before cycling to the next (ms)
const HOLD_MS = 1000;
// How long the blur-in animation runs per word (ms) — must match BlurText timing
const ENTER_MS = 600;
// Fade-out duration (ms)
const EXIT_MS = 450;
// Delay between words inside one greeting
const WORD_DELAY = 140;

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [langIndex, setLangIndex] = useState(0);
  const [phase, setPhase] = useState<'entering' | 'visible' | 'exiting'>('entering');
  const [wordsDone, setWordsDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const language = config.languages[langIndex] as { text: string; direction?: string };
  const wordCount = language.text.trim().split(/\s+/).length;
  // Total time for all words to animate in
  const enterTotal = ENTER_MS + (wordCount - 1) * WORD_DELAY;

  // ── Scroll lock ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isVisible) return;

    const prevent = (e: Event) => e.preventDefault();
    const preventKeys = (e: KeyboardEvent) => {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (scrollKeys.includes(e.key)) e.preventDefault();
    };

    // Hard-lock scroll
    const prev = document.body.style.overflow;
    const prevPos = document.body.style.position;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    document.documentElement.style.overflow = 'hidden';

    window.addEventListener('wheel', prevent, { passive: false });
    window.addEventListener('touchmove', prevent, { passive: false });
    window.addEventListener('keydown', preventKeys);

    return () => {
      document.body.style.overflow = prev;
      document.body.style.position = prevPos;
      document.body.style.width = '';
      document.documentElement.style.overflow = '';
      window.removeEventListener('wheel', prevent);
      window.removeEventListener('touchmove', prevent);
      window.removeEventListener('keydown', preventKeys);
    };
  }, [isVisible]);

  // ── Skip check ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (shouldSkipWelcomeScreen()) {
      onDismiss?.();
    }
  }, [onDismiss]);

  // ── Phase machine ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isVisible) return;

    if (phase === 'entering') {
      // Wait for all words to animate in, then switch to visible (hold)
      timerRef.current = setTimeout(() => {
        setPhase('visible');
        setWordsDone(true);
      }, enterTotal + 80);
    }

    if (phase === 'visible') {
      timerRef.current = setTimeout(() => setPhase('exiting'), HOLD_MS);
    }

    if (phase === 'exiting') {
      timerRef.current = setTimeout(() => {
        const next = (langIndex + 1) % config.languages.length;
        setLangIndex(next);
        setWordsDone(false);
        setPhase('entering');
      }, EXIT_MS + 80);
    }

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [phase, isVisible, enterTotal, langIndex]);

  // ── Show button after a few cycles ───────────────────────────────────────
  useEffect(() => {
    if (langIndex >= 3 && !showButton) setShowButton(true);
  }, [langIndex, showButton]);

  // ── Dismiss ───────────────────────────────────────────────────────────────
  const handleDismiss = useCallback(() => {
    setIsExiting(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    setTimeout(() => {
      setIsVisible(false);
      document.documentElement.classList.remove(config.settings.classes.active);
      document.body.classList.remove(config.settings.classes.active);
      localStorage.setItem(config.settings.localStorageKey, 'true');
      document.documentElement.classList.add(config.settings.classes.hidden);
      onDismiss?.();
    }, 900);
  }, [onDismiss]);

  if (!isVisible) return null;

  return (
    <motion.div
      id="welcome-screen"
      className={`welcome-screen dark ${isExiting ? 'welcome-screen--exit' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Ambient radial pulse */}
      <div className="welcome-ambient" aria-hidden="true" />

      <div className="welcome-content relative z-10">

        {/* ── Greeting word ── */}
        <div className="welcome-hello-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={langIndex}
              className="welcome-hello-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
              exit={{ opacity: 0, filter: 'blur(8px)', y: -20 }}
              transition={{ duration: EXIT_MS / 1000, ease: 'easeInOut' }}
              dir={language.direction ?? 'ltr'}
            >
              <BlurText
                key={`${langIndex}-blur`}
                text={language.text}
                animateBy="words"
                direction="bottom"
                delay={WORD_DELAY}
                stepDuration={0.42}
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
                scale: i === langIndex ? 1 : 0.6,
                opacity: i === langIndex ? 1 : i < langIndex ? 0.35 : 0.2,
                backgroundColor: i === langIndex ? '#12b76a' : i < langIndex ? '#12b76a66' : '#ffffff33',
              }}
              transition={{ duration: 0.3 }}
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
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: [0.175, 0.885, 0.32, 1.275] }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {config.texts.continueButton}
              <span className="welcome-btn-arrow" aria-hidden="true">→</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';
export default WelcomeScreen;
