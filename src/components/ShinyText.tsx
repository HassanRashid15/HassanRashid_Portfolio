'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, useMotionValue, useAnimationFrame, useTransform } from 'framer-motion';
import './ShinyText.css';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  color?: string;
  shineColor?: string;
  spread?: number;
  yoyo?: boolean;
  pauseOnHover?: boolean;
  direction?: 'left' | 'right';
  delay?: number;
  initialDelay?: number;
}

const ShinyText = ({
  text,
  disabled = false,
  speed = 2,
  className = '',
  color = '#b5b5b5',
  shineColor = '#ffffff',
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = 'left',
  delay = 0,
  initialDelay = 0,
}: ShinyTextProps) => {
  const [isPaused, setIsPaused] = useState(false);
  const progressX = useMotionValue(100);
  const progressY = useMotionValue(50);
  const elapsedRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const directionRef = useRef(direction === 'left' ? 1 : -1);

  const animationDuration = speed * 1000;
  const delayDuration = delay * 1000;
  const initialDelayMs = initialDelay * 1000;

  useAnimationFrame(time => {
    if (disabled || isPaused) {
      lastTimeRef.current = null;
      return;
    }

    if (lastTimeRef.current === null) {
      lastTimeRef.current = time;
      return;
    }

    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;

    elapsedRef.current += deltaTime;

    // Hold off-screen until initialDelay passes
    if (elapsedRef.current < initialDelayMs) {
      progressX.set(100);
      progressY.set(50);
      return;
    }

    const adjustedElapsed = elapsedRef.current - initialDelayMs;
    const cycleDuration = animationDuration + delayDuration;
    const cycleTime = adjustedElapsed % cycleDuration;

    if (cycleTime < animationDuration) {
      const p = (cycleTime / animationDuration) * 100;
      progressX.set(p);
    } else {
      progressX.set(100);
    }

    progressY.set(50);
  });

  useEffect(() => {
    directionRef.current = direction === 'left' ? 1 : -1;
    elapsedRef.current = 0;
    progressX.set(100);
    progressY.set(50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction]);

  // direction="right" → shine moves left-to-right (position 150% → -50%)
  // direction="left"  → shine moves right-to-left (position -50% → 150%)
  const backgroundPosition = useTransform(
    [progressX, progressY] as [typeof progressX, typeof progressY],
    (latest) => {
      const [x, y] = latest as [number, number];
      const xPos = direction === 'right'
        ? 150 - (x * 2)
        : -50 + (x * 2);
      const yPos = -50 + (y * 2);
      return `${xPos}% ${yPos}%`;
    }
  );

  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) setIsPaused(true);
  }, [pauseOnHover]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) setIsPaused(false);
  }, [pauseOnHover]);

  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${color} 0%, ${color} 35%, ${shineColor} 50%, ${color} 65%, ${color} 100%)`,
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent'
  };

  return (
    <motion.span
      className={`shiny-text ${className}`}
      style={{ ...gradientStyle, backgroundPosition }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {text}
    </motion.span>
  );
};

export default ShinyText;
