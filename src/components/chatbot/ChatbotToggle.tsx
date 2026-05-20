import React, { useEffect, useRef, useState } from 'react';

interface ChatbotToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const ChatbotToggle: React.FC<ChatbotToggleProps> = ({ isOpen, onToggle }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [leftEyeBlinking, setLeftEyeBlinking] = useState(false);
  const [rightEyeBlinking, setRightEyeBlinking] = useState(false);

  useEffect(() => {
    const updatePupilOffset = (event: MouseEvent) => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const maxDistance = 3; // Reduced to keep pupil inside eye
      const distance = Math.min(maxDistance, Math.hypot(dx, dy) / 30);

      setPupilOffset({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    window.addEventListener('mousemove', updatePupilOffset);
    return () => window.removeEventListener('mousemove', updatePupilOffset);
  }, []);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      // Sometimes blink both eyes, sometimes just one
      const isDoubleBlink = Math.random() > 0.3;
      const blinkDuration = 80 + Math.random() * 40; // 80-120ms
      
      if (isDoubleBlink) {
        setLeftEyeBlinking(true);
        setRightEyeBlinking(true);
        setTimeout(() => {
          setLeftEyeBlinking(false);
          setRightEyeBlinking(false);
        }, blinkDuration);
      } else {
        // Blink just one eye
        const isLeftEye = Math.random() > 0.5;
        if (isLeftEye) {
          setLeftEyeBlinking(true);
          setTimeout(() => setLeftEyeBlinking(false), blinkDuration);
        } else {
          setRightEyeBlinking(true);
          setTimeout(() => setRightEyeBlinking(false), blinkDuration);
        }
      }
    }, 1500 + Math.random() * 2000); // 1.5-3.5 seconds

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div
      className={`site-floating-control fixed bottom-6 right-6 z-50 group transition-opacity duration-300 ${
        isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Tooltip */}
      <div className={`absolute bottom-full right-0 mb-3 rounded-xl bg-gray-900/95 backdrop-blur-sm px-4 py-2.5 text-sm text-white whitespace-nowrap transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-y-[-2px] shadow-lg ${
        isOpen ? 'hidden' : ''
      }`}>
        <div className="flex items-center gap-2">
          <span className="text-lg">👋</span>
          <span>Chat with Hassan's AI Assistant</span>
        </div>
        <div className="absolute top-full right-6 h-0 w-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-gray-900/95"></div>
      </div>

      <button
        ref={buttonRef}
        onClick={onToggle}
        className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-gray-[#212230]/80 shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.32)] ${isOpen ? 'scale-95' : 'scale-100'}`}
        style={{ transform: 'translate3d(0,0,0)' }}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {/* Notification Dot */}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-[9px] z-10 h-3 w-3 rounded-full bg-emerald-500">
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping"></span>
          </span>
        )}

        <div className="flex items-center justify-center gap-1" aria-hidden>
          {/* Left Eye */}
          <div
            className="relative h-4 w-4 rounded-full border border-gray-900 bg-white transition-transform duration-200 origin-center"
            style={{
              transform: leftEyeBlinking ? 'scaleY(0.05)' : 'scaleY(1)',
            }}
          >
            {/* Pupil */}
            <span
              className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-950 transition-transform duration-75"
              style={{
                transform: `translate(calc(-50% + ${pupilOffset.x}px), calc(-50% + ${pupilOffset.y}px))`,
              }}
            />
            {/* White reflection that moves with pupil */}
            <span 
              className="absolute h-1 w-1 rounded-full bg-white/90 transition-transform duration-75"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${pupilOffset.x}px + 2px), calc(-50% + ${pupilOffset.y}px - 2px))`,
              }}
            />
          </div>
          {/* Right Eye */}
          <div
            className="relative h-4 w-4 rounded-full border border-gray-900 bg-white transition-transform duration-200 origin-center"
            style={{
              transform: rightEyeBlinking ? 'scaleY(0.05)' : 'scaleY(1)',
            }}
          >
            {/* Pupil */}
            <span
              className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-950 transition-transform duration-75"
              style={{
                transform: `translate(calc(-50% + ${pupilOffset.x}px), calc(-50% + ${pupilOffset.y}px))`,
              }}
            />
            {/* White reflection that moves with pupil */}
            <span 
              className="absolute h-1 w-1 rounded-full bg-white/90 transition-transform duration-75"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${pupilOffset.x}px + 2px), calc(-50% + ${pupilOffset.y}px - 2px))`,
              }}
            />
          </div>
        </div>
      </button>
    </div>
  );
};
