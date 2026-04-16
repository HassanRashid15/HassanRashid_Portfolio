import React from 'react';
import { MessageCircle } from 'lucide-react';
import { NAV_LOGO_SRC } from './constants';

interface TypingIndicatorProps {
  typewriterRef?: React.MutableRefObject<{ stop: () => void } | null>;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ typewriterRef }) => {
  return (
    <div className="mb-4 flex justify-start gap-2">
      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0e1833] p-0.5 shadow-sm">
        <img
          src={NAV_LOGO_SRC}
          alt=""
          width={28}
          height={28}
          className="h-full w-full object-contain"
          onError={(e) => {
            e.currentTarget.src = '';
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <MessageCircle className="hidden h-full w-full text-emerald-400" strokeWidth={2} />
      </div>
      <div className="rounded-2xl rounded-bl-none border border-white/10 bg-[#0b142b] px-4 py-3 shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="typing-dot h-2 w-2 rounded-full bg-white"></div>
            <div className="typing-dot h-2 w-2 rounded-full bg-white"></div>
            <div className="typing-dot h-2 w-2 rounded-full bg-white"></div>
          </div>
          <span className="text-sm text-white/80">Typing...</span>
        </div>
      </div>
      
      <style jsx>{`
        .typing-dot {
          animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-dot:nth-child(1) {
          animation-delay: 0s;
        }
        
        .typing-dot:nth-child(2) {
          animation-delay: 0.2s;
        }
        
        .typing-dot:nth-child(3) {
          animation-delay: 0.4s;
        }
        
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.7;
          }
          30% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
