import React, { useState, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/ThemeProvider';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

function WordByWordBlurText({ text, dir = 'ltr' }: { text: string; dir?: string }) {
  const words = text.split(' ');
  return (
    <div dir={dir} className="flex flex-wrap items-center justify-center gap-x-[0.22em] gap-y-1">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: 'blur(14px)', y: 28 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 0.55, delay: i * 0.13, ease: [0.4, 0, 0.2, 1] }}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [langIndex, setLangIndex] = useState(0);

  const language = config.languages[langIndex] as { text: string; direction?: string };

  useEffect(() => {
    if (shouldSkipWelcomeScreen()) {
      onDismiss?.();
      return;
    }
    document.documentElement.classList.add(config.settings.classes.active);
    document.body.classList.add(config.settings.classes.active);
    const timer = setTimeout(() => {
      document.documentElement.classList.remove('welcome-loading');
    }, 100);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  useEffect(() => {
    if (!isVisible) return;
    const cycle = setInterval(() => {
      setLangIndex((i) => (i + 1) % config.languages.length);
    }, 2800);
    return () => clearInterval(cycle);
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setShowButton(true), 2500);
    return () => clearTimeout(timer);
  }, [isVisible]);

  const handleDismiss = useCallback(() => {
    setIsExiting(true);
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
    <div
      id="welcome-screen"
      className={`welcome-screen ${theme === 'dark' ? 'dark' : ''} ${isExiting ? 'welcome-screen--exit' : ''}`}
    >
      <div className="welcome-content relative z-10">
        <div className="welcome-hello-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={langIndex}
              className="welcome-hello"
              dir={language.direction ?? 'ltr'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(10px)', y: -16, transition: { duration: 0.35 } }}
              transition={{ duration: 0.2 }}
            >
              <WordByWordBlurText
                text={language.text}
                dir={language.direction ?? 'ltr'}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          id="welcome-continue-btn"
          className={`welcome-continue-btn ${showButton ? 'welcome-continue-btn--ready' : ''}`}
          onClick={handleDismiss}
          type="button"
        >
          {config.texts.continueButton}
        </button>
      </div>
    </div>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';

export default WelcomeScreen;
