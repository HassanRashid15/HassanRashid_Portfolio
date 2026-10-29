'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useResumeModalContext } from '@/components/ResumeModalContext';

interface ChatbotToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

const MAX_PUPIL_TRAVEL = 5;

export const ChatbotToggle: React.FC<ChatbotToggleProps> = ({ isOpen, onToggle }) => {
  const { isResumeModalOpen } = useResumeModalContext();
  const [isWelcomeScreenActive, setIsWelcomeScreenActive] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const leftPupilRef = useRef<HTMLSpanElement>(null);
  const rightPupilRef = useRef<HTMLSpanElement>(null);
  const leftGlintRef = useRef<HTMLSpanElement>(null);
  const rightGlintRef = useRef<HTMLSpanElement>(null);
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Check if welcome screen is active
  useEffect(() => {
    const checkWelcomeScreen = () => {
      const isActive = document.body.classList.contains('welcome-screen-active') ||
                       document.documentElement.classList.contains('welcome-screen-active');
      setIsWelcomeScreenActive(isActive);
    };

    checkWelcomeScreen();

    // Use MutationObserver to detect class changes
    const observer = new MutationObserver(checkWelcomeScreen);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const applyPupil = (
      pupil: HTMLSpanElement | null,
      glint: HTMLSpanElement | null,
      offsetX: number,
      offsetY: number,
    ) => {
      if (pupil) {
        pupil.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
      }
      if (glint) {
        glint.style.transform = `translate(calc(-50% + ${offsetX + 2}px), calc(-50% + ${offsetY - 2}px))`;
      }
    };

    const updatePupils = () => {
      rafRef.current = null;
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = pointerRef.current.x - centerX;
      const dy = pointerRef.current.y - centerY;
      const angle = Math.atan2(dy, dx);
      const raw = Math.hypot(dx, dy);
      const distance = Math.min(MAX_PUPIL_TRAVEL, raw / 25);
      const offsetX = Math.cos(angle) * distance;
      const offsetY = Math.sin(angle) * distance;

      applyPupil(leftPupilRef.current, leftGlintRef.current, offsetX, offsetY);
      applyPupil(rightPupilRef.current, rightGlintRef.current, offsetX, offsetY);
    };

    const onMove = (event: MouseEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (rafRef.current == null) {
        rafRef.current = window.requestAnimationFrame(updatePupils);
      }
    };

    // Seed from last known pointer if available so eyes aren't stuck top-left
    pointerRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    updatePupils();

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const scheduleBlink = () => {
      const delay = 1600 + Math.random() * 2200;
      timeoutId = setTimeout(() => {
        const both = Math.random() > 0.3;
        const duration = 80 + Math.random() * 50;

        const blink = (el: HTMLDivElement | null) => {
          if (!el) return;
          el.style.transform = 'scaleY(0.08)';
          setTimeout(() => {
            el.style.transform = 'scaleY(1)';
          }, duration);
        };

        if (both) {
          blink(leftEyeRef.current);
          blink(rightEyeRef.current);
        } else if (Math.random() > 0.5) {
          blink(leftEyeRef.current);
        } else {
          blink(rightEyeRef.current);
        }

        scheduleBlink();
      }, delay);
    };

    scheduleBlink();
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      className={`site-floating-control fixed bottom-6 right-6 z-[60] group transition-opacity duration-300 ${
        isOpen || isResumeModalOpen || isWelcomeScreenActive ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`absolute bottom-full right-0 mb-3 rounded-xl bg-gray-900/95 backdrop-blur-sm px-4 py-2.5 text-sm text-white whitespace-nowrap transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-y-0.5 shadow-lg ${
          isOpen ? 'hidden' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">👋</span>
          <span>Chat with Hassan&apos;s AI Assistant</span>
        </div>
        <div className="absolute top-full right-6 h-0 w-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-gray-900/95" />
      </div>

      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        className={`relative flex h-16 w-16 items-center justify-center rounded-full cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.32)] ${
          isOpen ? 'scale-95' : 'scale-100'
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {!isOpen && (
          <span className="absolute -top-0.5 -right-[9px] z-10 h-3 w-3 rounded-full bg-emerald-500">
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping" />
          </span>
        )}

        <div className="flex items-center justify-center gap-1" aria-hidden>
          <div
            ref={leftEyeRef}
            className="relative h-4 w-4 rounded-full border border-gray-900 bg-white origin-center transition-transform duration-100"
          >
            <span
              ref={leftPupilRef}
              className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-gray-950 will-change-transform"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
            <span
              ref={leftGlintRef}
              className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-white/90 will-change-transform"
              style={{ transform: 'translate(calc(-50% + 2px), calc(-50% - 2px))' }}
            />
          </div>
          <div
            ref={rightEyeRef}
            className="relative h-4 w-4 rounded-full border border-gray-900 bg-white origin-center transition-transform duration-100"
          >
            <span
              ref={rightPupilRef}
              className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-gray-950 will-change-transform"
              style={{ transform: 'translate(-50%, -50%)' }}
            />
            <span
              ref={rightGlintRef}
              className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-white/90 will-change-transform"
              style={{ transform: 'translate(calc(-50% + 2px), calc(-50% - 2px))' }}
            />
          </div>
        </div>
      </button>
    </div>
  );
};
