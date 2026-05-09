import React from 'react';

interface TypingIndicatorProps {
  typewriterRef?: React.MutableRefObject<{ stop: () => void } | null>;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = () => {
  return (
    <div className="mb-3 flex justify-start">
      <style>{`
        @keyframes pulse-dot {
          0%, 80%, 100% { opacity: 0.25; transform: scale(1); }
          40%           { opacity: 0.85; transform: scale(1.25); }
        }
        .ai-thinking-dot {
          animation: pulse-dot 1.1s ease-in-out infinite;
        }
      `}</style>
      <div className="flex items-center gap-1 px-1 py-3">
        <div className="ai-thinking-dot h-2 w-2 rounded-full bg-white/60" style={{ animationDelay: '0ms' }} />
        <div className="ai-thinking-dot h-2 w-2 rounded-full bg-white/60" style={{ animationDelay: '160ms' }} />
        <div className="ai-thinking-dot h-2 w-2 rounded-full bg-white/60" style={{ animationDelay: '320ms' }} />
      </div>
    </div>
  );
};
