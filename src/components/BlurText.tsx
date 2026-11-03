'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, type Transition, type Easing } from 'framer-motion';

// ── Word-by-word blur-in animator (default export, used by WelcomeScreen) ────

type BlurTextAnimatorProps = {
  text?: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
  threshold?: number;
  rootMargin?: string;
  animationFrom?: Record<string, string | number>;
  animationTo?: Array<Record<string, string | number>>;
  easing?: Easing | Easing[];
  onAnimationComplete?: () => void;
  stepDuration?: number;
  /** If true, animate immediately without waiting for viewport */
  autoPlay?: boolean;
};

const buildKeyframes = (
  from: Record<string, string | number>,
  steps: Array<Record<string, string | number>>
): Record<string, Array<string | number>> => {
  const keys = new Set<string>([
    ...Object.keys(from),
    ...steps.flatMap((s) => Object.keys(s)),
  ]);
  const keyframes: Record<string, Array<string | number>> = {};
  keys.forEach((k) => {
    keyframes[k] = [from[k], ...steps.map((s) => s[k])];
  });
  return keyframes;
};

const BlurTextAnimator: React.FC<BlurTextAnimatorProps> = ({
  text = '',
  delay = 120,
  className = '',
  animateBy = 'words',
  direction = 'bottom',
  threshold = 0.1,
  rootMargin = '0px',
  animationFrom,
  animationTo,
  easing = [0.25, 0.1, 0.25, 1],
  onAnimationComplete,
  stepDuration = 0.55,
  autoPlay = false,
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const [inView, setInView] = useState(autoPlay);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (autoPlay) { setInView(true); return; }
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(ref.current as Element);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, rootMargin, autoPlay]);

  const defaultFrom = useMemo(
    () =>
      direction === 'top'
        ? { filter: 'blur(12px)', opacity: 0, y: -40 }
        : { filter: 'blur(12px)', opacity: 0, y: 40 },
    [direction]
  );

  const defaultTo = useMemo(
    () => [
      { filter: 'blur(6px)', opacity: 0.5, y: direction === 'top' ? 6 : -6 },
      { filter: 'blur(0px)', opacity: 1, y: 0 },
    ],
    [direction]
  );

  const fromSnapshot = animationFrom ?? defaultFrom;
  const toSnapshots = animationTo ?? defaultTo;
  const stepCount = toSnapshots.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, i) =>
    stepCount === 1 ? 0 : i / (stepCount - 1)
  );

  const animateKeyframes = buildKeyframes(fromSnapshot, toSnapshots);

  const renderLetter = (segment: string, index: number, isLast: boolean) => {
    const spanTransition: Transition = {
      duration: totalDuration,
      times,
      delay: (index * delay) / 1000,
      ease: easing,
    };
    return (
      <motion.span
        key={index}
        initial={fromSnapshot}
        animate={inView ? animateKeyframes : fromSnapshot}
        transition={spanTransition}
        onAnimationComplete={isLast ? onAnimationComplete : undefined}
        style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
      >
        {segment === ' ' ? '\u00A0' : segment}
      </motion.span>
    );
  };

  // Letter mode: group by word so lines don't break mid-word; normal text spacing (no flex gaps)
  if (animateBy === 'letters') {
    const words = text.split(' ');
    let letterIndex = 0;
    const lastIndex = Math.max(0, elements.length - 1);

    return (
      <p
        ref={ref}
        className={`blur-text ${className}`}
        style={{ display: 'block', textAlign: 'center', whiteSpace: 'normal' }}
      >
        {words.map((word, wordIndex) => {
          const chars = word.split('');
          const node = (
            <span
              key={`word-${wordIndex}`}
              className="whitespace-nowrap"
              style={{ display: 'inline-block' }}
            >
              {chars.map((char) => {
                const index = letterIndex++;
                return renderLetter(char, index, index === lastIndex);
              })}
              {wordIndex < words.length - 1 ? (
                <motion.span
                  key={`space-${letterIndex}`}
                  initial={fromSnapshot}
                  animate={inView ? animateKeyframes : fromSnapshot}
                  transition={{
                    duration: totalDuration,
                    times,
                    delay: (letterIndex * delay) / 1000,
                    ease: easing,
                  }}
                  aria-hidden="true"
                  style={{ display: 'inline' }}
                >
                  {'\u00A0'}
                </motion.span>
              ) : null}
            </span>
          );
          if (wordIndex < words.length - 1) letterIndex++;
          return node;
        })}
      </p>
    );
  }

  return (
    <p ref={ref} className={`blur-text ${className} flex flex-wrap justify-center`}>
      {elements.map((segment, index) => (
        <React.Fragment key={index}>
          {renderLetter(segment, index, index === elements.length - 1)}
          {index < elements.length - 1 ? '\u00A0' : null}
        </React.Fragment>
      ))}
    </p>
  );
};

export default BlurTextAnimator;

// ── Named wrapper export used by Hero and other components ────────────────────
// Wraps any children in a single blur-fade-in motion container.

interface BlurTextProps {
  children: React.ReactNode;
  delay?: number;      // seconds
  duration?: number;   // seconds
  blurAmount?: number; // px
  className?: string;
}

export const BlurText: React.FC<BlurTextProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  blurAmount = 8,
  className = '',
}) => (
  <motion.span
    className={className}
    initial={{ opacity: 0, filter: `blur(${blurAmount}px)`, y: 12 }}
    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
    transition={{ duration, delay, ease: 'easeOut' }}
    style={{ display: 'inline-block' }}
  >
    {children}
  </motion.span>
);
