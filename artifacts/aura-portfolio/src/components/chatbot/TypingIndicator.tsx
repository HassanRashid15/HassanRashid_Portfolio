import React from 'react';

interface TypingIndicatorProps {
  typewriterRef?: React.MutableRefObject<{ stop: () => void } | null>;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = () => {
  return (
    <div className="mb-3 flex justify-start">
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50%       { opacity: 0.8;  transform: scale(1.3); }
        }
        .ai-thinking-dot {
          animation: pulse-dot 1.2s ease-in-out infinite;
        }
      `}</style>
      <div className="flex items-center px-1 py-3">
        <div className="ai-thinking-dot h-2 w-2 rounded-full bg-white/60" />
      </div>
    </div>
  );
};
