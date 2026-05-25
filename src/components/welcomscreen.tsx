
import React, { useState, useEffect, useCallback, memo } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { shouldSkipWelcomeScreen } from '@/lib/audit-detection';
import config from '@/data/welcomescreen.json';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onDismiss?: () => void;
}

const WelcomeScreen = memo(({ onDismiss }: WelcomeScreenProps) => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [langIndex, setLangIndex] = useState(0);

  const language = config.languages[langIndex] as {
    text: string;
    direction?: string;
  };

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
          <div className="welcome-hello-wrapper">
            <div
              key={langIndex}
              className="welcome-hello welcome-hello-cycle"
              dir={language.direction ?? 'ltr'}
            >
              {language.text}
            </div>
          </div>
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
