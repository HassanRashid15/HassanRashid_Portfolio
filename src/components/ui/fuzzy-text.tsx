'use client';


import React, { useEffect, useRef, useState } from 'react';

interface FuzzyTextProps {
  text: string;
  className?: string;
  fontSize?: number;
  intensity?: number;
  speed?: number;
  color?: string;
  hoverIntensity?: number;
}

const FuzzyText: React.FC<FuzzyTextProps> = ({
  text,
  className = "",
  fontSize = 48,
  intensity = 2,
  speed = 0.02,
  color = "#ffffff",
  hoverIntensity = 4
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef<number>(undefined);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size with device pixel ratio for sharp text
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    ctx.scale(dpr, dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';

    const animate = () => {
      timeRef.current += speed;
      
      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height);
      
      // Set font properties
      ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color;
      
      // Apply fuzzy effect by drawing text multiple times with slight offsets
      const currentIntensity = isHovered ? hoverIntensity : intensity;
      
      for (let i = 0; i < currentIntensity; i++) {
        const offsetX = Math.sin(timeRef.current + i * 0.5) * 0.5;
        const offsetY = Math.cos(timeRef.current + i * 0.3) * 0.5;
        const alpha = 1 / currentIntensity;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillText(
          text,
          rect.width / 2 + offsetX,
          rect.height / 2 + offsetY
        );
        ctx.restore();
      }
      
      // Add scanline effect
      for (let y = 0; y < rect.height; y += 4) {
        const scanlineOffset = Math.sin(timeRef.current * 2 + y * 0.1) * 1;
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.fillText(
          text,
          rect.width / 2 + scanlineOffset,
          rect.height / 2
        );
        ctx.restore();
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, fontSize, intensity, speed, color, isHovered, hoverIntensity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ 
        display: 'block',
        cursor: 'pointer',
        transition: 'filter 0.3s ease',
        filter: isHovered ? 'brightness(1.2)' : 'brightness(1)'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      width={400}
      height={100}
    />
  );
};

export default FuzzyText;
