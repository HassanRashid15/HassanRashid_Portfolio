import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import config from '../data/welcomescreen.json';
import './WelcomeScreen.css';

const WelcomeScreen = ({ onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState(config.languages[0]);
  const helloRef = useRef(null);
  const buttonRef = useRef(null);
  const screenRef = useRef(null);

  // Check if welcome screen was already shown
  useEffect(() => {
    // const wasShown = localStorage.getItem(config.settings.localStorageKey) === 'true';
    // if (!wasShown) {
      setIsVisible(true);
      document.documentElement.classList.add(config.settings.classes.active);
      document.body.classList.add(config.settings.classes.active);
    // }
  }, []);

  // Language animation
  useEffect(() => {
    if (!isVisible) return;

    let langIndex = 0;

    const animateLanguages = () => {
      if (langIndex >= config.languages.length) {
        langIndex = 0;
      }

      const language = config.languages[langIndex];
      setCurrentLanguage(language);
      langIndex++;
    };

    // Start animation
    const interval = setInterval(animateLanguages, config.settings.animationDuration.languageChange * 1000 + config.settings.animationDuration.languageDelay * 1000);

    // Show button after delay
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, config.settings.animationDuration.buttonDelay);

    return () => {
      clearInterval(interval);
      clearTimeout(buttonTimer);
    };
  }, [isVisible]);

  const handleDismiss = () => {
    setIsVisible(false);
    document.documentElement.classList.remove(config.settings.classes.active);
    document.body.classList.remove(config.settings.classes.active);
    localStorage.setItem(config.settings.localStorageKey, 'true');
    document.documentElement.classList.add(config.settings.classes.hidden);
    
    if (onDismiss) {
      onDismiss();
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          ref={screenRef}
          id="welcome-screen" 
          className="welcome-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: config.settings.animationDuration.dismissDuration, ease: "easeInOut" }}
        >
          <div className="welcome-content">
            <div className="welcome-hello-container">
              <div className="welcome-hello-wrapper">
                <motion.div 
                  ref={helloRef}
                  className="welcome-hello"
                  key={currentLanguage.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ 
                    duration: config.settings.animationDuration.languageChange,
                    ease: "easeOut"
                  }}
                  style={{
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {currentLanguage.text}
                </motion.div>
              </div>
            </div>
            
            <AnimatePresence>
              {showButton && (
                <motion.button
                  ref={buttonRef}
                  id="welcome-continue-btn"
                  className="welcome-continue-btn"
                  onClick={handleDismiss}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  {config.texts.continueButton}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;